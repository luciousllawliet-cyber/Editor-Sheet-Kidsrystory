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
        t: 0, duration: null, type: "number", value: [1], expression: "happy",
        action: "wave", action2: "", bunny: true, elephant: true, tiger: true,
        scene: "meadow_collage", cam: "wide"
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

    // Skala karakter aktif
    const charScale = (typeof CharScaleState !== 'undefined' && isFinite(Number(CharScaleState.scale)))
        ? Number(CharScaleState.scale)
        : 1;

    // Normalisasi jarak dari [-10, 5]
    const rawSpacing = (typeof CharSpacingState !== 'undefined' && isFinite(Number(CharSpacingState.spacing)))
        ? Number(CharSpacingState.spacing)
        : 0;
    const clampedSpacing = MathUtil.clamp(rawSpacing, -10, 5);

    const count = digits.length;
    const hasWideDigits = digits.some(d => typeof d === 'number' && d >= 10);
    const baseCharWidth = (hasWideDigits ? 170 : 140) * charScale;

    let gapMultiplier;
    if (clampedSpacing <= 0) {
        gapMultiplier = MathUtil.lerp(0.05, 1.0, (clampedSpacing + 10) / 10);
    } else {
        gapMultiplier = MathUtil.lerp(1.0, 3.0, clampedSpacing / 5);
    }
    const uniformGap = baseCharWidth * gapMultiplier;

    const clapEffects = [];
    const poses = {};

    digits.forEach((digit, idx) => {
        // Posisi X dasar tiap karakter selalu berjarak sama persis (uniformGap)
        const baseX = CANVAS_W / 2 + (idx - (count - 1) / 2) * uniformGap;

        let x = baseX;
        let y = 700;
        let scaleX = charScale;
        let scaleY = charScale;
        let rotation = 0;
        let leftArmAngle = -0.45;
        let rightArmAngle = 0.45;
        let leftLegAngle = 0;
        let rightLegAngle = 0;
        let isSitting = false;
        let expression = baseExpression;
        let mouthTalkOpen = 0;
        let eyeFloatOffset = Math.abs(Math.sin(safeT * Math.PI * 2 + idx)) * 8 * charScale;
        let hasBalloon = false;

        if (action === 'pop_in' && elapsed < 0.65) {
            const p = MathUtil.easeOutElastic(elapsed / 0.65);
            const popFactor = 0.25 + 0.75 * p;
            scaleX *= popFactor;
            scaleY *= popFactor;
            eyeFloatOffset += (1 - p) * 35 * charScale;
        }

        const applyMovementLayer = (actName, isBlend) => {
            if (!actName) return;

            if (actName === 'step_march') {
                const stepCycle = Math.sin(safeT * Math.PI * 3 + idx * 0.7);
                y -= Math.abs(stepCycle) * (isBlend ? 22 : 42) * charScale;
                rotation = stepCycle * 0.09;
                leftLegAngle = stepCycle * 0.78;
                rightLegAngle = -stepCycle * 0.78;
                leftArmAngle = -stepCycle * 0.65;
                rightArmAngle = stepCycle * 0.65;
            } else if (actName === 'swing_foot') {
                const swing = Math.sin(safeT * Math.PI * 3 + idx);
                y -= Math.abs(swing) * (isBlend ? 18 : 34) * charScale;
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
                    y -= clapWave * 30 * charScale;
                    scaleX *= 1 + (1 - clapWave) * 0.08;
                    scaleY *= 1 - (1 - clapWave) * 0.06;
                }
                leftArmAngle = 1.05 - clapWave * 0.65;
                rightArmAngle = -1.05 + clapWave * 0.65;
                if (clapWave < 0.28) {
                    clapEffects.push({ x, y: y - 35 * charScale, pulse: 1 - clapWave / 0.28, scale: charScale });
                }
            } else if (actName === 'bunny_hop') {
                const hopCycle = (safeT * 2.2 + idx * 0.25) % 1;
                const hopArc = Math.sin(hopCycle * Math.PI);
                y -= hopArc * (isBlend ? 75 : 145) * charScale;
                scaleY *= 1 + hopArc * 0.16;
                scaleX *= 1 - hopArc * 0.1;
                eyeFloatOffset += hopArc * 24 * charScale;
                leftArmAngle = 0.75;
                rightArmAngle = -0.75;
                leftLegAngle = -hopArc * 0.45;
                rightLegAngle = hopArc * 0.45;
            } else if (actName === 'spin_360') {
                const spinAngle = (safeT * Math.PI * 2 + idx * 0.5);
                const spinCos = Math.cos(spinAngle);
                scaleX *= (0.35 + 0.65 * Math.abs(spinCos));
                if (!isBlend) {
                    y -= Math.abs(Math.sin(spinAngle)) * 45 * charScale;
                }
                leftArmAngle = -1.85;
                rightArmAngle = 1.85;
            } else if (actName === 'hands_high') {
                if (!isBlend) {
                    y -= bounceOnBeat * 48 * charScale;
                    scaleY *= 1.08;
                }
                leftArmAngle = -2.55 + Math.sin(safeT * 8 + idx) * 0.18;
                rightArmAngle = 2.55 - Math.sin(safeT * 8 + idx) * 0.18;
                eyeFloatOffset += 14 * charScale;
            } else if (actName === 'celebrate') {
                const cheer = Math.abs(Math.sin(safeT * Math.PI * 3 + idx * 0.6));
                y -= cheer * 72 * charScale;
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
                scaleX *= 1 + Math.sin(safeT * 2.5) * 0.04;
                scaleY *= 1 - Math.sin(safeT * 2.5) * 0.03;
                eyeFloatOffset = 4 * charScale;
            } else if (actName === 'sit') {
                y = 700 - 35 * charScale;
                isSitting = true;
                leftLegAngle = Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                rightLegAngle = -Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                leftArmAngle = -0.35;
                rightArmAngle = 0.35;
            } else if (actName === 'push') {
                const pushCycle = Math.sin(safeT * Math.PI * 2);
                x = baseX + pushCycle * 18 * charScale;
                y = 705 - Math.abs(pushCycle) * 14 * charScale;
                rotation = 0.24;
                leftArmAngle = 0.35;
                rightArmAngle = -0.15;
                leftLegAngle = -0.45 + pushCycle * 0.3;
                rightLegAngle = 0.45 - pushCycle * 0.3;
                scaleX *= 1.06;
                scaleY *= 0.94;
            } else if (actName === 'fall') {
                const fallProg = MathUtil.clamp(elapsed / 0.55, 0, 1);
                const easedFall = MathUtil.easeOutBack(fallProg);
                y = 700 + easedFall * 52 * charScale;
                rotation = easedFall * (idx % 2 === 0 ? -1.42 : 1.42);
                leftArmAngle = -2.3;
                rightArmAngle = 2.3;
                leftLegAngle = 0.6;
                rightLegAngle = -0.6;
                if (!activeEvent.expression) expression = 'surprised';
            } else if (actName === 'roll') {
                const rollCycle = (elapsed * 0.45) % 1;
                x = baseX + Math.sin(rollCycle * Math.PI * 2) * 36 * charScale;
                y = 735 - Math.abs(Math.sin(rollCycle * Math.PI * 4)) * 35 * charScale;
                rotation = rollCycle * Math.PI * 4;
                leftArmAngle = -1.8;
                rightArmAngle = 1.8;
                leftLegAngle = 0.5;
                rightLegAngle = -0.5;
            } else if (actName === 'talk') {
                y -= bounceOnBeat * 18 * charScale;
                mouthTalkOpen = Math.abs(Math.sin(safeT * 14 + idx));
                leftArmAngle = -0.6 + Math.sin(safeT * 6 + idx) * 0.65;
                rightArmAngle = 0.6 + Math.cos(safeT * 6 + idx) * 0.65;
            } else if (actName === 'laugh') {
                const laughBounce = Math.abs(Math.sin(safeT * 12 + idx));
                y -= laughBounce * 36 * charScale;
                rotation = Math.sin(safeT * 10 + idx) * 0.14;
                leftArmAngle = 0.4;
                rightArmAngle = -0.4;
                expression = 'laugh';
            } else if (actName === 'smile') {
                y -= bounceOnBeat * 20 * charScale;
                rotation = Math.sin(safeT * 2.5 + idx) * 0.08;
                leftArmAngle = -0.4;
                rightArmAngle = 0.4;
                expression = 'happy';
            } else if (actName === 'cry') {
                const sob = Math.abs(Math.sin(safeT * 9 + idx));
                y = 706 - sob * 12 * charScale;
                rotation = Math.sin(safeT * 7 + idx) * 0.07;
                leftArmAngle = -1.9 + sob * 0.25;
                rightArmAngle = 1.9 - sob * 0.25;
                expression = 'cry';
            } else if (actName === 'jump_x3') {
                const jumpDur = beatInfo.beatDuration * 3;
                if (elapsed < jumpDur) {
                    const subPhase = (elapsed / beatInfo.beatDuration) % 1;
                    const arc = Math.sin(subPhase * Math.PI);
                    y -= arc * 155 * charScale;
                    scaleY *= 1 + arc * 0.15;
                    scaleX *= 1 - arc * 0.1;
                    eyeFloatOffset += arc * 22 * charScale;
                    leftArmAngle = -2.1;
                    rightArmAngle = 2.1;
                } else {
                    y -= bounceOnBeat * 40 * charScale;
                    leftArmAngle = -1.6;
                    rightArmAngle = 1.6;
                }
            } else if (actName === 'walk') {
                y -= bounceOnBeat * 26 * charScale;
                leftLegAngle = Math.sin(safeT * Math.PI * 4) * 0.5;
                rightLegAngle = -Math.sin(safeT * Math.PI * 4) * 0.5;
                leftArmAngle = -Math.sin(safeT * Math.PI * 4) * 0.45;
                rightArmAngle = Math.sin(safeT * Math.PI * 4) * 0.45;
            } else if (actName === 'run') {
                x = baseX + Math.sin(safeT * Math.PI * 3) * 28 * charScale;
                y -= Math.abs(Math.sin(safeT * Math.PI * 6)) * 45 * charScale;
                rotation = 0.12;
                leftLegAngle = Math.sin(safeT * Math.PI * 6) * 0.85;
                rightLegAngle = -Math.sin(safeT * Math.PI * 6) * 0.85;
                leftArmAngle = -Math.sin(safeT * Math.PI * 6) * 0.75;
                rightArmAngle = Math.sin(safeT * Math.PI * 6) * 0.75;
            } else if (actName === 'bike_in') {
                x = baseX + Math.sin(safeT * Math.PI * 2) * 24 * charScale;
                y = 700 - (35 + bounceOnBeat * 8) * charScale;
                isSitting = true;
                leftLegAngle = Math.sin(safeT * Math.PI * 5) * 0.6;
                rightLegAngle = -Math.sin(safeT * Math.PI * 5) * 0.6;
                leftArmAngle = 0.35;
                rightArmAngle = 2.1 + Math.sin(safeT * Math.PI * 4) * 0.4;
            } else if (actName === 'seesaw') {
                const tilt = Math.sin(safeT * Math.PI * 2) * 0.28;
                const side = idx % 2 === 0 ? -1 : 1;
                const seatOffsetX = (uniformGap * 0.5) * Math.cos(tilt);
                const seatOffsetY = (uniformGap * 0.5) * Math.sin(tilt);
                x = CANVAS_W / 2 + side * seatOffsetX + Math.floor(idx / 2) * uniformGap * 2;
                if (count <= 2) {
                    x = CANVAS_W / 2 + side * (uniformGap * 0.5) * Math.cos(tilt);
                } else {
                    x = baseX;
                }
                y = 780 + side * seatOffsetY - 85 * charScale;
                isSitting = true;
                const isUp = (side * tilt) < 0;
                leftArmAngle = isUp ? -2.1 : -0.4;
                rightArmAngle = isUp ? 2.1 : 0.4;
                eyeFloatOffset += isUp ? 16 * charScale : 0;
            } else if (actName === 'slide') {
                const slideProg = (elapsed * 0.5) % 1;
                if (slideProg < 0.7) {
                    const sp = MathUtil.easeInOutCubic(slideProg / 0.7);
                    x = baseX + (sp - 0.5) * 80 * charScale;
                    y = 780 - (390 * (1 - sp) + 85) * charScale;
                    rotation = 0.28 * (1 - sp);
                    isSitting = true;
                    leftArmAngle = -2.2;
                    rightArmAngle = 2.2;
                    eyeFloatOffset += 18 * charScale;
                } else {
                    const lp = (slideProg - 0.7) / 0.3;
                    x = baseX + (40 + lp * 25) * charScale;
                    y = 700 - Math.sin(lp * Math.PI) * 90 * charScale;
                    leftArmAngle = -2.0;
                    rightArmAngle = 2.0;
                }
            } else if (actName === 'balloon') {
                if (!isBlend) y -= bounceOnBeat * 52 * charScale;
                hasBalloon = true;
                rightArmAngle = -1.15 + Math.sin(safeT * Math.PI * 2 + idx) * 0.2;
                if (!isBlend) leftArmAngle = -1.6 + Math.cos(safeT * Math.PI * 2 + idx) * 0.3;
            } else if (actName === 'dance') {
                const groove = Math.sin(safeT * Math.PI * 2 + idx * 0.85);
                if (!isBlend) {
                    y -= Math.abs(groove) * 62 * charScale;
                    scaleY *= 1 + Math.abs(groove) * 0.1;
                    scaleX *= 1 - Math.abs(groove) * 0.06;
                    leftArmAngle = -1.7 + groove * 0.6;
                    rightArmAngle = 1.7 + groove * 0.6;
                    leftLegAngle = groove * 0.45;
                    rightLegAngle = -groove * 0.45;
                }
                rotation = groove * 0.14;
            } else {
                if (!isBlend) y -= bounceOnBeat * 28 * charScale;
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
            charScale,
            uniformGap,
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

    // Posisi Gajah Ceria Berjalan di panggung
    const elephantCycle = ((safeT * 0.085) + 0.35) % 1;
    const elephantFacing = elephantCycle < 0.5 ? -1 : 1;
    const elephantX = elephantCycle < 0.5
        ? 1720 - (elephantCycle * 2) * 1500
        : 220 + ((elephantCycle - 0.5) * 2) * 1500;
    const elephantWalkPhase = (safeT * 0.75) % 1;

    // Posisi Harimau Lincah di panggung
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
        camera,
        charScale,
        uniformGap
    };
}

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

/**
 * =========================================================================
 * (H) PREVIEW CONTROLS, EKSPOR VIDEO MP4 SUPER HD & EVENT LISTENERS
 * =========================================================================
 */
const btnPlayPause = document.getElementById('btnPlayPause');
const btnQuickPlayPause = document.getElementById('btnQuickPlayPause');
const btnStepBack = document.getElementById('btnStepBack');
const btnStepFwd = document.getElementById('btnStepFwd');
const btnMinus1s = document.getElementById('btnMinus1s');
const btnPlus1s = document.getElementById('btnPlus1s');
const timelineSlider = document.getElementById('timelineSlider');
const clockReadout = document.getElementById('clockReadout');
const fpsSelect = document.getElementById('fpsSelect');
const bpmSlider = document.getElementById('bpmSlider');
const bpmValueLabel = document.getElementById('bpmValueLabel');
const btnSynthToggle = document.getElementById('btnSynthToggle');
const btnDownloadHDFrame = document.getElementById('btnDownloadHDFrame');
const btnExportVideoHD = document.getElementById('btnExportVideoHD');
const exportStatusBanner = document.getElementById('exportStatusBanner');

const telTime = document.getElementById('telTime');
const telFrame = document.getElementById('telFrame');
const telTotalFrames = document.getElementById('telTotalFrames');
const telBeat = document.getElementById('telBeat');
const telBar = document.getElementById('telBar');
const telScene = document.getElementById('telScene');
const telCam = document.getElementById('telCam');
const telEventRem = document.getElementById('telEventRem');

const beatTicksLayer = document.getElementById('beatTicksLayer');
const loopRegionBar = document.getElementById('loopRegionBar');
const btnSetLoopA = document.getElementById('btnSetLoopA');
const btnSetLoopB = document.getElementById('btnSetLoopB');
const btnToggleLoopAB = document.getElementById('btnToggleLoopAB');
const btnFullscreen = document.getElementById('btnFullscreen');
const stageWrapper = document.getElementById('stageWrapper');

const beatMapInput = document.getElementById('beatMapInput');
const btnTapBeat = document.getElementById('btnTapBeat');
const btnUndoBeat = document.getElementById('btnUndoBeat');
const btnAutoBpm = document.getElementById('btnAutoBpm');
const btnClearBeats = document.getElementById('btnClearBeats');
const btnApplyBeats = document.getElementById('btnApplyBeats');

const eventMapInput = document.getElementById('eventMapInput');
const btnMarkEvent = document.getElementById('btnMarkEvent');
const btnUndoEvent = document.getElementById('btnUndoEvent');
const btnApplyEvents = document.getElementById('btnApplyEvents');
const btnCheckAllDigits = document.getElementById('btnCheckAllDigits');
const btnUncheckAllDigits = document.getElementById('btnUncheckAllDigits');
const btnCheckAllLetters = document.getElementById('btnCheckAllLetters');
const btnUncheckAllLetters = document.getElementById('btnUncheckAllLetters');

// === State & referensi slider ukuran karakter angka & huruf (0.4x – 10x) ===
const charScaleSlider = document.getElementById('charScaleSlider');
const charScaleValue = document.getElementById('charScaleValue');

const CharScaleState = {
    scale: 1.0
};

const STORAGE_KEY_CHAR_SCALE = 'counting_numbers_char_scale_v1';

function applyCharScaleUI(val, opts = {}) {
    const v = MathUtil.clamp(parseFloat(val) || 1, 0.4, 10);
    CharScaleState.scale = v;
    if (charScaleSlider) charScaleSlider.value = v.toFixed(2);
    if (charScaleValue) charScaleValue.textContent = v.toFixed(2) + 'x';
    if (opts.persist !== false) {
        try { localStorage.setItem(STORAGE_KEY_CHAR_SCALE, String(v)); } catch (e) {}
    }
}

(function restoreCharScale() {
    let saved = 1.0;
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CHAR_SCALE);
        if (raw !== null) saved = parseFloat(raw);
    } catch (e) {}
    applyCharScaleUI(saved, { persist: false });
})();

