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
        action: "wave", action2: "", charScale: 1.0, charSpacing: 0.0,
        bunny: true, elephant: true, tiger: true,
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

    const baseExpression = activeEvent.expression || 'happy';

    const digits = resolveCharactersFromEventValue(activeEvent.value, sceneName);

    const bounceOnBeat = Math.sin(beatInfo.beatPhase * Math.PI);
    const blinkCycle = (safeT * 0.65) % 1;
    const blinkAmount = blinkCycle > 0.93 ? Math.sin(((blinkCycle - 0.93) / 0.07) * Math.PI) : 0;

    // Ambil Scale & Spacing khusus milik Event Mark aktif (atau dari UI saat event tersebut sedang diedit)
    const isEditingThisEvent = (typeof editingEventIndex !== 'undefined' && editingEventIndex === activeIndex);

    const rawCharScale = isEditingThisEvent && typeof CharScaleState !== 'undefined'
        ? Number(CharScaleState.scale)
        : (activeEvent.charScale !== undefined && activeEvent.charScale !== null && isFinite(Number(activeEvent.charScale))
            ? Number(activeEvent.charScale)
            : 1.0);
    const charScale = MathUtil.clamp(isFinite(rawCharScale) ? rawCharScale : 1.0, 0.4, 10);

    const rawSpacing = isEditingThisEvent && typeof CharSpacingState !== 'undefined'
        ? Number(CharSpacingState.spacing)
        : (activeEvent.charSpacing !== undefined && activeEvent.charSpacing !== null && isFinite(Number(activeEvent.charSpacing))
            ? Number(activeEvent.charSpacing)
            : 0.0);
    const clampedSpacing = MathUtil.clamp(isFinite(rawSpacing) ? rawSpacing : 0.0, -10, 5);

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

    // Anchor lantai (groundY = 825) agar saat karakter di-scale, kakinya tetap menapak tanah/properti dengan pas
    const groundY = 825;
    const baseFootOffset = 125; // jarak pusat karakter (y=700) ke telapak kaki (y=825) pada scale 1.0
    const standY = groundY - baseFootOffset * charScale;

    const clapEffects = [];
    const poses = {};

    digits.forEach((digit, idx) => {
        const baseX = CANVAS_W / 2 + (idx - (count - 1) / 2) * uniformGap;

        let x = baseX;
        let y = standY;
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
            scaleX = charScale * (0.25 + 0.75 * p);
            scaleY = charScale * (0.25 + 0.75 * p);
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
                    scaleX = charScale * (1 + (1 - clapWave) * 0.08);
                    scaleY = charScale * (1 - (1 - clapWave) * 0.06);
                }
                leftArmAngle = 1.05 - clapWave * 0.65;
                rightArmAngle = -1.05 + clapWave * 0.65;
                if (clapWave < 0.28) {
                    clapEffects.push({ x, y: y - 35 * charScale, pulse: 1 - clapWave / 0.28 });
                }
            } else if (actName === 'bunny_hop') {
                const hopCycle = (safeT * 2.2 + idx * 0.25) % 1;
                const hopArc = Math.sin(hopCycle * Math.PI);
                y -= hopArc * (isBlend ? 75 : 145) * charScale;
                scaleY = charScale * (1 + hopArc * 0.16);
                scaleX = charScale * (1 - hopArc * 0.1);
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
                    scaleY = charScale * 1.08;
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
                y = groundY - 70 * charScale;
                rotation = Math.PI / 2;
                isSitting = false;
                leftArmAngle = -0.2;
                rightArmAngle = 0.2;
                expression = 'sleepy';
                scaleX = charScale * (1 + Math.sin(safeT * 2.5) * 0.04);
                scaleY = charScale * (1 - Math.sin(safeT * 2.5) * 0.03);
                eyeFloatOffset = 4 * charScale;
            } else if (actName === 'sit') {
                // Duduk di bangku yang juga ikut di-scale sebesar charScale (permukaan dudukan bangku ~160px dari lantai pada 1x)
                y = groundY - 160 * charScale;
                isSitting = true;
                leftLegAngle = Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                rightLegAngle = -Math.sin(safeT * Math.PI * 2 + idx) * 0.35;
                leftArmAngle = -0.35;
                rightArmAngle = 0.35;
            } else if (actName === 'push') {
                const pushCycle = Math.sin(safeT * Math.PI * 2);
                x = baseX + pushCycle * 18 * charScale;
                y = standY + (5 - Math.abs(pushCycle) * 14) * charScale;
                rotation = 0.24;
                leftArmAngle = 0.35;
                rightArmAngle = -0.15;
                leftLegAngle = -0.45 + pushCycle * 0.3;
                rightLegAngle = 0.45 - pushCycle * 0.3;
                scaleX = charScale * 1.06;
                scaleY = charScale * 0.94;
            } else if (actName === 'fall') {
                const fallProg = MathUtil.clamp(elapsed / 0.55, 0, 1);
                const easedFall = MathUtil.easeOutBack(fallProg);
                y = standY + easedFall * 52 * charScale;
                rotation = easedFall * (idx % 2 === 0 ? -1.42 : 1.42);
                leftArmAngle = -2.3;
                rightArmAngle = 2.3;
                leftLegAngle = 0.6;
                rightLegAngle = -0.6;
                if (!activeEvent.expression) expression = 'surprised';
            } else if (actName === 'roll') {
                const rollCycle = (elapsed * 0.45) % 1;
                x = baseX + Math.sin(rollCycle * Math.PI * 2) * 36 * charScale;
                y = groundY - (90 + Math.abs(Math.sin(rollCycle * Math.PI * 4)) * 35) * charScale;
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
                y = standY + (6 - sob * 12) * charScale;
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
                    scaleY = charScale * (1 + arc * 0.15);
                    scaleX = charScale * (1 - arc * 0.1);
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
                y = groundY - (160 + bounceOnBeat * 8) * charScale;
                isSitting = true;
                leftLegAngle = Math.sin(safeT * Math.PI * 5) * 0.6;
                rightLegAngle = -Math.sin(safeT * Math.PI * 5) * 0.6;
                leftArmAngle = 0.35;
                rightArmAngle = 2.1 + Math.sin(safeT * Math.PI * 4) * 0.4;
            } else if (actName === 'seesaw') {
                const tilt = Math.sin(safeT * Math.PI * 2) * 0.28;
                const side = idx % 2 === 0 ? -1 : 1;
                const dist = Math.min(90 * charScale, uniformGap * 0.45);
                x = baseX + side * Math.cos(tilt) * dist;
                y = groundY - (120 - side * Math.sin(tilt) * 90 + 85) * charScale;
                isSitting = true;
                const isUp = (side * tilt) < 0;
                leftArmAngle = isUp ? -2.1 : -0.4;
                rightArmAngle = isUp ? 2.1 : 0.4;
                eyeFloatOffset += isUp ? 16 * charScale : 0;
            } else if (actName === 'slide') {
                const slideProg = (elapsed * 0.5) % 1;
                if (slideProg < 0.7) {
                    const sp = MathUtil.easeInOutCubic(slideProg / 0.7);
                    x = baseX + (sp - 0.5) * 60 * charScale;
                    y = groundY - (435 - sp * 305) * charScale;
                    rotation = 0.28 * (1 - sp);
                    isSitting = true;
                    leftArmAngle = -2.2;
                    rightArmAngle = 2.2;
                    eyeFloatOffset += 18 * charScale;
                } else {
                    const lp = (slideProg - 0.7) / 0.3;
                    x = baseX + (30 + lp * 20) * charScale;
                    y = standY - Math.sin(lp * Math.PI) * 90 * charScale;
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
                    scaleY = charScale * (1 + Math.abs(groove) * 0.1);
                    scaleX = charScale * (1 - Math.abs(groove) * 0.06);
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

        // Terapkan offset posisi khusus milik Event Mark aktif & masing-masing karakter (digit/huruf)
        // Baca langsung dari activeEvent.charOffsets agar tidak memicu rekursi tak terbatas ke stateAt()
        const charKey = String(digit);
        let appliedOffset = null;
        if (activeEvent && activeEvent.charOffsets && typeof activeEvent.charOffsets === 'object' && activeEvent.charOffsets[charKey]) {
            appliedOffset = activeEvent.charOffsets[charKey];
        }
        if (appliedOffset) {
            x += Number(appliedOffset.x) || 0;
            y += Number(appliedOffset.y) || 0;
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

    // Ambil kecepatan gerak per item collage (default 0.2x agar gerakan lebih pelan & wajar)
    const getCollageSpeed = (id, explicitSpeed) => {
        if (explicitSpeed !== undefined && explicitSpeed !== null && isFinite(Number(explicitSpeed)) && Number(explicitSpeed) > 0) {
            return MathUtil.clamp(Number(explicitSpeed), 0.05, 3.0);
        }
        if (Array.isArray(activeEvent.collageItems)) {
            const found = activeEvent.collageItems.find(x => x && String(x.id) === String(id));
            if (found && found.speed !== undefined && found.speed !== null && isFinite(Number(found.speed)) && Number(found.speed) > 0) {
                return MathUtil.clamp(Number(found.speed), 0.05, 3.0);
            }
        }
        return 0.2;
    };

    const bunnySpeed = getCollageSpeed('bunny');
    const bunnyT = safeT * bunnySpeed;
    const bunnyCycle = (bunnyT * 0.075) % 1;
    const bunnyFacing = bunnyCycle < 0.5 ? 1 : -1;
    const bunnyX = bunnyCycle < 0.5
        ? 240 + (bunnyCycle * 2) * 1440
        : 1680 - ((bunnyCycle - 0.5) * 2) * 1440;
    const bunnyHopPhase = (bunnyT * (action === 'bunny_hop' ? 1.5 : 0.9)) % 1;

    const elephantSpeed = getCollageSpeed('elephant');
    const elephantT = safeT * elephantSpeed;
    const elephantCycle = ((elephantT * 0.05) + 0.35) % 1;
    const elephantFacing = elephantCycle < 0.5 ? -1 : 1;
    const elephantX = elephantCycle < 0.5
        ? 1720 - (elephantCycle * 2) * 1500
        : 220 + ((elephantCycle - 0.5) * 2) * 1500;
    const elephantWalkPhase = (elephantT * 0.55) % 1;

    const tigerSpeed = getCollageSpeed('tiger');
    const tigerT = safeT * tigerSpeed;
    const tigerCycle = ((tigerT * 0.065) + 0.65) % 1;
    const tigerFacing = tigerCycle < 0.5 ? 1 : -1;
    const tigerX = tigerCycle < 0.5
        ? 280 + (tigerCycle * 2) * 1360
        : 1640 - ((tigerCycle - 0.5) * 2) * 1360;
    const tigerHopPhase = (tigerT * 0.8) % 1;

    const rawCollageItems = [];
    if (Array.isArray(activeEvent.collageItems)) {
        activeEvent.collageItems.forEach(it => {
            if (it && it.id) rawCollageItems.push({ ...it });
        });
    } else {
        if (showBunny) rawCollageItems.push({ id: 'bunny', scale: 1.15, motion: 'auto', speed: 0.2 });
        if (showElephant) rawCollageItems.push({ id: 'elephant', scale: 1.05, motion: 'auto', speed: 0.2 });
        if (showTiger) rawCollageItems.push({ id: 'tiger', scale: 1.08, motion: 'auto', speed: 0.2 });
    }

    const activeCollageItems = rawCollageItems.map((it, idx) => {
        const cKey = String(it.id);
        const speed = getCollageSpeed(cKey, it.speed);
        const cOff = (activeEvent && activeEvent.collageOffsets && typeof activeEvent.collageOffsets === 'object' && activeEvent.collageOffsets[cKey])
            ? activeEvent.collageOffsets[cKey]
            : null;
        const offX = Number(cOff?.x) || 0;
        const offY = Number(cOff?.y) || 0;

        // Posisi dasar kolase jika belum ada koordinat khusus (terpusat saat 1 item agar tidak terpotong di 9:16 / 1:1)
        const totalCollageCount = rawCollageItems.length;
        const defaultPosMap = {
            bunny:    { x: bunnyX, y: 745 },
            elephant: { x: elephantX, y: 735 },
            tiger:    { x: tigerX, y: 742 },
            domba:    { x: 960, y: 740 }
        };
        const itemPhase = safeT * speed + idx * 1.15;
        const centerStartX = totalCollageCount === 1 ? 960 : (totalCollageCount === 2 ? 780 : 560);
        const stepX = totalCollageCount > 1 ? Math.min(280, 800 / (totalCollageCount - 1)) : 0;
        const autoX = centerStartX + (idx * stepX) + Math.sin(itemPhase * 0.65) * 45;
        const autoY = 740 - Math.abs(Math.sin(itemPhase * 1.4)) * 16;
        const fallback = defaultPosMap[cKey] || {
            x: autoX,
            y: autoY
        };
        const baseItemX = (typeof it.x === 'number' && isFinite(it.x)) ? it.x : fallback.x;
        const baseItemY = (typeof it.y === 'number' && isFinite(it.y)) ? it.y : fallback.y;

        return {
            ...it,
            speed,
            x: baseItemX + offX,
            y: baseItemY + offY,
            collageOffsetX: offX,
            collageOffsetY: offY
        };
    });

    // Hitung daftar teks kustom milik Event Mark aktif beserta animasi in/out, scale & posisi
    const rawTextItems = Array.isArray(activeEvent.textItems) ? activeEvent.textItems : [];
    const eventSpanDuration = Math.max(0.4, effectiveEndTime - activeEvent.t);
    const inDur = 0.45;
    const outDur = 0.45;

    const activeTextItems = rawTextItems
        .filter(tItem => tItem && typeof tItem.text === 'string' && tItem.text.trim().length > 0)
        .map((tItem, idx) => {
            const tId = String(tItem.id || `txt_${idx}`);
            const tOff = (activeEvent && activeEvent.textOffsets && typeof activeEvent.textOffsets === 'object' && activeEvent.textOffsets[tId])
                ? activeEvent.textOffsets[tId]
                : null;
            const offX = Number(tOff?.x) || 0;
            const offY = Number(tOff?.y) || 0;

            const baseX = (typeof tItem.x === 'number' && isFinite(tItem.x))
                ? tItem.x
                : (CANVAS_W * 0.5 + (idx - (rawTextItems.length - 1) / 2) * 260);
            const baseY = (typeof tItem.y === 'number' && isFinite(tItem.y))
                ? tItem.y
                : 320;

            const inAnim = tItem.inAnim || 'pop_bounce';
            const outAnim = tItem.outAnim || 'fade_drop';
            const inProg = MathUtil.clamp(elapsed / inDur, 0, 1);
            const timeUntilEnd = Math.max(0, effectiveEndTime - safeT);
            const outProg = timeUntilEnd < outDur ? MathUtil.clamp(1 - (timeUntilEnd / outDur), 0, 1) : 0;

            let animX = 0;
            let animY = 0;
            let animScale = 1;
            let animAlpha = 1;
            let animRot = 0;

            // Animasi Masuk (IN)
            if (inProg < 1) {
                const eOut = MathUtil.easeOutBack ? MathUtil.easeOutBack(inProg) : Math.sin(inProg * Math.PI * 0.5);
                if (inAnim === 'pop_bounce') {
                    animScale *= (0.2 + 0.8 * eOut);
                    animAlpha *= MathUtil.clamp(inProg * 2.2, 0, 1);
                } else if (inAnim === 'slide_left') {
                    animX += (1 - inProg) * -420;
                    animAlpha *= inProg;
                } else if (inAnim === 'slide_right') {
                    animX += (1 - inProg) * 420;
                    animAlpha *= inProg;
                } else if (inAnim === 'slide_top') {
                    animY += (1 - inProg) * -260;
                    animAlpha *= inProg;
                } else if (inAnim === 'slide_bottom') {
                    animY += (1 - inProg) * 260;
                    animAlpha *= inProg;
                } else if (inAnim === 'zoom_spin') {
                    animScale *= inProg;
                    animRot += (1 - inProg) * -0.45;
                    animAlpha *= inProg;
                } else if (inAnim === 'fade') {
                    animAlpha *= inProg;
                }
            }

            // Animasi Keluar (OUT) menjelang akhir durasi Event Mark
            if (outProg > 0) {
                if (outAnim === 'fade_drop') {
                    animY += outProg * 90;
                    animAlpha *= (1 - outProg);
                } else if (outAnim === 'shrink_pop') {
                    animScale *= Math.max(0.01, 1 - outProg);
                    animAlpha *= (1 - outProg);
                } else if (outAnim === 'slide_right') {
                    animX += outProg * 420;
                    animAlpha *= (1 - outProg);
                } else if (outAnim === 'slide_left') {
                    animX += outProg * -420;
                    animAlpha *= (1 - outProg);
                } else if (outAnim === 'slide_top') {
                    animY += outProg * -240;
                    animAlpha *= (1 - outProg);
                } else if (outAnim === 'fade') {
                    animAlpha *= (1 - outProg);
                }
            }

            return {
                id: tId,
                text: tItem.text,
                fontStyle: tItem.fontStyle || 'bubble_candy',
                fillColor: tItem.fillColor || '#FFFDF5',
                strokeColor: tItem.strokeColor || '#FF5A79',
                badgeColor: tItem.badgeColor || '',
                scale: MathUtil.clamp(Number(tItem.scale) || 1.0, 0.3, 8),
                inAnim,
                outAnim,
                x: baseX + offX + animX,
                y: baseY + offY + animY,
                animScale,
                animAlpha: MathUtil.clamp(animAlpha, 0, 1),
                animRot
            };
        });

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
        charScale,
        charSpacing: clampedSpacing,
        showBunny,
        bunnyState: { x: bunnyX, y: 745, hopPhase: bunnyHopPhase, facing: bunnyFacing },
        showElephant,
        elephantState: { x: elephantX, y: 735, walkPhase: elephantWalkPhase, facing: elephantFacing },
        showTiger,
        tigerState: { x: tigerX, y: 742, hopPhase: tigerHopPhase, facing: tigerFacing },
        activeCollageItems,
        activeTextItems,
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
