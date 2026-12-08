/**
         * =========================================================================
         * (C) stateAt(t) — FUNGSI DETERMINISTIK UTAMA BERBASIS WAKTU AUDIO (t)
         * =========================================================================
         */
        function stateAt(t) {
            const safeT = Math.max(0, t);
            const beatInfo = getBeatInfoAt(safeT);

            let activeIndex = 0;
            let activeEvent = eventMap[0] || {
                t: 0, duration: null, type: "number", value: [1], expression: "happy", action: "wave", action2: "", bunny: true, elephant: true, tiger: true, scene: "meadow_collage", cam: "wide"
            };
            for (let i = 0; i < eventMap.length; i++) {
                if (safeT >= eventMap[i].t) {
                    activeIndex = i;
                    activeEvent = eventMap[i];
                } else {
                    break;
                }
            }

            const nextEventTime = (activeIndex + 1 < eventMap.length)
                ? eventMap[activeIndex + 1].t
                : getDuration();

            const rawDurVal = activeEvent.duration !== undefined && activeEvent.duration !== null && activeEvent.duration !== ''
                ? Number(activeEvent.duration)
                : null;
            const rawEndVal = activeEvent.end !== undefined && activeEvent.end !== null && activeEvent.end !== ''
                ? Number(activeEvent.end)
                : null;

            let effectiveEndTime = nextEventTime;
            if (rawEndVal !== null && isFinite(rawEndVal) && rawEndVal > activeEvent.t) {
                effectiveEndTime = Math.min(nextEventTime, rawEndVal);
            } else if (rawDurVal !== null && isFinite(rawDurVal) && rawDurVal > 0) {
                effectiveEndTime = Math.min(nextEventTime, activeEvent.t + rawDurVal);
            }

            const isEventExpired = safeT >= effectiveEndTime;
            const remainingEventSec = Math.max(0, effectiveEndTime - safeT);

            const elapsed = safeT - activeEvent.t;
            const sceneName = activeEvent.scene || 'meadow_collage';
            const camType = activeEvent.cam || 'wide';
            const action = isEventExpired ? 'wave' : (activeEvent.action || 'wave');
            const action2 = isEventExpired ? '' : (activeEvent.action2 || '');
            const showBunny = activeEvent.bunny !== undefined ? Boolean(activeEvent.bunny) : (sceneName === 'meadow_collage' || action === 'bunny_hop');
            const showElephant = activeEvent.elephant !== undefined ? Boolean(activeEvent.elephant) : true;
            const showTiger = activeEvent.tiger !== undefined ? Boolean(activeEvent.tiger) : true;

            let activeCollageItems = [];
            if (Array.isArray(activeEvent.collageItems)) {
                activeCollageItems = activeEvent.collageItems;
            } else {
                if (showBunny) activeCollageItems.push({ id: 'bunny', scale: 1.15, motion: 'auto' });
                if (showElephant) activeCollageItems.push({ id: 'elephant', scale: 1.05, motion: 'auto' });
                if (showTiger) activeCollageItems.push({ id: 'tiger', scale: 1.08, motion: 'auto' });
            }
            const baseExpression = activeEvent.expression || 'happy';

            const digits = resolveCharactersFromEventValue(activeEvent.value, sceneName);

            const bounceOnBeat = Math.sin(beatInfo.beatPhase * Math.PI);
            const blinkCycle = (safeT * 0.65) % 1;
            const blinkAmount = blinkCycle > 0.93 ? Math.sin(((blinkCycle - 0.93) / 0.07) * Math.PI) : 0;

            const clapEffects = [];
            const poses = {};
            digits.forEach((digit, idx) => {
                const count = digits.length;
                const hasWideDigits = digits.some(d => typeof d === 'number' && d >= 10);
                                    // === TAMBAHAN: faktor skala & spacing global ===
                    const charScale   = (typeof CharScaleState   !== 'undefined' ? CharScaleState.scale   : 1);
                    const charSpacing = (typeof CharSpacingState !== 'undefined' ? CharSpacingState.spacing : 0);
                
                    // Jarak dasar antar karakter (sesuai jumlah & lebar digit)
                    const baseSpacing = count <= 2
                        ? (hasWideDigits ? 390 : 320)
                        : (count <= 4 ? (hasWideDigits ? 310 : 260) : (count <= 10 ? 165 : 85));
                
                    // Kalikan dengan skala karakter (agar proporsional) & (1 + spacing) untuk slider jarak
                    const spacing = baseSpacing * charScale * (1 + charSpacing);
                
                    const baseX = CANVAS_W / 2 + (idx - (count - 1) / 2) * spacing;

                let x = baseX;
                let y = 700;
                let scaleX = 1;
                let scaleY = 1;
                let rotation = 0;
                let leftArmAngle = -0.45;
                let rightArmAngle = 0.45;
                let leftLegAngle = 0;
                let rightLegAngle = 0;
                let isSitting = false;
                let expression = baseExpression;
                let mouthTalkOpen = 0;
                let eyeFloatOffset = Math.abs(Math.sin(safeT * Math.PI * 2 + idx)) * 8;
                let hasBalloon = false;

                if (action === 'pop_in' && elapsed < 0.65) {
                    const p = MathUtil.easeOutElastic(elapsed / 0.65);
                    scaleX = 0.25 + 0.75 * p;
                    scaleY = 0.25 + 0.75 * p;
                    eyeFloatOffset += (1 - p) * 35;
                }

                const applyMovementLayer = (actName, isBlend) => {
                    if (!actName) return;

                    if (actName === 'step_march') {
                        const stepCycle = Math.sin(safeT * Math.PI * 3 + idx * 0.7);
                        y -= Math.abs(stepCycle) * (isBlend ? 22 : 42);
                        x += Math.sin(safeT * Math.PI * 1.5 + idx) * (isBlend ? 18 : 48);
                        rotation = stepCycle * 0.09;
                        leftLegAngle = stepCycle * 0.78;
                        rightLegAngle = -stepCycle * 0.78;
                        leftArmAngle = -stepCycle * 0.65;
                        rightArmAngle = stepCycle * 0.65;
                    } else if (actName === 'swing_foot') {
                        const swing = Math.sin(safeT * Math.PI * 3 + idx);
                        y -= Math.abs(swing) * (isBlend ? 18 : 34);
                        rotation = swing * 0.14;
                        if (swing >= 0) {
                            leftLegAngle = 0.95 * swing;
                            rightLegAngle = -0.15;
                        } else {
                            leftLegAngle = 0.15;
                            rightLegAngle = 0.95 * swing;
                        }
                        if (!isBlend) {
                            leftArmAngle = -1.35 + swing * 0.35;
                            rightArmAngle = 1.35 + swing * 0.35;
                        }
                    } else if (actName === 'clap') {
                        const clapWave = Math.abs(Math.sin(safeT * Math.PI * 4));
                        if (!isBlend) {
                            y -= clapWave * 30;
                            scaleX = 1 + (1 - clapWave) * 0.08;
                            scaleY = 1 - (1 - clapWave) * 0.06;
                        }
                        leftArmAngle = 1.05 - clapWave * 0.65;
                        rightArmAngle = -1.05 + clapWave * 0.65;
                        if (clapWave < 0.28) {
                            clapEffects.push({ x, y: y - 35, pulse: 1 - clapWave / 0.28 });
                        }
                    } else if (actName === 'bunny_hop') {
                        const hopCycle = (safeT * 2.2 + idx * 0.25) % 1;
                        const hopArc = Math.sin(hopCycle * Math.PI);
                        y -= hopArc * (isBlend ? 75 : 145);
                        x += Math.sin(safeT * 2.2 + idx) * (isBlend ? 30 : 75);
                        scaleY = 1 + hopArc * 0.16;
                        scaleX = 1 - hopArc * 0.1;
                        eyeFloatOffset += hopArc * 24;
                        leftArmAngle = 0.75;
                        rightArmAngle = -0.75;
                        leftLegAngle = -hopArc * 0.45;
                        rightLegAngle = hopArc * 0.45;
                    } else if (actName === 'spin_360') {
                        const spinAngle = (safeT * Math.PI * 2 + idx * 0.5);
                        const spinCos = Math.cos(spinAngle);
                        scaleX *= (0.35 + 0.65 * Math.abs(spinCos));
                        if (!isBlend) {
                            y -= Math.abs(Math.sin(spinAngle)) * 45;
                        }
                        leftArmAngle = -1.85;
                        rightArmAngle = 1.85;
                    } else if (actName === 'hands_high') {
                        if (!isBlend) {
                            y -= bounceOnBeat * 48;
                            scaleY = 1.08;
                        }
                        leftArmAngle = -2.55 + Math.sin(safeT * 8 + idx) * 0.18;
                        rightArmAngle = 2.55 - Math.sin(safeT * 8 + idx) * 0.18;
                        eyeFloatOffset += 14;
                    } else if (actName === 'celebrate') {
                        const cheer = Math.abs(Math.sin(safeT * Math.PI * 3 + idx * 0.6));
                        y -= cheer * 72;
                        rotation = Math.sin(safeT * Math.PI * 3 + idx) * 0.16;
                        leftArmAngle = -2.45 + cheer * 0.4;
                        rightArmAngle = 2.45 - cheer * 0.4;
                        leftLegAngle = cheer * 0.4;
                        rightLegAngle = -cheer * 0.4;
                    } else if (actName === 'sleep') {
                        y = 755;
                        rotation = Math.PI / 2;
                        isSitting = false;
                        leftArmAngle = -0.2;
                        rightArmAngle = 0.2;
                        expression = 'sleepy';
                        scaleX = 1 + Math.sin(safeT * 2.5) * 0.04;
                        scaleY = 1 - Math.sin(safeT * 2.5) * 0.03;
                        eyeFloatOffset = 4;
                    } else if (actName === 'sit') {
                        y = 665;
                        isSitting = true;
                        leftLegAngle = Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                        rightLegAngle = -Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                        leftArmAngle = -0.35;
                        rightArmAngle = 0.35;
                    } else if (actName === 'push') {
                        const pushCycle = Math.sin(safeT * Math.PI * 2);
                        x = baseX + pushCycle * 55;
                        y = 705 - Math.abs(pushCycle) * 14;
                        rotation = 0.24;
                        leftArmAngle = 0.35;
                        rightArmAngle = -0.15;
                        leftLegAngle = -0.45 + pushCycle * 0.3;
                        rightLegAngle = 0.45 - pushCycle * 0.3;
                        scaleX = 1.06;
                        scaleY = 0.94;
                    } else if (actName === 'fall') {
                        const fallProg = MathUtil.clamp(elapsed / 0.55, 0, 1);
                        const easedFall = MathUtil.easeOutBack(fallProg);
                        y = 700 + easedFall * 52;
                        rotation = easedFall * (idx % 2 === 0 ? -1.42 : 1.42);
                        leftArmAngle = -2.3;
                        rightArmAngle = 2.3;
                        leftLegAngle = 0.6;
                        rightLegAngle = -0.6;
                        if (!activeEvent.expression) expression = 'surprised';
                    } else if (actName === 'roll') {
                        const rollCycle = (elapsed * 0.45 + idx * 0.2) % 1;
                        x = 340 + rollCycle * 1240;
                        y = 735 - Math.abs(Math.sin(rollCycle * Math.PI * 4)) * 35;
                        rotation = rollCycle * Math.PI * 4;
                        leftArmAngle = -1.8;
                        rightArmAngle = 1.8;
                        leftLegAngle = 0.5;
                        rightLegAngle = -0.5;
                    } else if (actName === 'talk') {
                        y -= bounceOnBeat * 18;
                        mouthTalkOpen = Math.abs(Math.sin(safeT * 14 + idx));
                        leftArmAngle = -0.6 + Math.sin(safeT * 6 + idx) * 0.65;
                        rightArmAngle = 0.6 + Math.cos(safeT * 6 + idx) * 0.65;
                    } else if (actName === 'laugh') {
                        const laughBounce = Math.abs(Math.sin(safeT * 12 + idx));
                        y -= laughBounce * 36;
                        rotation = Math.sin(safeT * 10 + idx) * 0.14;
                        leftArmAngle = 0.4;
                        rightArmAngle = -0.4;
                        expression = 'laugh';
                    } else if (actName === 'smile') {
                        y -= bounceOnBeat * 20;
                        rotation = Math.sin(safeT * 2.5 + idx) * 0.08;
                        leftArmAngle = -0.4;
                        rightArmAngle = 0.4;
                        expression = 'happy';
                    } else if (actName === 'cry') {
                        const sob = Math.abs(Math.sin(safeT * 9 + idx));
                        y = 706 - sob * 12;
                        rotation = Math.sin(safeT * 7 + idx) * 0.07;
                        leftArmAngle = -1.9 + sob * 0.25;
                        rightArmAngle = 1.9 - sob * 0.25;
                        expression = 'cry';
                    } else if (actName === 'jump_x3') {
                        const jumpDur = beatInfo.beatDuration * 3;
                        if (elapsed < jumpDur) {
                            const subPhase = (elapsed / beatInfo.beatDuration) % 1;
                            const arc = Math.sin(subPhase * Math.PI);
                            y -= arc * 155;
                            scaleY = 1 + arc * 0.15;
                            scaleX = 1 - arc * 0.1;
                            eyeFloatOffset += arc * 22;
                            leftArmAngle = -2.1;
                            rightArmAngle = 2.1;
                        } else {
                            y -= bounceOnBeat * 40;
                            leftArmAngle = -1.6;
                            rightArmAngle = 1.6;
                        }
                    } else if (actName === 'walk') {
                        y -= bounceOnBeat * 26;
                        leftLegAngle = Math.sin(safeT * Math.PI * 4) * 0.5;
                        rightLegAngle = -Math.sin(safeT * Math.PI * 4) * 0.5;
                        leftArmAngle = -Math.sin(safeT * Math.PI * 4) * 0.45;
                        rightArmAngle = Math.sin(safeT * Math.PI * 4) * 0.45;
                    } else if (actName === 'run') {
                        x = 320 + ((elapsed * 360 + idx * 220) % 1350);
                        y -= Math.abs(Math.sin(safeT * Math.PI * 6)) * 45;
                        rotation = 0.12;
                        leftLegAngle = Math.sin(safeT * Math.PI * 6) * 0.85;
                        rightLegAngle = -Math.sin(safeT * Math.PI * 6) * 0.85;
                        leftArmAngle = -Math.sin(safeT * Math.PI * 6) * 0.75;
                        rightArmAngle = Math.sin(safeT * Math.PI * 6) * 0.75;
                    } else if (actName === 'bike_in') {
                        x = 460 + ((elapsed * 220 + idx * 320) % 1020);
                        y = 665 - bounceOnBeat * 8;
                        isSitting = true;
                        leftLegAngle = Math.sin(safeT * Math.PI * 5) * 0.6;
                        rightLegAngle = -Math.sin(safeT * Math.PI * 5) * 0.6;
                        leftArmAngle = 0.35;
                        rightArmAngle = 2.1 + Math.sin(safeT * Math.PI * 4) * 0.4;
                    } else if (actName === 'seesaw') {
                        const tilt = Math.sin(safeT * Math.PI * 2) * 0.28;
                        const side = idx % 2 === 0 ? -1 : 1;
                        const dist = 215;
                        x = CANVAS_W / 2 + side * Math.cos(tilt) * dist;
                        y = 705 + side * Math.sin(tilt) * dist - 85;
                        isSitting = true;
                        const isUp = (side * tilt) < 0;
                        leftArmAngle = isUp ? -2.1 : -0.4;
                        rightArmAngle = isUp ? 2.1 : 0.4;
                        eyeFloatOffset += isUp ? 16 : 0;
                    } else if (actName === 'slide') {
                        const slideProg = (elapsed * 0.5 + idx * 0.35) % 1;
                        if (slideProg < 0.7) {
                            const sp = MathUtil.easeInOutCubic(slideProg / 0.7);
                            x = 740 + sp * 440;
                            y = 390 + sp * 305;
                            rotation = 0.28 * (1 - sp);
                            isSitting = true;
                            leftArmAngle = -2.2;
                            rightArmAngle = 2.2;
                            eyeFloatOffset += 18;
                        } else {
                            const lp = (slideProg - 0.7) / 0.3;
                            x = 1180 + lp * 140;
                            y = 700 - Math.sin(lp * Math.PI) * 90;
                            leftArmAngle = -2.0;
                            rightArmAngle = 2.0;
                        }
                    } else if (actName === 'balloon') {
                        if (!isBlend) y -= bounceOnBeat * 52;
                        hasBalloon = true;
                        rightArmAngle = -1.15 + Math.sin(safeT * Math.PI * 2 + idx) * 0.2;
                        if (!isBlend) leftArmAngle = -1.6 + Math.cos(safeT * Math.PI * 2 + idx) * 0.3;
                    } else if (actName === 'dance') {
                        const groove = Math.sin(safeT * Math.PI * 2 + idx * 0.85);
                        if (!isBlend) {
                            y -= Math.abs(groove) * 62;
                            scaleY = 1 + Math.abs(groove) * 0.1;
                            scaleX = 1 - Math.abs(groove) * 0.06;
                            leftArmAngle = -1.7 + groove * 0.6;
                            rightArmAngle = 1.7 + groove * 0.6;
                            leftLegAngle = groove * 0.45;
                            rightLegAngle = -groove * 0.45;
                        }
                        rotation = groove * 0.14;
                    } else {
                        if (!isBlend) y -= bounceOnBeat * 28;
                        rightArmAngle = 2.1 + Math.sin(safeT * Math.PI * 4) * 0.45;
                        if (!isBlend) leftArmAngle = -0.5;
                    }
                };

                applyMovementLayer(action, false);
                if (action2 && action2 !== action) {
                    applyMovementLayer(action2, true);
                }

                const palIdx = typeof digit === 'number' ? (digit + 3) : (String(digit).charCodeAt(0) + 3);
                poses[digit] = {
                    x, y, scaleX, scaleY, rotation,
                    leftArmAngle, rightArmAngle, leftLegAngle, rightLegAngle,
                    isSitting,
                    eyeLookX: Math.sin(safeT * 2.5 + idx),
                    eyeLookY: -0.15,
                    blinkAmount,
                    expression,
                    mouthTalkOpen,
                    tearPhase: (safeT * 1.4) % 1,
                    sleepZPhase: (safeT * 0.75) % 1,
                    eyeFloatOffset,
                    hasBalloon,
                    balloonColor: DIGIT_COLORS[Math.abs(palIdx) % DIGIT_COLORS.length].fill
                };
            });

            // Posisi Kelinci Lincah Melompat di panggung
            const bunnyCycle = (safeT * 0.14) % 1;
            const bunnyFacing = bunnyCycle < 0.5 ? 1 : -1;
            const bunnyX = bunnyCycle < 0.5
                ? 240 + (bunnyCycle * 2) * 1440
                : 1680 - ((bunnyCycle - 0.5) * 2) * 1440;
            const bunnyHopPhase = (safeT * (action === 'bunny_hop' ? 2.4 : 1.5)) % 1;

            // Posisi Gajah Ceria Berjalan di panggung (langkah santai dari kanan ke kiri & balik)
            const elephantCycle = ((safeT * 0.085) + 0.35) % 1;
            const elephantFacing = elephantCycle < 0.5 ? -1 : 1;
            const elephantX = elephantCycle < 0.5
                ? 1720 - (elephantCycle * 2) * 1500
                : 220 + ((elephantCycle - 0.5) * 2) * 1500;
            const elephantWalkPhase = (safeT * 0.75) % 1;

            // Posisi Harimau Lincah di panggung (melompat ritmis mengikuti ketukan)
            const tigerCycle = ((safeT * 0.115) + 0.65) % 1;
            const tigerFacing = tigerCycle < 0.5 ? 1 : -1;
            const tigerX = tigerCycle < 0.5
                ? 280 + (tigerCycle * 2) * 1360
                : 1640 - ((tigerCycle - 0.5) * 2) * 1360;
            const tigerHopPhase = (safeT * 1.25) % 1;

            const activePoseList = digits.map(d => poses[d]).filter(Boolean);
            const focusDigit = digits[0] !== undefined ? digits[0] : 1;
            const camera = CameraSystem.compute(safeT, elapsed, camType, beatInfo, poses[focusDigit], activePoseList);

            return {
                t: safeT,
                beatInfo,
                activeIndex,
                activeEvent,
                action,
                action2,
                showBunny,
                bunnyState: { x: bunnyX, y: 745, hopPhase: bunnyHopPhase, facing: bunnyFacing },
                showElephant,
                elephantState: { x: elephantX, y: 735, walkPhase: elephantWalkPhase, facing: elephantFacing },
                showTiger,
                tigerState: { x: tigerX, y: 742, hopPhase: tigerHopPhase, facing: tigerFacing },
                activeCollageItems,
                clapEffects,
                remainingEventSec,
                isEventExpired,
                sceneName,
                camType,
                digits,
                poses,
                camera
            };
        }