// === State jarak antar karakter (spacing: -10 s.d. 5) ===
const CharSpacingState = {
    spacing: 0.0
};

const charSpacingSlider = document.getElementById('charSpacingSlider');
const charSpacingValue = document.getElementById('charSpacingValue');

const STORAGE_KEY_CHAR_SPACING = 'counting_numbers_char_spacing_v1';

function applyCharSpacingUI(val, opts = {}) {
    const v = MathUtil.clamp(parseFloat(val) || 0, -10, 5);
    CharSpacingState.spacing = v;
    if (charSpacingSlider) charSpacingSlider.value = v.toFixed(2);
    if (charSpacingValue) charSpacingValue.textContent = v.toFixed(2) + 'x';
    if (opts.persist !== false) {
        try { localStorage.setItem(STORAGE_KEY_CHAR_SPACING, String(v)); } catch (e) {}
    }
}

(function restoreCharSpacing() {
    let saved = 0.0;
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CHAR_SPACING);
        if (raw !== null) saved = parseFloat(raw);
    } catch (e) {}
    applyCharSpacingUI(saved, { persist: false });
})();

if (charSpacingSlider) {
    charSpacingSlider.addEventListener('input', (e) => {
        applyCharSpacingUI(e.target.value);
        if (typeof renderSceneAtTime === 'function') {
            renderSceneAtTime(getMasterTime());
        }
    });
}

