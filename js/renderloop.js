/**
 * =========================================================================
 * (G) RENDER LOOP (requestAnimationFrame -> BACA MASTER TIME -> GAMBAR)
 * =========================================================================
 */
const canvas = document.getElementById('stageCanvas');
const ctx = canvas.getContext('2d');

function renderSceneAtTime(t) {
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
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.rotate(camera.rotation);
    ctx.translate(-camera.targetX, -camera.targetY);

    // 1. Background Parallax Environment
    SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camera);

    // 2. Prop Scene (Jungkat-Jungkit / Perosotan / Bangku Duduk) — Ikut membesar sesuai charScale!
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
        // Hitung lebar bentangan karakter agar bangku memanjang & membesar proporsional
        const xs = digits.map(d => poses[d]?.x).filter(v => typeof v === 'number');
        const minX = xs.length ? Math.min(...xs) : CANVAS_W / 2;
        const maxX = xs.length ? Math.max(...xs) : CANVAS_W / 2;
        const centerX = (minX + maxX) / 2;
        const spanWidth = Math.max(0, maxX - minX);
        const benchScaleX = Math.max(charScale, (spanWidth + 240 * charScale) / 420);

        ctx.save();
        ctx.translate(centerX, groundY);
        ctx.scale(benchScaleX, charScale);
        SceneBuilder.drawBench(ctx, 0, -20);
        ctx.restore();
    }

    // 3. Karakter & Objek Paper-Cut Collage (28 Item dengan Scale & Gerakan Individual)
    if (Array.isArray(activeCollageItems)) {
        activeCollageItems.forEach((cItem) => {
            if (!cItem || !cItem.id) return;
            CollagePropsRenderer.drawItem(ctx, cItem.id, t, cItem.motion || 'auto', cItem.scale, cItem.x, cItem.y);
        });
    }

    // 4. Karakter Angka / Huruf Hidup & Sepeda (Sepeda ikut membesar sesuai charScale)
    digits.forEach((digit, idx) => {
        const pose = poses[digit];
        if (!pose) return;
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
    });

    // 5. Efek Ledakan Bintang Tepuk Tangan ("Prok Prok!")
    clapEffects.forEach((ce) => {
        ctx.save();
        ctx.translate(ce.x, ce.y);
        ctx.scale(charScale, charScale);
        const r = 24 + (1 - ce.pulse) * 42;
        ctx.strokeStyle = '#F7C948';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        for (let ray = 0; ray < 8; ray++) {
            const ang = (ray / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * (r * 0.55), Math.sin(ang) * (r * 0.55));
            ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
            ctx.stroke();
        }
        ctx.restore();
    });

    // 6. Partikel Confetti, Sparkle & Not Musik
    SceneBuilder.drawParticles(ctx, t, sceneName, beatInfo);

    ctx.restore();

    if (camera.whipBlur > 0.01) {
        ctx.fillStyle = `rgba(255, 255, 255, ${camera.whipBlur})`;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    updateHUDReadout(state);
}
