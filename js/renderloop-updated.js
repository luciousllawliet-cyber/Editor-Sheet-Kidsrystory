/**
 * =========================================================================
 * (G) RENDER LOOP (HIGH-PERFORMANCE 60FPS + SUB-FRAME SMOOTHING)
 * =========================================================================
 */
const canvas = document.getElementById('stageCanvas');
const ctx = canvas.getContext('2d', {
    alpha: false,
    desynchronized: true
});

// Aktifkan imageSmoothing kualitas tinggi sekali di awal (bukan di dalam loop)
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = 'high';

// Interpolasi waktu sub-frame agar HTMLAudioElement.currentTime tidak patah-patah
const SmoothClock = {
    lastAudioTime: -1,
    lastPerfTime: 0,
    getTime() {
        if (typeof TransportState !== 'undefined' && TransportState.hasLoadedAudio && typeof bgmAudio !== 'undefined' && !bgmAudio.paused) {
            const rawAudioT = bgmAudio.currentTime;
            const now = performance.now();
            const rate = bgmAudio.playbackRate || 1;

            if (rawAudioT !== this.lastAudioTime) {
                this.lastAudioTime = rawAudioT;
                this.lastPerfTime = now;
                return rawAudioT;
            }
            // Interpolasi halus di antara tick update audio browser
            const deltaSec = ((now - this.lastPerfTime) / 1000) * rate;
            return Math.min(getDuration(), rawAudioT + Math.min(deltaSec, 0.05));
        }
        this.lastAudioTime = -1;
        return typeof getMasterTime === 'function' ? getMasterTime() : 0;
    }
};

// Cache nilai HUD sebelumnya agar tidak memicu reflow DOM tiap frame
const _hudCache = {
    maxDur: -1,
    clock: '',
    time: '',
    frame: -1,
    totalFrames: -1,
    beat: -1,
    bar: -1,
    scene: '',
    cam: '',
    rem: ''
};

let _lastRenderedTime = -1;
let _forceNextRender = true;

function markSceneDirty() {
    _forceNextRender = true;
}