btnCheckAllDigits.addEventListener('click', () => {
    document.querySelectorAll('.digit-chk').forEach(cb => cb.checked = true);
});
btnUncheckAllDigits.addEventListener('click', () => {
    document.querySelectorAll('.digit-chk').forEach(cb => cb.checked = false);
});
btnCheckAllLetters.addEventListener('click', () => {
    document.querySelectorAll('.letter-chk').forEach(cb => cb.checked = true);
});
btnUncheckAllLetters.addEventListener('click', () => {
    document.querySelectorAll('.letter-chk').forEach(cb => cb.checked = false);
});

const collageItemsPanel = document.getElementById('collageItemsPanel');
function buildCollageItemsUI() {
    if (!collageItemsPanel) return;
    collageItemsPanel.innerHTML = '';
    COLLAGE_CATALOG.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'collage-item-row';
        row.dataset.itemId = item.id;

        const nameLabel = document.createElement('label');
        nameLabel.className = 'collage-item-name';
        nameLabel.title = `${item.emoji} ${item.label}`;
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'collage-item-chk';
        chk.value = item.id;
        chk.checked = Boolean(item.defaultChecked);
        nameLabel.append(chk, document.createTextNode(` ${item.emoji} ${item.label}`));

        const scaleWrap = document.createElement('div');
        scaleWrap.className = 'collage-scale-wrap';
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'collage-item-scale';
        slider.min = '0.3';
        slider.max = '10';
        slider.step = '0.05';
        slider.value = String(item.defaultScale);
        const valSpan = document.createElement('span');
        valSpan.className = 'collage-scale-val';
        valSpan.textContent = `${Number(item.defaultScale).toFixed(2)}x`;
        slider.addEventListener('input', () => {
            valSpan.textContent = `${Number(slider.value).toFixed(2)}x`;
        });
        scaleWrap.append(slider, valSpan);

        const motionSel = document.createElement('select');
        motionSel.className = 'collage-motion-sel collage-item-motion';
        COLLAGE_MOTIONS.forEach((m) => {
            const opt = document.createElement('option');
            opt.value = m.id;
            opt.textContent = m.label;
            if (m.id === 'auto') opt.selected = true;
            motionSel.appendChild(opt);
        });

        row.append(nameLabel, scaleWrap, motionSel);
        collageItemsPanel.appendChild(row);
    });
}
buildCollageItemsUI();

