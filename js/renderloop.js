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
        beatInfo, sceneName, action, activeCollageItems,
        clapEffects, digits, poses, camera, charScale, uniformGap
    } = state;

    ctx.save();
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.rotate(camera.rotation);
    ctx.translate(-camera.targetX, -camera.targetY);

    // 1. Background Parallax Environment
    SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camera);

    // 2. Prop Scene (Jungkat-Jungkit / Perosotan / Bangku Duduk ikut skala & jarak karakter)
    const propScaleX = Math.max(charScale, uniformGap / 260);
    const propScaleY = charScale;

    if (sceneName === 'seesaw' || action === 'seesaw') {
        const tilt = Math.sin(t * Math.PI * 2) * 0.28;
        ctx.save();
        ctx.translate(CANVAS_W / 2, 805);
        ctx.scale(propScaleX, propScaleY);
        SceneBuilder.drawSeesaw(ctx, 0, 0, tilt);
        ctx.restore();
    } else if (sceneName === 'slide' || action === 'slide') {
        ctx.save();
        ctx.translate(960, 805);
        ctx.scale(propScaleX, propScaleY);
        SceneBuilder.drawSlide(ctx, 0, 0);
        ctx.restore();
    } else if (action === 'sit') {
        ctx.save();
        ctx.translate(CANVAS_W / 2, 805);
        ctx.scale(propScaleX, propScaleY);
        SceneBuilder.drawBench(ctx, 0, 0);
        ctx.restore();
    }

    // 3. Karakter & Objek Paper-Cut Collage (28 Item dengan Scale & Gerakan Individual)
    if (Array.isArray(activeCollageItems)) {
        activeCollageItems.forEach((cItem) => {
            if (!cItem || !cItem.id) return;
            CollagePropsRenderer.drawItem(ctx, cItem.id, t, cItem.motion || 'auto', cItem.scale, cItem.x, cItem.y);
        });
    }

    // 4. Karakter Angka / Huruf Hidup & Sepeda (sepeda ikut membesar sesuai charScale)
    digits.forEach((digit, idx) => {
        const pose = poses[digit];
        if (!pose) return;
        const pScale = pose.charScale || charScale;
        if (sceneName === 'road' || action === 'bike_in') {
            const bikePalIdx = typeof digit === 'number' ? (digit + 2) : (String(digit).charCodeAt(0) + idx + 2);
            ctx.save();
            ctx.translate(pose.x, pose.y + 115 * pScale);
            ctx.scale(pScale, pScale);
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
        const cScale = ce.scale || charScale;
        ctx.save();
        ctx.translate(ce.x, ce.y);
        ctx.scale(cScale, cScale);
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