function renderSceneAtTime(t, force = false) {
    // Hindari render ulang identik saat pause kecuali dipaksa (misal saat geser slider)
    if (!force && !_forceNextRender && Math.abs(t - _lastRenderedTime) < 0.0001) {
        return;
    }
    _lastRenderedTime = t;
    _forceNextRender = false;

    const state = stateAt(t);
    const {
        beatInfo,
        sceneName,
        action,
        activeCollageItems,
        clapEffects,
        digits,
        poses,
        camera,
        charScale = 1.0
    } = state;

    ctx.save();
    // Sinkronkan dimensi & aspek rasio canvas jika CharacterAndAspect aktif
    if (typeof CharacterAndAspect !== 'undefined' && typeof CharacterAndAspect.applyAspectToCanvas === 'function') {
        CharacterAndAspect.applyAspectToCanvas(canvas, ctx);
    }

    // Gunakan fillRect solid jauh lebih cepat daripada clearRect pada canvas alpha:false
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.rotate(camera.rotation);
    ctx.translate(-camera.targetX, -camera.targetY);

    // 1. Background Parallax Environment
    SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camera);

    // 2. Prop Scene (Jungkat-Jungkit / Perosotan / Bangku Duduk) — Ikut membesar sesuai charScale
    const groundY = 825;
    if (sceneName === 'seesaw' || action === 'seesaw') {
        const tilt = Math.sin(t * Math.PI * 2) * 0.28;
        ctx.save();
        ctx.translate(CANVAS_W / 2, groundY);
        ctx.scale(charScale, charScale);
        SceneBuilder.drawSeesaw(ctx, 0, -20, tilt);
        ctx.restore();
    } else if (sceneName === 'slide' || action === 'slide') {
        ctx.save();
        ctx.translate(960, groundY);
        ctx.scale(charScale, charScale);
        SceneBuilder.drawSlide(ctx, 0, -20);
        ctx.restore();
    } else if (action === 'sit') {
        let minX = Infinity;
        let maxX = -Infinity;
        for (let i = 0; i < digits.length; i++) {
            const px = poses[digits[i]]?.x;
            if (typeof px === 'number') {
                if (px < minX) minX = px;
                if (px > maxX) maxX = px;
            }
        }
        if (!isFinite(minX)) {
            minX = CANVAS_W / 2;
            maxX = CANVAS_W / 2;
        }
        const centerX = (minX + maxX) * 0.5;
        const spanWidth = Math.max(0, maxX - minX);
        const benchScaleX = Math.max(charScale, (spanWidth + 240 * charScale) / 420);

        ctx.save();
        ctx.translate(centerX, groundY);
        ctx.scale(benchScaleX, charScale);
        SceneBuilder.drawBench(ctx, 0, -20);
        ctx.restore();
    }

    // 3. Karakter & Objek Paper-Cut Collage
    if (Array.isArray(activeCollageItems)) {
        for (let i = 0; i < activeCollageItems.length; i++) {
            const cItem = activeCollageItems[i];
            if (!cItem || !cItem.id) continue;
            CollagePropsRenderer.drawItem(ctx, cItem.id, t, cItem.motion || 'auto', cItem.scale, cItem.x, cItem.y);
        }
    }

    // 4. Karakter Angka / Huruf Hidup & Sepeda
    for (let idx = 0; idx < digits.length; idx++) {
        const digit = digits[idx];
        const pose = poses[digit];
        if (!pose) continue;

        if (sceneName === 'road' || action === 'bike_in') {
            const bikePalIdx = typeof digit === 'number' ? (digit + 2) : (String(digit).charCodeAt(0) + idx + 2);
            ctx.save();
            ctx.translate(pose.x, pose.y + 115 * charScale);
            ctx.scale(charScale, charScale);
            SceneBuilder.drawBicycle(
                ctx,
                0,
                0,
                t * Math.PI * 5,
                DIGIT_COLORS[Math.abs(bikePalIdx) % DIGIT_COLORS.length].fill
            );
            ctx.restore();
        }
        getCharacterRenderer(digit).draw(ctx, pose);
    }

    // 5. Efek Ledakan Bintang Tepuk Tangan ("Prok Prok!")
    if (clapEffects.length > 0) {
        ctx.strokeStyle = '#F7C948';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        for (let i = 0; i < clapEffects.length; i++) {
            const ce = clapEffects[i];
            ctx.save();
            ctx.translate(ce.x, ce.y);
            ctx.scale(charScale, charScale);
            const r = 24 + (1 - ce.pulse) * 42;
            const rInner = r * 0.55;
            ctx.beginPath();
            for (let ray = 0; ray < 8; ray++) {
                const ang = (ray / 8) * Math.PI * 2;
                const cosA = Math.cos(ang);
                const sinA = Math.sin(ang);
                ctx.moveTo(cosA * rInner, sinA * rInner);
                ctx.lineTo(cosA * r, sinA * r);
            }
            ctx.stroke();
            ctx.restore();
        }
    }

    // 6. Partikel Confetti, Sparkle & Not Musik
    SceneBuilder.drawParticles(ctx, t, sceneName, beatInfo);

    ctx.restore();

    if (camera.whipBlur > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${camera.whipBlur})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    // Dorong frame secara eksplisit ke stream perekam video jika sedang merekam (anti dropped-frame)
    if (typeof pushVideoRecordFrame === 'function') {
        pushVideoRecordFrame();
    }

    // Saat merekam video HD, kurangi frekuensi update DOM HUD agar 100% CPU fokus ke canvas & encoder
    if (typeof isRecordingVideo === 'undefined' || !isRecordingVideo || (Math.floor(t * 15) !== Math.floor((t - 0.016) * 15))) {
        updateHUDReadout(state);
    }
}