document.getElementById('btnShowAnimalsCollage').addEventListener('click', () => {
    document.querySelectorAll('.collage-item-row').forEach((row) => {
        const id = row.dataset.itemId;
        row.querySelector('.collage-item-chk').checked = (id === 'bunny' || id === 'elephant' || id === 'tiger');
    });
});
document.getElementById('btnCheckAllCollage').addEventListener('click', () => {
    document.querySelectorAll('.collage-item-chk').forEach(cb => cb.checked = true);
});
document.getElementById('btnUncheckAllCollage').addEventListener('click', () => {
    document.querySelectorAll('.collage-item-chk').forEach(cb => cb.checked = false);
});

function collectCollageItemsFromUI() {
    const items = [];
    document.querySelectorAll('.collage-item-row').forEach((row) => {
        const chk = row.querySelector('.collage-item-chk');
        if (chk && chk.checked) {
            const id = row.dataset.itemId;
            const scale = parseFloat(row.querySelector('.collage-item-scale').value) || 1.0;
            const motion = row.querySelector('.collage-item-motion').value || 'auto';
            items.push({ id, scale: Number(scale.toFixed(2)), motion });
        }
    });
    return items;
}

function setCollageItemsUI(ev) {
    let list = [];
    if (Array.isArray(ev.collageItems)) {
        list = ev.collageItems;
    } else {
        if (ev.bunny !== undefined ? Boolean(ev.bunny) : true) list.push({ id: 'bunny', scale: 1.15, motion: 'auto' });
        if (ev.elephant !== undefined ? Boolean(ev.elephant) : true) list.push({ id: 'elephant', scale: 1.05, motion: 'auto' });
        if (ev.tiger !== undefined ? Boolean(ev.tiger) : true) list.push({ id: 'tiger', scale: 1.08, motion: 'auto' });
    }
    const mapById = new Map(list.map(x => [x.id, x]));
    document.querySelectorAll('.collage-item-row').forEach((row) => {
        const id = row.dataset.itemId;
        const def = COLLAGE_CATALOG.find(d => d.id === id);
        const found = mapById.get(id);
        const chk = row.querySelector('.collage-item-chk');
        const slider = row.querySelector('.collage-item-scale');
        const valSpan = row.querySelector('.collage-scale-val');
        const motionSel = row.querySelector('.collage-item-motion');

        if (found) {
            chk.checked = true;
            const sc = Number(found.scale) || (def ? def.defaultScale : 1.0);
            slider.value = String(sc);
            valSpan.textContent = `${sc.toFixed(2)}x`;
            motionSel.value = found.motion || 'auto';
        } else {
            chk.checked = false;
            const sc = def ? def.defaultScale : 1.0;
            slider.value = String(sc);
            valSpan.textContent = `${sc.toFixed(2)}x`;
            motionSel.value = 'auto';
        }
    });
}

function collectCheckedCharacters() {
    const nums = Array.from(document.querySelectorAll('.digit-chk:checked'))
        .map(cb => Number(cb.value));
    const letters = Array.from(document.querySelectorAll('.letter-chk:checked'))
        .map(cb => cb.value.toUpperCase());
    const combined = [...nums, ...letters];
    return combined.length > 0 ? combined : [1];
}

const beatHistoryStack = [];
const eventHistoryStack = [];

function pushBeatHistory() {
    beatHistoryStack.push([...beats]);
    if (beatHistoryStack.length > 40) beatHistoryStack.shift();
}

function pushEventHistory() {
    eventHistoryStack.push(JSON.parse(JSON.stringify(eventMap)));
    if (eventHistoryStack.length > 40) eventHistoryStack.shift();
}

let lastHighlightedEventIndex = -1;

