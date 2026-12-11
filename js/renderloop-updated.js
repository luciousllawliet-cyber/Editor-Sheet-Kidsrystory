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
        activeTextItems,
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

    // Simpan skala total (aspect + kamera) untuk perhitungan jarak drag yang akurat
    canvas.dataset.worldViewScale = String(baseScale * camera.zoom);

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

    // 3. Karakter & Objek Paper-Cut Collage + Hit-Test Box per Item Kolase
    const collageHitBoxes = [];
    if (Array.isArray(activeCollageItems)) {
        for (let i = 0; i < activeCollageItems.length; i++) {
            const cItem = activeCollageItems[i];
            if (!cItem || !cItem.id) continue;
            const hasCustomOffset = (Math.abs(cItem.collageOffsetX || 0) > 0.01) || (Math.abs(cItem.collageOffsetY || 0) > 0.01);
            const motionMode = hasCustomOffset ? 'none' : (cItem.motion || 'auto');
            const itemSpeed = (cItem.speed !== undefined && isFinite(Number(cItem.speed)) && Number(cItem.speed) > 0)
                ? Number(cItem.speed)
                : 0.5;
            CollagePropsRenderer.drawItem(ctx, cItem.id, t * itemSpeed, motionMode, cItem.scale, cItem.x, cItem.y);

            const cScale = Number(cItem.scale) || 1.0;
            const cHalfW = 85 * cScale;
            const cHalfH = 85 * cScale;
            const cx = typeof cItem.x === 'number' ? cItem.x : (320 + i * 280);
            const cy = typeof cItem.y === 'number' ? cItem.y : 740;
            const cp1 = toCanvasPt(cx - cHalfW, cy - cHalfH);
            const cp2 = toCanvasPt(cx + cHalfW, cy + cHalfH);
            collageHitBoxes.push({
                id: String(cItem.id),
                kind: 'collage',
                x: Math.min(cp1.x, cp2.x),
                y: Math.min(cp1.y, cp2.y),
                w: Math.max(65, Math.abs(cp2.x - cp1.x)),
                h: Math.max(65, Math.abs(cp2.y - cp1.y))
            });
        }
    }

    // 4. Karakter Angka / Huruf Hidup & Sepeda + Hit-Test Box Individual per Karakter
    const individualHitBoxes = [];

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

        // Hitung bounding box masing-masing karakter secara terpisah
        const halfW = 85 * Math.abs(pose.scaleX || charScale);
        const halfH = 130 * Math.abs(pose.scaleY || charScale);
        const p1 = toCanvasPt(pose.x - halfW, pose.y - halfH);
        const p2 = toCanvasPt(pose.x + halfW, pose.y + halfH);
        const rx = Math.min(p1.x, p2.x);
        const ry = Math.min(p1.y, p2.y);
        const rw = Math.max(70, Math.abs(p2.x - p1.x));
        const rh = Math.max(90, Math.abs(p2.y - p1.y));
        individualHitBoxes.push({ id: String(digit), x: rx, y: ry, w: rw, h: rh });
    }

    if (hasAspectHelper) {
        if (typeof CharacterAndAspect.setHitBoxes !== 'function') {
            if (typeof CharacterAndAspect.setCollageHitBoxes === 'function') {
                CharacterAndAspect.setCollageHitBoxes(collageHitBoxes);
            }
            if (typeof CharacterAndAspect.setCharacterHitBoxes === 'function') {
                CharacterAndAspect.setCharacterHitBoxes(individualHitBoxes);
            }
        }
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

    // 6. Teks Kustom per Event Mark (Font Lucu & Mudah Dibaca + Animasi In/Out + Hit-Box Drag)
    const textHitBoxes = [];
    if (Array.isArray(activeTextItems) && activeTextItems.length > 0) {
        const fontFamilyMap = {
            bubble_candy: '"Fredoka", "Comic Sans MS", "Chalkboard SE", "Arial Rounded MT Bold", cursive, sans-serif',
            pop_comic:    '"Bangers", "Trebuchet MS", "Impact", "Arial Black", sans-serif',
            soft_story:   '"Baloo 2", "Quicksand", "Nunito", "Comic Sans MS", sans-serif'
        };

        for (let i = 0; i < activeTextItems.length; i++) {
            const ti = activeTextItems[i];
            if (!ti || ti.animAlpha <= 0.01) continue;

            const fontSize = Math.round(78 * (ti.scale || 1) * (ti.animScale || 1));
            const fontFamily = fontFamilyMap[ti.fontStyle] || fontFamilyMap.bubble_candy;
            const fontWeight = ti.fontStyle === 'pop_comic' ? '900' : '800';

            ctx.save();
            ctx.globalAlpha = ti.animAlpha;
            ctx.translate(ti.x, ti.y);
            ctx.rotate(ti.animRot || 0);
            ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const metrics = ctx.measureText(ti.text);
            const textW = Math.max(80, metrics.width);
            const textH = Math.max(48, fontSize * 1.15);

            // Opsional latar pill/badge agar makin mudah dibaca di atas background ramai
            if (ti.badgeColor) {
                const padX = Math.max(24, fontSize * 0.36);
                const padY = Math.max(12, fontSize * 0.18);
                const boxW = textW + padX * 2;
                const boxH = textH + padY * 2;
                const rad = Math.min(boxH * 0.45, 36 * (ti.scale || 1));

                ctx.fillStyle = ti.badgeColor;
                ctx.beginPath();
                ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, rad);
                ctx.fill();
            }

            // Bayangan lembut + outline tebal supaya tetap terbaca jelas
            ctx.lineJoin = 'round';
            ctx.miterLimit = 2;
            ctx.shadowColor = 'rgba(15, 23, 42, 0.35)';
            ctx.shadowBlur = Math.max(6, fontSize * 0.12);
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = Math.max(4, fontSize * 0.08);

            ctx.strokeStyle = ti.strokeColor || '#1e293b';
            ctx.lineWidth = Math.max(7, fontSize * 0.15);
            ctx.strokeText(ti.text, 0, 0);

            ctx.shadowColor = 'transparent';
            ctx.fillStyle = ti.fillColor || '#FFFDF5';
            ctx.fillText(ti.text, 0, 0);
            ctx.restore();

            // Hit-box untuk drag teks langsung di canvas
            const halfW = textW * 0.5 + 16;
            const halfH = textH * 0.5 + 14;
            const tp1 = toCanvasPt(ti.x - halfW, ti.y - halfH);
            const tp2 = toCanvasPt(ti.x + halfW, ti.y + halfH);
            textHitBoxes.push({
                id: String(ti.id),
                kind: 'text',
                x: Math.min(tp1.x, tp2.x),
                y: Math.min(tp1.y, tp2.y),
                w: Math.max(70, Math.abs(tp2.x - tp1.x)),
                h: Math.max(50, Math.abs(tp2.y - tp1.y))
            });
        }
    }

    if (hasAspectHelper && typeof CharacterAndAspect.setHitBoxes === 'function') {
        const mergedBoxes = [...collageHitBoxes, ...individualHitBoxes, ...textHitBoxes];
        CharacterAndAspect.setHitBoxes(mergedBoxes);
    }

    // 7. Partikel Confetti, Sparkle & Not Musik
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
Menganalisis
