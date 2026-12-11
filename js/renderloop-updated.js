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

ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = 'high';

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
            const deltaSec = ((now - this.lastPerfTime) / 1000) * rate;
            return Math.min(getDuration(), rawAudioT + Math.min(deltaSec, 0.05));
        }
        this.lastAudioTime = -1;
        return typeof getMasterTime === 'function' ? getMasterTime() : 0;
    }
};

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

    const worldW = typeof CANVAS_W !== 'undefined' ? CANVAS_W : 1920;
    const worldH = typeof CANVAS_H !== 'undefined' ? CANVAS_H : 1080;
    const outW = canvas.width;
    const outH = canvas.height;
    const hasAspectHelper = typeof CharacterAndAspect !== 'undefined';

    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, outW, outH);

    // Hitung transformasi dasar (16:9 langsung, atau cover framing untuk 1:1 / 9:16)
    let baseOffsetX = 0;
    let baseOffsetY = 0;
    let baseScale = 1;

    if (hasAspectHelper && CharacterAndAspect.state && CharacterAndAspect.state.ratioKey !== '16:9') {
        const coverScale = Math.max(outW / worldW, outH / worldH);
        const scaledW = worldW * coverScale;
        const scaledH = worldH * coverScale;

        const activePoses = Array.isArray(digits) ? digits.map(d => poses[d]).filter(Boolean) : [];
        let charCenterWorldX = worldW * 0.5;
        if (activePoses.length > 0) {
            const sumX = activePoses.reduce((acc, p) => acc + (isFinite(p.x) ? p.x : worldW * 0.5), 0);
            charCenterWorldX = sumX / activePoses.length;
        }

        const focusX = (CharacterAndAspect.state.ratioKey === '9:16' && CharacterAndAspect.state.followCharInReels)
            ? charCenterWorldX
            : worldW * 0.5;

        let fxOffset = (outW * 0.5) - (focusX * coverScale);
        const minOffsetX = Math.min(0, outW - scaledW);
        fxOffset = Math.max(minOffsetX, Math.min(0, fxOffset));

        baseOffsetX = fxOffset;
        baseOffsetY = (outH - scaledH) * 0.5;
        baseScale = coverScale;
    } else if (outW !== worldW || outH !== worldH) {
        baseScale = Math.min(outW / worldW, outH / worldH);
        baseOffsetX = (outW - worldW * baseScale) * 0.5;
        baseOffsetY = (outH - worldH * baseScale) * 0.5;
    }

    ctx.translate(baseOffsetX, baseOffsetY);
    ctx.scale(baseScale, baseScale);

    ctx.save();
    ctx.translate(worldW / 2, worldH / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.rotate(camera.rotation);
    ctx.translate(-camera.targetX, -camera.targetY);

    // 1. Background Parallax Environment
    SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camera);

    // 2. Prop Scene
    const groundY = 825;
    if (sceneName === 'seesaw' || action === 'seesaw') {
        const tilt = Math.sin(t * Math.PI * 2) * 0.28;
        ctx.save();
        ctx.translate(worldW / 2, groundY);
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
            minX = worldW / 2;
            maxX = worldW / 2;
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

    // 4. Karakter Angka / Huruf Hidup & Sepeda + Hit-Test Bounds untuk Drag
    let bMinX = Infinity, bMinY = Infinity, bMaxX = -Infinity, bMaxY = -Infinity;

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

        const halfW = 95 * Math.abs(pose.scaleX || charScale);
        const halfH = 135 * Math.abs(pose.scaleY || charScale);
        if (pose.x - halfW < bMinX) bMinX = pose.x - halfW;
        if (pose.x + halfW > bMaxX) bMaxX = pose.x + halfW;
        if (pose.y - halfH < bMinY) bMinY = pose.y - halfH;
        if (pose.y + halfH > bMaxY) bMaxY = pose.y + halfH;
    }

    // Konversi bounding box karakter ke koordinat canvas tampil agar pointer hit-test akurat
    if (hasAspectHelper && typeof CharacterAndAspect.setCharacterBounds === 'function' && isFinite(bMinX)) {
        const toCanvasPt = (wx, wy) => {
            const camRelX = (wx - camera.targetX) * camera.zoom;
            const camRelY = (wy - camera.targetY) * camera.zoom;
            const cosR = Math.cos(camera.rotation);
            const sinR = Math.sin(camera.rotation);
            const rotX = camRelX * cosR - camRelY * sinR + worldW / 2;
            const rotY = camRelX * sinR + camRelY * cosR + worldH / 2;
            return {
                x: baseOffsetX + rotX * baseScale,
                y: baseOffsetY + rotY * baseScale
            };
        };
        const p1 = toCanvasPt(bMinX, bMinY);
        const p2 = toCanvasPt(bMaxX, bMaxY);
        const rx = Math.min(p1.x, p2.x);
        const ry = Math.min(p1.y, p2.y);
        const rw = Math.max(120, Math.abs(p2.x - p1.x));
        const rh = Math.max(140, Math.abs(p2.y - p1.y));
        CharacterAndAspect.setCharacterBounds(rx, ry, rw, rh);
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
    ctx.restore();

    if (camera.whipBlur > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${camera.whipBlur})`;
        ctx.fillRect(0, 0, outW, outH);
    }

    if (typeof pushVideoRecordFrame === 'function') {
        pushVideoRecordFrame();
    }

    if (typeof isRecordingVideo === 'undefined' || !isRecordingVideo || (Math.floor(t * 15) !== Math.floor((t - 0.016) * 15))) {
        updateHUDReadout(state);
    }
}