function highlightActiveEventMark(activeIdx) {
    if (lastHighlightedEventIndex === activeIdx) return;
    lastHighlightedEventIndex = activeIdx;

    const cards = eventVisualList ? eventVisualList.querySelectorAll('.event-item-card') : [];
    cards.forEach((card, i) => {
        card.classList.toggle('active-playing-mark', i === activeIdx);
    });

    const bars = beatTicksLayer ? beatTicksLayer.querySelectorAll('.event-span-bar') : [];
    bars.forEach((bar, i) => {
        bar.classList.toggle('active-mark', i === activeIdx);
    });
}

function updateHUDReadout(state) {
    const maxDur = getDuration();
    const frameNum = Math.floor(state.t * TransportState.fps);
    const totalFrames = Math.floor(maxDur * TransportState.fps);
    const beatIdx = state.beatInfo.beatIndex;
    const barNum = Math.floor(beatIdx / 4) + 1;

    timelineSlider.max = maxDur.toFixed(4);
    timelineSlider.value = state.t;
    clockReadout.textContent = `${formatMinSec(state.t)} / ${formatMinSec(maxDur)}`;
    telTime.textContent = `${state.t.toFixed(3)}s`;
    telFrame.textContent = frameNum;
    telTotalFrames.textContent = totalFrames;
    telBeat.textContent = beatIdx;
    telBar.textContent = barNum;
    telScene.textContent = state.sceneName;
    telCam.textContent = state.camType;
    telEventRem.textContent = state.isEventExpired
        ? 'Selesai (Idle)'
        : `${state.remainingEventSec.toFixed(2)}s`;

    const activeIdx = state.isEventExpired ? -1 : state.activeIndex;
    highlightActiveEventMark(activeIdx);
}

function renderBeatTicksOnTimeline() {
    lastHighlightedEventIndex = -1;
    beatTicksLayer.innerHTML = '';
    const maxDur = getDuration();
    if (maxDur <= 0) return;

    beats.forEach((bTime, i) => {
        if (bTime < 0 || bTime > maxDur) return;
        const tick = document.createElement('div');
        tick.className = (i % 4 === 0) ? 'beat-tick bar-start' : 'beat-tick';
        tick.style.left = `${(bTime / maxDur) * 100}%`;
        beatTicksLayer.appendChild(tick);
    });

    eventMap.forEach((ev, idx) => {
        if (ev.t < 0 || ev.t > maxDur) return;
        const nextT = (idx + 1 < eventMap.length) ? eventMap[idx + 1].t : maxDur;
        const dVal = (ev.duration !== undefined && ev.duration !== null && ev.duration !== '') ? Number(ev.duration) : null;
        const eVal = (ev.end !== undefined && ev.end !== null && ev.end !== '') ? Number(ev.end) : null;

        let endT = nextT;
        if (eVal !== null && isFinite(eVal) && eVal > ev.t) {
            endT = Math.min(maxDur, eVal, nextT);
        } else if (dVal !== null && isFinite(dVal) && dVal > 0) {
            endT = Math.min(maxDur, ev.t + dVal, nextT);
        }
        const widthPct = Math.max(0.5, ((endT - ev.t) / maxDur) * 100);
        const valLabel = Array.isArray(ev.value) ? ev.value.join(',') : ev.value;

        const bar = document.createElement('div');
        bar.className = 'event-span-bar';
        bar.style.left = `${(ev.t / maxDur) * 100}%`;
        bar.style.width = `${widthPct}%`;
        bar.title = `#${idx + 1} [${valLabel}] (${ev.action} | ${ev.scene || 'meadow_collage'} | ${ev.cam || 'wide'}) | ${ev.t.toFixed(2)}s - ${endT.toFixed(2)}s`;
        beatTicksLayer.appendChild(bar);
    });
}

const eventVisualList = document.getElementById('eventVisualList');
const editEventBanner = document.getElementById('editEventBanner');
const editEventStatusText = document.getElementById('editEventStatusText');
const btnSaveEditedEvent = document.getElementById('btnSaveEditedEvent');
const btnCancelEditEvent = document.getElementById('btnCancelEditEvent');
let editingEventIndex = null;

function setCharacterCheckboxes(charsArr) {
    const set = new Set((Array.isArray(charsArr) ? charsArr : [charsArr]).map(v => typeof v === 'string' ? v.toUpperCase() : String(v)));
    document.querySelectorAll('.digit-chk').forEach(cb => {
        cb.checked = set.has(String(cb.value));
    });
    document.querySelectorAll('.letter-chk').forEach(cb => {
        cb.checked = set.has(String(cb.value).toUpperCase());
    });
}

function startEditEvent(idx) {
    const ev = eventMap[idx];
    if (!ev) return;
    editingEventIndex = idx;

    const resolvedChars = resolveCharactersFromEventValue(ev.value, ev.scene || 'meadow_collage');
    setCharacterCheckboxes(resolvedChars);

    document.getElementById('markExpression').value = ev.expression || 'happy';
    document.getElementById('markAction').value = ev.action || 'step_march';
    document.getElementById('markAction2').value = ev.action2 || '';
    setCollageItemsUI(ev);
    document.getElementById('markScene').value = ev.scene || 'meadow_collage';
    document.getElementById('markCam').value = ev.cam || 'wide';
    const dVal = (ev.duration !== undefined && ev.duration !== null && ev.duration !== '') ? Number(ev.duration) : 0;
    document.getElementById('markDuration').value = dVal > 0 ? dVal : '';

    editEventBanner.style.display = 'flex';
    editEventStatusText.textContent = `✏️ Mengedit Event #${idx + 1} (${Number(ev.t).toFixed(2)}s)`;
    setMasterTime(Number(ev.t) || 0);
    renderSceneAtTime(getMasterTime());
    renderVisualEventList();
}

function cancelEditEvent() {
    editingEventIndex = null;
    editEventBanner.style.display = 'none';
    renderVisualEventList();
}

function saveEditedEvent() {
    if (editingEventIndex === null || !eventMap[editingEventIndex]) return;
    pushEventHistory();

    const ev = eventMap[editingEventIndex];
    const selectedValues = collectCheckedCharacters();
    const rawDur = parseFloat(document.getElementById('markDuration').value);

    ev.value = selectedValues;
    ev.expression = document.getElementById('markExpression').value;
    ev.action = document.getElementById('markAction').value;
    ev.action2 = document.getElementById('markAction2').value;
    ev.collageItems = collectCollageItemsFromUI();
    ev.bunny = ev.collageItems.some(i => i.id === 'bunny');
    ev.elephant = ev.collageItems.some(i => i.id === 'elephant');
    ev.tiger = ev.collageItems.some(i => i.id === 'tiger');
    ev.scene = document.getElementById('markScene').value;
    ev.cam = document.getElementById('markCam').value;
    ev.duration = (!isNaN(rawDur) && rawDur > 0) ? Number(rawDur.toFixed(2)) : null;
    delete ev.end;

    const keepTime = ev.t;
    eventMap.sort((a, b) => a.t - b.t);
    editingEventIndex = null;
    editEventBanner.style.display = 'none';

    syncEditorsFromData();
    setMasterTime(keepTime);
    renderSceneAtTime(keepTime);
    audioStatusLabel.textContent = '✅ Perubahan event berhasil disimpan!';
}

