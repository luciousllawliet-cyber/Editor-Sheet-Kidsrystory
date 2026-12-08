 /**
         * =========================================================================
         * (G) RENDER LOOP (requestAnimationFrame -> BACA MASTER TIME -> GAMBAR)
         * =========================================================================
         */
        const canvas = document.getElementById('stageCanvas');
        const ctx = canvas.getContext('2d');

        function renderSceneAtTime(t) {
            const state = stateAt(t);
            const { beatInfo, sceneName, action, activeCollageItems, clapEffects, digits, poses, camera } = state;

            ctx.save();
            ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

            ctx.translate(CANVAS_W / 2, CANVAS_H / 2);
            ctx.scale(camera.zoom, camera.zoom);
            ctx.rotate(camera.rotation);
            ctx.translate(-camera.targetX, -camera.targetY);

            // 1. Background Parallax Environment
            SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camera);

            // 2. Prop Scene (Jungkat-Jungkit / Perosotan / Bangku Duduk)
            if (sceneName === 'seesaw' || action === 'seesaw') {
                const tilt = Math.sin(t * Math.PI * 2) * 0.28;
                SceneBuilder.drawSeesaw(ctx, CANVAS_W / 2, 805, tilt);
            } else if (sceneName === 'slide' || action === 'slide') {
                SceneBuilder.drawSlide(ctx, 960, 805);
            } else if (action === 'sit') {
                SceneBuilder.drawBench(ctx, CANVAS_W / 2, 805);
            }

            // 3. Karakter & Objek Paper-Cut Collage (28 Item dengan Scale & Gerakan Individual)
            if (Array.isArray(activeCollageItems)) {
                activeCollageItems.forEach((cItem) => {
                    if (!cItem || !cItem.id) return;
                    CollagePropsRenderer.drawItem(ctx, cItem.id, t, cItem.motion || 'auto', cItem.scale, cItem.x, cItem.y);
                });
            }

            // 4. Karakter Angka / Huruf Hidup & Sepeda
            digits.forEach((digit, idx) => {
                const pose = poses[digit];
                if (!pose) return;
                if (sceneName === 'road' || action === 'bike_in') {
                    const bikePalIdx = typeof digit === 'number' ? (digit + 2) : (String(digit).charCodeAt(0) + idx + 2);
                    SceneBuilder.drawBicycle(
                        ctx,
                        pose.x,
                        pose.y + 115,
                        t * Math.PI * 5,
                        DIGIT_COLORS[Math.abs(bikePalIdx) % DIGIT_COLORS.length].fill
                    );
                }
                getCharacterRenderer(digit).draw(ctx, pose);
            });

            // 5. Efek Ledakan Bintang Tepuk Tangan ("Prok Prok!")
            clapEffects.forEach((ce) => {
                ctx.save();
                ctx.translate(ce.x, ce.y);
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
