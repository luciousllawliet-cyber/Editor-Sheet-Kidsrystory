/**
         * =========================================================================
         * (F) CAMERA SYSTEM (12 SHOT ANGLE + MULTI-CHARACTER BOUNDING CENTER)
         * =========================================================================
         */
        const CameraSystem = {
            computeBoundingCenter(activePoses) {
                if (!Array.isArray(activePoses) || activePoses.length === 0) {
                    return { cx: CANVAS_W / 2, cy: 680, spanX: 0, count: 0 };
                }
                let minX = Infinity, maxX = -Infinity;
                let minY = Infinity, maxY = -Infinity;
                activePoses.forEach((p) => {
                    const px = isFinite(p.x) ? p.x : CANVAS_W / 2;
                    const py = isFinite(p.y) ? p.y : 700;
                    if (px < minX) minX = px;
                    if (px > maxX) maxX = px;
                    if (py < minY) minY = py;
                    if (py > maxY) maxY = py;
                });
                return {
                    cx: (minX + maxX) / 2,
                    cy: (minY + maxY) / 2,
                    spanX: Math.max(0, maxX - minX),
                    count: activePoses.length
                };
            },

            compute(t, elapsedInEvent, camType, beatInfo, focusPos, activePoses = []) {
                let targetX = CANVAS_W / 2;
                let targetY = CANVAS_H * 0.54;
                let zoom = 1.0;
                let rotation = 0;
                let whipBlur = 0;

                const bounds = this.computeBoundingCenter(activePoses);
                const hasGroup = bounds.count >= 2;
                const fx = bounds.count > 0 ? bounds.cx : (focusPos ? focusPos.x : CANVAS_W / 2);
                const fy = bounds.count > 0 ? bounds.cy : (focusPos ? focusPos.y : 680);

                // Faktor penyesuaian zoom proporsional jika terdapat >= 2 karakter aktif
                const groupZoomScale = hasGroup
                    ? MathUtil.clamp(1180 / Math.max(520, bounds.spanX + 540), 0.68, 1.0)
                    : 1.0;

                switch (camType) {
                    case 'wide':
                        zoom = (0.96 + Math.sin(t * 0.9) * 0.04 + beatInfo.beatPulse * 0.015) * (hasGroup ? Math.max(0.84, groupZoomScale) : 1.0);
                        targetX = hasGroup ? MathUtil.lerp(CANVAS_W / 2, fx, 0.55) + Math.sin(t * 1.1) * 28 : CANVAS_W / 2 + Math.sin(t * 1.1) * 42;
                        targetY = hasGroup ? MathUtil.lerp(CANVAS_H * 0.54, fy - 45, 0.45) : CANVAS_H * 0.54;
                        break;

                    case 'medium':
                        zoom = (1.38 + Math.sin(t * 1.3) * 0.08 + beatInfo.beatPulse * 0.025) * groupZoomScale;
                        targetX = fx;
                        targetY = fy - 45;
                        break;

                    case 'closeup':
                        zoom = (1.98 + Math.sin(t * 1.6) * 0.06 + beatInfo.beatPulse * 0.03) * (hasGroup ? MathUtil.clamp(groupZoomScale * 0.92, 0.72, 1.0) : 1.0);
                        targetX = fx;
                        targetY = fy - (hasGroup ? 85 : 115);
                        break;

                    case 'extreme_closeup':
                        zoom = (2.65 + Math.sin(t * 2.0) * 0.08 + beatInfo.beatPulse * 0.04) * (hasGroup ? MathUtil.clamp(groupZoomScale * 0.85, 0.75, 1.0) : 1.0);
                        targetX = fx;
                        targetY = fy - (hasGroup ? 105 : 140);
                        break;

                    case 'low_angle':
                        zoom = (1.48 + Math.sin(t * 1.0) * 0.09 + beatInfo.beatPulse * 0.03) * groupZoomScale;
                        targetX = fx;
                        targetY = fy + 25;
                        rotation = Math.sin(t * 1.1) * 0.028;
                        break;

                    case 'high_angle':
                        zoom = (1.14 + Math.cos(t * 1.2) * 0.07) * (hasGroup ? Math.max(0.85, groupZoomScale) : 1.0);
                        targetX = hasGroup ? fx : CANVAS_W / 2 + Math.cos(t * 1.4) * 55;
                        targetY = hasGroup ? fy - 40 : CANVAS_H * 0.45;
                        rotation = -0.02 * Math.sin(t * 0.9);
                        break;

                    case 'birds_eye':
                        zoom = (0.86 + beatInfo.beatPulse * 0.02) * (hasGroup ? Math.max(0.8, groupZoomScale) : 1.0);
                        targetX = hasGroup ? MathUtil.lerp(CANVAS_W / 2, fx, 0.4) : CANVAS_W / 2;
                        targetY = CANVAS_H * 0.42;
                        rotation = Math.sin(t * 0.7) * 0.03;
                        break;

                    case 'dutch_tilt':
                        zoom = (1.28 + beatInfo.beatPulse * 0.03) * groupZoomScale;
                        targetX = fx;
                        targetY = fy - 35;
                        rotation = 0.075 * Math.cos(t * 1.4);
                        break;

                    case 'tracking':
                        zoom = (1.32 + beatInfo.beatPulse * 0.02) * groupZoomScale;
                        targetX = hasGroup ? fx : fx + 95;
                        targetY = fy - 40;
                        break;

                    case 'orbit_sway':
                        zoom = (1.15 + Math.sin(t * 0.85) * 0.12) * (hasGroup ? Math.max(0.85, groupZoomScale) : 1.0);
                        targetX = (hasGroup ? fx : CANVAS_W / 2) + Math.sin(t * 0.95) * (hasGroup ? 65 : 145);
                        targetY = (hasGroup ? fy - 35 : CANVAS_H * 0.52) + Math.cos(t * 0.95) * 28;
                        rotation = Math.sin(t * 0.95) * 0.022;
                        break;

                    case 'whip_pan':
                        zoom = (1.12 + beatInfo.beatPulse * 0.02) * (hasGroup ? Math.max(0.86, groupZoomScale) : 1.0);
                        targetX = (hasGroup ? fx : CANVAS_W / 2) + Math.sin(t * 1.2) * 35;
                        if (elapsedInEvent < 0.45) {
                            const p = MathUtil.easeOutBack(elapsedInEvent / 0.45);
                            targetX += (1 - p) * 980;
                            whipBlur = (1 - elapsedInEvent / 0.45) * 0.35;
                        }
                        break;

                    case 'zoom_punch':
                        zoom = (1.45 + beatInfo.beatPulse * 0.16) * groupZoomScale;
                        targetX = fx;
                        targetY = fy - 45;
                        break;
                }

                const shakeX = Math.sin(t * 6.8) * 5 + Math.cos(t * 13.1) * 2.5;
                const shakeY = Math.cos(t * 7.5) * 4 + Math.sin(t * 11.9) * 2.5;

                return {
                    targetX: targetX + shakeX,
                    targetY: targetY + shakeY,
                    zoom,
                    rotation,
                    whipBlur
                };
            }
        };