btnSaveEditedEvent.addEventListener('click', saveEditedEvent);
btnCancelEditEvent.addEventListener('click', cancelEditEvent);

function renderVisualEventList() {
    lastHighlightedEventIndex = -1;
    if (!eventVisualList) return;
    eventVisualList.innerHTML = '';
    const maxDur = getDuration();

    eventMap.forEach((ev, idx) => {
        const nextT = (idx + 1 < eventMap.length) ? eventMap[idx + 1].t : maxDur;
        const dVal = (ev.duration !== undefined && ev.duration !== null && ev.duration !== '') ? Number(ev.duration) : null;
        const effectiveDur = (dVal !== null && isFinite(dVal) && dVal > 0)
            ? Math.min(dVal, Math.max(0.1, nextT - ev.t))
            : Math.max(0, nextT - ev.t);

        const card = document.createElement('div');
        card.className = 'event-item-card';
        if (editingEventIndex === idx) {
            card.style.borderColor = '#818cf8';
            card.style.background = '#171738';
        }

        const valStr = Array.isArray(ev.value) ? ev.value.join(',') : ev.value;
        const expStr = ev.expression || 'happy';
        const label = document.createElement('span');
        label.className = 'event-card-title';
        label.style.fontWeight = '700';
        label.style.color = '#38bdf8';
        label.textContent = `#${idx + 1} [${valStr}] ${expStr} • ${ev.action}`;

        const controls = document.createElement('div');
        controls.className = 'row';

        const startLbl = document.createElement('span');
        startLbl.className = 'hint-text';
        startLbl.textContent = 'Mulai:';
        const startInput = document.createElement('input');
        startInput.type = 'number';
        startInput.step = '0.1';
        startInput.min = '0';
        startInput.value = Number(ev.t).toFixed(2);
        startInput.style.width = '56px';
        startInput.addEventListener('change', () => {
            pushEventHistory();
            ev.t = Math.max(0, parseFloat(startInput.value) || 0);
            eventMap.sort((a, b) => a.t - b.t);
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
        });

        const durLbl = document.createElement('span');
        durLbl.className = 'hint-text';
        durLbl.textContent = 'Durasi:';
        const durInput = document.createElement('input');
        durInput.type = 'number';
        durInput.step = '0.1';
        durInput.min = '0';
        durInput.placeholder = 'Auto';
        durInput.value = (dVal !== null && dVal > 0) ? dVal.toFixed(2) : '';
        durInput.style.width = '56px';
        durInput.title = `Durasi detik (kosong = otomatis ${effectiveDur.toFixed(2)}s sampai event berikutnya)`;
        durInput.addEventListener('change', () => {
            pushEventHistory();
            const parsed = parseFloat(durInput.value);
            ev.duration = (!isNaN(parsed) && parsed > 0) ? Number(parsed.toFixed(2)) : null;
            delete ev.end;
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
        });

        const jumpBtn = document.createElement('button');
        jumpBtn.textContent = '▶';
        jumpBtn.style.padding = '3px 6px';
        jumpBtn.title = 'Lompat ke waktu event ini';
        jumpBtn.addEventListener('click', () => {
            setMasterTime(ev.t);
            renderSceneAtTime(ev.t);
        });

        const editBtn = document.createElement('button');
        editBtn.textContent = '✏️ Edit';
        editBtn.className = editingEventIndex === idx ? 'btn-accent' : '';
        editBtn.style.padding = '3px 7px';
        editBtn.title = 'Edit ekspresi, angka/huruf, aksi, environment & kamera event ini';
        editBtn.addEventListener('click', () => {
            startEditEvent(idx);
        });

        const delBtn = document.createElement('button');
        delBtn.textContent = '✕';
        delBtn.style.padding = '3px 6px';
        delBtn.title = 'Hapus event ini';
        delBtn.addEventListener('click', () => {
            if (editingEventIndex === idx) cancelEditEvent();
            pushEventHistory();
            eventMap.splice(idx, 1);
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
        });

        controls.append(startLbl, startInput, durLbl, durInput, jumpBtn, editBtn, delBtn);
        card.append(label, controls);
        eventVisualList.appendChild(card);
    });
}

function updateLoopRegionUI() {
    const maxDur = getDuration();
    if (TransportState.loopA !== null && TransportState.loopB !== null && TransportState.loopB > TransportState.loopA) {
        loopRegionBar.style.display = 'block';
        loopRegionBar.style.left = `${(TransportState.loopA / maxDur) * 100}%`;
        loopRegionBar.style.width = `${((TransportState.loopB - TransportState.loopA) / maxDur) * 100}%`;
    } else {
        loopRegionBar.style.display = 'none';
    }
}

function syncEditorsFromData() {
    beatMapInput.value = JSON.stringify(beats);
    eventMapInput.value = JSON.stringify(eventMap, null, 2);
    try {
        localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(eventMap));
        localStorage.setItem(STORAGE_KEY_BEATS, JSON.stringify(beats));
        const hint = document.getElementById('saveStatusHint');
        if (hint) {
            const nowStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            hint.textContent = `✅ Tersimpan otomatis (${nowStr})`;
        }
    } catch (e) {}
    renderVisualEventList();
    renderBeatTicksOnTimeline();
    updateLoopRegionUI();
}

const btnExportProject = document.getElementById('btnExportProject');
const importProjectInput = document.getElementById('importProjectInput');
const btnResetDefaultEvents = document.getElementById('btnResetDefaultEvents');

btnExportProject.addEventListener('click', () => {
    const payload = {
        version: 2,
        bpm: TransportState.bpm,
        fps: TransportState.fps,
        charScale: CharScaleState.scale,
        charSpacing: CharSpacingState.spacing,
        beats,
        events: eventMap
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Counting_Numbers_Project_Backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
});

importProjectInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const parsed = JSON.parse(ev.target.result);
            pushEventHistory();
            if (Array.isArray(parsed)) {
                eventMap = parsed.sort((a, b) => a.t - b.t);
            } else if (parsed && Array.isArray(parsed.events)) {
                eventMap = parsed.events.sort((a, b) => a.t - b.t);
                if (Array.isArray(parsed.beats)) beats = parsed.beats;
            }
            if (parsed && parsed.charScale !== undefined) {
                applyCharScaleUI(parsed.charScale);
            }
            if (parsed && parsed.charSpacing !== undefined) {
                applyCharSpacingUI(parsed.charSpacing);
            }
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
            audioStatusLabel.textContent = `✅ Project "${file.name}" dimuat & disimpan!`;
        } catch (err) {
            audioStatusLabel.textContent = '⚠️ File JSON project tidak valid.';
        }
    };
    reader.readAsText(file);
});

btnResetDefaultEvents.addEventListener('click', () => {
    pushEventHistory();
    eventMap = JSON.parse(JSON.stringify(DEFAULT_EVENT_MAP));
    applyCharScaleUI(1.0);
    applyCharSpacingUI(0.0);
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

audioFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    bgmAudio.src = url;
    audioStatusLabel.textContent = `File: ${file.name}`;
});

bgmAudio.addEventListener('loadedmetadata', () => {
    if (isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
        TransportState.hasLoadedAudio = true;
        timelineSlider.max = bgmAudio.duration.toFixed(4);
        audioStatusLabel.textContent = `✅ Audio Aktif (${bgmAudio.duration.toFixed(2)}s)`;
        beats = generateBeatsFromBpm(TransportState.bpm, bgmAudio.duration);
        syncEditorsFromData();
        renderSceneAtTime(0);
    }
});

bgmAudio.addEventListener('error', () => {
    if (!TransportState.hasLoadedAudio) {
        audioStatusLabel.textContent = 'Mode Synth/Scrub Siap (klik "Load Lagu Lokal" untuk MP3/WAV)';
    }
});

btnSynthToggle.addEventListener('click', () => {
    TransportState.synthEnabled = !TransportState.synthEnabled;
    btnSynthToggle.textContent = TransportState.synthEnabled ? '🎹 Synth: ON' : '🔇 Synth: OFF';
});

function syncPlayButtonsUI(playing) {
    btnPlayPause.textContent = playing ? '⏸ Pause' : '▶ Play';
    btnPlayPause.className = playing ? 'btn-amber' : 'btn-primary';
    btnQuickPlayPause.textContent = playing ? '⏸ Pause' : '▶ Play';
    btnQuickPlayPause.classList.toggle('is-playing', playing);
}

function pauseAudio() {
    TransportState.manualPlaying = false;
    if (TransportState.hasLoadedAudio) {
        bgmAudio.pause();
    }
    syncPlayButtonsUI(false);
}

function playAudio() {
    if (TransportState.hasLoadedAudio) {
        if (bgmAudio.currentTime >= getDuration() - 0.02) {
            bgmAudio.currentTime = 0;
        }
        bgmAudio.play().then(() => {
            syncPlayButtonsUI(true);
        }).catch(() => {});
    } else {
        if (TransportState.manualTime >= getDuration() - 0.02) {
            TransportState.manualTime = 0;
        }
        TransportState.manualPlaying = true;
        lastRafPerf = performance.now();
        syncPlayButtonsUI(true);
    }
}

function isCurrentlyPlaying() {
    return TransportState.hasLoadedAudio ? !bgmAudio.paused : TransportState.manualPlaying;
}

btnPlayPause.addEventListener('click', () => {
    if (isCurrentlyPlaying()) {
        pauseAudio();
    } else {
        playAudio();
    }
});

btnQuickPlayPause.addEventListener('click', () => {
    if (isCurrentlyPlaying()) {
        pauseAudio();
    } else {
        playAudio();
    }
});

btnStepBack.addEventListener('click', () => {
    pauseAudio();
    const step = 1 / TransportState.fps;
    setMasterTime(getMasterTime() - step);
    renderSceneAtTime(getMasterTime());
});

btnStepFwd.addEventListener('click', () => {
    pauseAudio();
    const step = 1 / TransportState.fps;
    setMasterTime(getMasterTime() + step);
    renderSceneAtTime(getMasterTime());
});

btnMinus1s.addEventListener('click', () => {
    setMasterTime(getMasterTime() - 1.0);
    renderSceneAtTime(getMasterTime());
});

btnPlus1s.addEventListener('click', () => {
    setMasterTime(getMasterTime() + 1.0);
    renderSceneAtTime(getMasterTime());
});

timelineSlider.addEventListener('input', () => {
    setMasterTime(parseFloat(timelineSlider.value));
    renderSceneAtTime(getMasterTime());
});

fpsSelect.addEventListener('change', () => {
    TransportState.fps = parseInt(fpsSelect.value, 10) || 60;
    renderSceneAtTime(getMasterTime());
});

bpmSlider.addEventListener('input', () => {
    TransportState.bpm = parseInt(bpmSlider.value, 10) || 126;
    bpmValueLabel.textContent = TransportState.bpm;
});

if (charScaleSlider) {
    charScaleSlider.addEventListener('input', (e) => {
        applyCharScaleUI(e.target.value);
        if (typeof renderSceneAtTime === 'function') {
            renderSceneAtTime(getMasterTime());
        }
    });
}

let manualPlaybackRate = 1;
document.querySelectorAll('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const spd = parseFloat(btn.dataset.speed) || 1;
        manualPlaybackRate = spd;
        bgmAudio.playbackRate = spd;
        document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active-toggle'));
        btn.classList.add('active-toggle');
    });
});

btnSetLoopA.addEventListener('click', () => {
    TransportState.loopA = getMasterTime();
    if (TransportState.loopB !== null && TransportState.loopB <= TransportState.loopA) {
        TransportState.loopB = null;
    }
    updateLoopRegionUI();
});

btnSetLoopB.addEventListener('click', () => {
    const nowT = getMasterTime();
    if (TransportState.loopA === null) {
        TransportState.loopA = 0;
    }
    if (nowT > TransportState.loopA) {
        TransportState.loopB = nowT;
        TransportState.loopABEnabled = true;
        btnToggleLoopAB.textContent = '🔁 Loop: ON';
        btnToggleLoopAB.classList.add('active-toggle');
    }
    updateLoopRegionUI();
});

btnToggleLoopAB.addEventListener('click', () => {
    TransportState.loopABEnabled = !TransportState.loopABEnabled;
    btnToggleLoopAB.textContent = TransportState.loopABEnabled ? '🔁 Loop: ON' : '🔁 Loop: OFF';
    btnToggleLoopAB.classList.toggle('active-toggle', TransportState.loopABEnabled);
    updateLoopRegionUI();
});

btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        stageWrapper.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
});

function recordBeatTap() {
    pushBeatHistory();
    const t = Number(getMasterTime().toFixed(3));
    beats.push(t);
    beats.sort((a, b) => a - b);
    beats = beats.filter((val, idx, arr) => idx === 0 || val - arr[idx - 1] > 0.08);
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
}

btnTapBeat.addEventListener('click', () => {
    TransportState.isTapMode = true;
    recordBeatTap();
});

btnUndoBeat.addEventListener('click', () => {
    if (beatHistoryStack.length > 0) {
        beats = beatHistoryStack.pop();
    } else if (beats.length > 0) {
        beats.pop();
    }
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

btnAutoBpm.addEventListener('click', () => {
    pushBeatHistory();
    beats = generateBeatsFromBpm(TransportState.bpm, getDuration());
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

btnClearBeats.addEventListener('click', () => {
    pushBeatHistory();
    beats = [];
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

btnApplyBeats.addEventListener('click', () => {
    try {
        const parsed = JSON.parse(beatMapInput.value);
        if (Array.isArray(parsed)) {
            pushBeatHistory();
            beats = parsed.map(Number).filter(n => isFinite(n)).sort((a, b) => a - b);
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
        }
    } catch (err) {
        audioStatusLabel.textContent = '⚠️ Format JSON Beat Map tidak valid.';
    }
});

btnMarkEvent.addEventListener('click', () => {
    pushEventHistory();
    const selectedValues = collectCheckedCharacters();
    const rawDur = parseFloat(document.getElementById('markDuration').value);

    const newEv = {
        t: Number(getMasterTime().toFixed(3)),
        duration: (!isNaN(rawDur) && rawDur > 0) ? Number(rawDur.toFixed(2)) : null,
        type: "number",
        value: selectedValues,
        expression: document.getElementById('markExpression').value,
        action: document.getElementById('markAction').value,
        action2: document.getElementById('markAction2').value,
        collageItems: collectCollageItemsFromUI(),
        bunny: collectCollageItemsFromUI().some(i => i.id === 'bunny'),
        elephant: collectCollageItemsFromUI().some(i => i.id === 'elephant'),
        tiger: collectCollageItemsFromUI().some(i => i.id === 'tiger'),
        scene: document.getElementById('markScene').value,
        cam: document.getElementById('markCam').value
    };
    eventMap.push(newEv);
    eventMap.sort((a, b) => a.t - b.t);
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

btnUndoEvent.addEventListener('click', () => {
    if (editingEventIndex !== null) cancelEditEvent();
    if (eventHistoryStack.length > 0) {
        eventMap = eventHistoryStack.pop();
    } else if (eventMap.length > 1) {
        eventMap.pop();
    }
    syncEditorsFromData();
    renderSceneAtTime(getMasterTime());
});

btnApplyEvents.addEventListener('click', () => {
    try {
        const parsed = JSON.parse(eventMapInput.value);
        if (Array.isArray(parsed)) {
            pushEventHistory();
            eventMap = parsed.sort((a, b) => a.t - b.t);
            syncEditorsFromData();
            renderSceneAtTime(getMasterTime());
        }
    } catch (err) {
        audioStatusLabel.textContent = '⚠️ Format JSON Event Map tidak valid.';
    }
});

btnDownloadHDFrame.addEventListener('click', () => {
    const t = getMasterTime();
    renderSceneAtTime(t);
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    const frameNum = Math.floor(t * TransportState.fps);
    link.download = `Counting_Numbers_SuperHD_1080p_Frame_${frameNum}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
});

let mediaRecorder = null;
let recordedChunks = [];
let isRecordingVideo = false;
let exportAudioCtx = null;
let exportAudioDest = null;
let exportMediaSourceConnected = false;

function stopVideoExport() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
    }
    isRecordingVideo = false;
    exportStatusBanner.style.display = 'none';
    btnExportVideoHD.textContent = '🎥 Unduh MP4 Super HD (1080p)';
}

btnExportVideoHD.addEventListener('click', () => {
    if (isRecordingVideo) {
        stopVideoExport();
        pauseAudio();
        return;
    }

    try {
        const captureFps = TransportState.fps || 60;
        const canvasStream = canvas.captureStream(captureFps);
        const tracks = [...canvasStream.getVideoTracks()];

        if (TransportState.hasLoadedAudio) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!exportAudioCtx) {
                exportAudioCtx = new AudioCtx();
                exportAudioDest = exportAudioCtx.createMediaStreamDestination();
            }
            if (exportAudioCtx.state === 'suspended') {
                exportAudioCtx.resume();
            }
            if (!exportMediaSourceConnected) {
                const srcNode = exportAudioCtx.createMediaElementSource(bgmAudio);
                srcNode.connect(exportAudioCtx.destination);
                srcNode.connect(exportAudioDest);
                exportMediaSourceConnected = true;
            }
            tracks.push(...exportAudioDest.stream.getAudioTracks());
        }

        const combinedStream = new MediaStream(tracks);
        const mimeType = MediaRecorder.isTypeSupported('video/mp4')
            ? 'video/mp4'
            : (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')
                ? 'video/webm;codecs=vp9,opus'
                : 'video/webm');

        recordedChunks = [];
        mediaRecorder = new MediaRecorder(combinedStream, {
            mimeType,
            videoBitsPerSecond: 12000000
        });

        mediaRecorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
        };

        mediaRecorder.onstop = () => {
            const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
            const blob = new Blob(recordedChunks, { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Counting_Numbers_YouTube_SuperHD_1080p.${ext}`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            audioStatusLabel.textContent = '✅ Video Super HD 1080p berhasil diunduh!';
        };

        TransportState.loopABEnabled = false;
        btnToggleLoopAB.textContent = '🔁 Loop: OFF';
        btnToggleLoopAB.classList.remove('active-toggle');

        setMasterTime(0);
        renderSceneAtTime(0);
        isRecordingVideo = true;
        exportStatusBanner.style.display = 'block';
        btnExportVideoHD.textContent = '⏹ Stop & Simpan Video';

        mediaRecorder.start(250);
        playAudio();
    } catch (err) {
        audioStatusLabel.textContent = '⚠️ Gagal memulai perekaman video di browser ini.';
    }
});

window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    if (e.code === 'Space') {
        e.preventDefault();
        if (isCurrentlyPlaying()) {
            recordBeatTap();
        } else {
            playAudio();
        }
    } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        pauseAudio();
        setMasterTime(getMasterTime() - (1 / TransportState.fps));
        renderSceneAtTime(getMasterTime());
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        pauseAudio();
        setMasterTime(getMasterTime() + (1 / TransportState.fps));
        renderSceneAtTime(getMasterTime());
    }
});
