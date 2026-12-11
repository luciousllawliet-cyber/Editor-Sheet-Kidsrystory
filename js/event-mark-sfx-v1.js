/**
 * =========================================================================
 * EVENT MARK 2 — KHUSUS TIMELINE SOUND EFFECT (50 SFX UMUM)
 * =========================================================================
 * Terpisah sepenuhnya dari Event Mark 1 (Frame/Karakter/Scene) dan terpisah
 * dari panel Audio BGM. Menyimpan daftar marker SFX berbasis waktu (t) yang
 * otomatis berbunyi tepat saat playhead melewati marker tersebut, lengkap
 * dengan indikator visual di timeline, Edit, Export/Import JSON, & localStorage.
 */
(function initEventMark2Sfx() {
    const STORAGE_KEY_SFX_EVENTS = 'counting_numbers_event_mark2_sfx_v1';

    const SFX_50_LIST = [
        { id: 'pop_up',          name: '1. Pop Up',              cat: 'UI & Gerak',    type: 'pop' },
        { id: 'pop_down',        name: '2. Pop Down',            cat: 'UI & Gerak',    type: 'pop_down' },
        { id: 'clap_hands',      name: '3. Tepuk Tangan',        cat: 'Reaksi',        type: 'clap' },
        { id: 'bounce_soft',     name: '4. Bounce Lembut',       cat: 'UI & Gerak',    type: 'bounce' },
        { id: 'bounce_heavy',    name: '5. Bounce Berat',        cat: 'UI & Gerak',    type: 'bounce_heavy' },
        { id: 'confused_huh',    name: '6. Kebingungan (Huh?)',   cat: 'Emosi',         type: 'confused' },
        { id: 'tired_sigh',      name: '7. Cape / Menghela',     cat: 'Emosi',         type: 'tired' },
        { id: 'cry_sad',         name: '8. Nangis / Sedih',      cat: 'Emosi',         type: 'cry' },
        { id: 'laugh_giggle',    name: '9. Ketawa / Cekikikan',  cat: 'Emosi',         type: 'laugh' },
        { id: 'gasp_shock',      name: '10. Kaget (Gasp!)',      cat: 'Emosi',         type: 'gasp' },
        { id: 'boing_spring',    name: '11. Boing / Pegas',      cat: 'UI & Gerak',    type: 'boing' },
        { id: 'whoosh_fast',     name: '12. Whoosh Cepat',       cat: 'Transisi',      type: 'whoosh' },
        { id: 'whoosh_swish',    name: '13. Swish Angin',        cat: 'Transisi',      type: 'swish' },
        { id: 'ding_bell',       name: '14. Ding Lonceng',       cat: 'Notifikasi',    type: 'ding' },
        { id: 'chime_magic',     name: '15. Chime Ajaib',        cat: 'Notifikasi',    type: 'chime' },
        { id: 'sparkle_twinkle', name: '16. Sparkle Berkilau',   cat: 'Notifikasi',    type: 'sparkle' },
        { id: 'fanfare_win',     name: '17. Fanfare Menang',     cat: 'Reaksi',        type: 'fanfare' },
        { id: 'applause_cheer',  name: '18. Sorak & Tepuk',      cat: 'Reaksi',        type: 'cheer' },
        { id: 'drum_roll',       name: '19. Drum Roll',          cat: 'Musik & Ritme', type: 'drumroll' },
        { id: 'kick_bass',       name: '20. Kick Bass',          cat: 'Musik & Ritme', type: 'kick' },
        { id: 'snare_hit',       name: '21. Snare Hit',          cat: 'Musik & Ritme', type: 'snare' },
        { id: 'hihat_tick',      name: '22. Hi-Hat Tick',        cat: 'Musik & Ritme', type: 'hihat' },
        { id: 'woodblock_tok',   name: '23. Woodblock Tok',      cat: 'Musik & Ritme', type: 'woodblock' },
        { id: 'marimba_pluk',    name: '24. Marimba Pluk',       cat: 'Musik & Ritme', type: 'marimba' },
        { id: 'slide_up',        name: '25. Slide Naik',         cat: 'UI & Gerak',    type: 'slide_up' },
        { id: 'slide_down',      name: '26. Slide Turun',        cat: 'UI & Gerak',    type: 'slide_down' },
        { id: 'zip_fast',        name: '27. Zip Cepat',          cat: 'Transisi',      type: 'zip' },
        { id: 'stretch_rubber',  name: '28. Tarik Karet',        cat: 'UI & Gerak',    type: 'stretch' },
        { id: 'thud_fall',       name: '29. Jatuh / Thud',       cat: 'Aksi',          type: 'thud' },
        { id: 'step_footstep',   name: '30. Langkah Kaki',       cat: 'Aksi',          type: 'footstep' },
        { id: 'jump_hop',        name: '31. Lompat (Hop)',       cat: 'Aksi',          type: 'hop' },
        { id: 'spin_whirl',      name: '32. Berputar (Spin)',    cat: 'Aksi',          type: 'spin' },
        { id: 'bonk_head',       name: '33. Bonk Ringan',        cat: 'Komedi',        type: 'bonk' },
        { id: 'sproing_funny',   name: '34. Sproing Lucu',       cat: 'Komedi',        type: 'sproing' },
        { id: 'trombone_sad',    name: '35. Nada Turun Lucu',    cat: 'Komedi',        type: 'sad_slide' },
        { id: 'question_bloop',  name: '36. Bloop Tanda Tanya',  cat: 'Emosi',         type: 'bloop' },
        { id: 'bulb_idea',       name: '37. Muncul Ide (Ting!)', cat: 'Reaksi',        type: 'idea' },
        { id: 'error_buzz',      name: '38. Buzz / Keliru',      cat: 'Notifikasi',    type: 'buzz' },
        { id: 'success_coin',    name: '39. Koin / Sukses',      cat: 'Notifikasi',    type: 'coin' },
        { id: 'bubble_plop',     name: '40. Gelembung Plop',     cat: 'Alam & Dunia',  type: 'bubble' },
        { id: 'water_splash',    name: '41. Percikan Air',       cat: 'Alam & Dunia',  type: 'splash' },
        { id: 'wind_breeze',     name: '42. Hembusan Angin',     cat: 'Alam & Dunia',  type: 'wind' },
        { id: 'bird_chirp',      name: '43. Kicau Burung',       cat: 'Alam & Dunia',  type: 'chirp' },
        { id: 'animal_meow',     name: '44. Suara Meong',        cat: 'Alam & Dunia',  type: 'meow' },
        { id: 'animal_bark',     name: '45. Suara Gonggong',     cat: 'Alam & Dunia',  type: 'bark' },
        { id: 'clock_tick',      name: '46. Detak Jam',          cat: 'Musik & Ritme', type: 'tick' },
        { id: 'laser_zap',       name: '47. Zap Laser',          cat: 'Sci-Fi & Game', type: 'zap' },
        { id: 'power_up',        name: '48. Power Up',           cat: 'Sci-Fi & Game', type: 'powerup' },
        { id: 'countdown_beep',  name: '49. Beep Hitungan',      cat: 'Notifikasi',    type: 'beep' },
        { id: 'ta_da_chord',     name: '50. Ta-Da! Akor',        cat: 'Reaksi',        type: 'tada' }
    ];

    let sfxEventMap = []; // [{ id, t, sfxId, volume, note }]
    let editingSfxIdx = null;
    let _localAudioCtx = null;
    let _lastCheckedTime = -1;
    const _firedMarkIdsInPass = new Set();

    try {
        const raw = localStorage.getItem(STORAGE_KEY_SFX_EVENTS);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) sfxEventMap = parsed;
        }
    } catch (e) {}

    function persistSfxEventMap() {
        try {
            localStorage.setItem(STORAGE_KEY_SFX_EVENTS, JSON.stringify(sfxEventMap));
        } catch (e) {}
    }

    function getSfxContextAndDest() {
        if (window.MultiAudioBridge && typeof window.MultiAudioBridge.ensureAudioCtx === 'function') {
            const ctx = window.MultiAudioBridge.ensureAudioCtx();
            const dest = window.MultiAudioBridge.getMasterGain ? window.MultiAudioBridge.getMasterGain() : null;
            if (ctx) return { ctx, dest: dest || ctx.destination };
        }
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return { ctx: null, dest: null };
        if (!_localAudioCtx) _localAudioCtx = new AudioCtx();
        if (_localAudioCtx.state === 'suspended') _localAudioCtx.resume().catch(() => {});
        return { ctx: _localAudioCtx, dest: _localAudioCtx.destination };
    }

    function makeNoiseBuffer(ctx, durationSec) {
        const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        return buf;
    }

    function playTone(ctx, dest, f0, f1, dur, type = 'sine', peak = 0.55, delay = 0) {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(25, f0), now);
        if (f1 !== null && f1 !== undefined) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(25, f1), now + dur);
        }
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + Math.min(0.015, dur * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(dest);
        osc.start(now);
        osc.stop(now + dur + 0.02);
    }

    function playNoise(ctx, dest, dur, freq, filterType = 'bandpass', peak = 0.55, delay = 0, q = 1.5) {
        const now = ctx.currentTime + delay;
        const src = ctx.createBufferSource();
        src.buffer = makeNoiseBuffer(ctx, dur + 0.02);
        const flt = ctx.createBiquadFilter();
        flt.type = filterType;
        flt.frequency.setValueAtTime(freq, now);
        flt.Q.setValueAtTime(q, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + Math.min(0.01, dur * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(flt);
        flt.connect(g);
        g.connect(dest);
        src.start(now);
        src.stop(now + dur + 0.03);
    }

    function playSfxById(sfxId, volume = 0.85) {
        const item = SFX_50_LIST.find(s => s.id === sfxId);
        if (!item) return;
        const { ctx, dest } = getSfxContextAndDest();
        if (!ctx || !dest) return;

        const vol = Math.max(0, Math.min(4.0, Number(volume ?? 1.25)));
        if (vol <= 0.001) return;

        const gainNode = ctx.createGain();
        gainNode.gain.value = vol;
        gainNode.connect(dest);

        const t = item.type;
        if (t === 'pop') {
            playTone(ctx, gainNode, 280, 760, 0.09, 'sine', 0.35);
        } else if (t === 'pop_down') {
            playTone(ctx, gainNode, 680, 220, 0.1, 'sine', 0.32);
        } else if (t === 'clap') {
            playNoise(ctx, gainNode, 0.06, 1800, 'bandpass', 0.42, 0, 1.2);
            playNoise(ctx, gainNode, 0.07, 2100, 'bandpass', 0.36, 0.11, 1.2);
        } else if (t === 'bounce') {
            playTone(ctx, gainNode, 170, 460, 0.14, 'sine', 0.3);
            playTone(ctx, gainNode, 220, 420, 0.11, 'sine', 0.22, 0.15);
        } else if (t === 'bounce_heavy') {
            playTone(ctx, gainNode, 130, 52, 0.24, 'triangle', 0.42);
            playTone(ctx, gainNode, 110, 48, 0.16, 'sine', 0.28, 0.25);
        } else if (t === 'confused') {
            playTone(ctx, gainNode, 330, 440, 0.14, 'triangle', 0.26, 0);
            playTone(ctx, gainNode, 390, 560, 0.22, 'sine', 0.3, 0.16);
        } else if (t === 'tired') {
            playTone(ctx, gainNode, 410, 190, 0.55, 'sine', 0.24, 0);
            playNoise(ctx, gainNode, 0.45, 700, 'lowpass', 0.14, 0.02, 0.8);
        } else if (t === 'cry') {
            playTone(ctx, gainNode, 540, 390, 0.22, 'sine', 0.24, 0);
            playTone(ctx, gainNode, 520, 360, 0.24, 'sine', 0.24, 0.26);
        } else if (t === 'laugh') {
            [0, 0.11, 0.22, 0.33].forEach((d, idx) => {
                playTone(ctx, gainNode, 420 + idx * 45, 620 + idx * 40, 0.08, 'triangle', 0.25, d);
            });
        } else if (t === 'gasp') {
            playTone(ctx, gainNode, 300, 880, 0.16, 'sine', 0.3);
            playNoise(ctx, gainNode, 0.14, 2400, 'bandpass', 0.18, 0.02, 1.5);
        } else if (t === 'boing') {
            playTone(ctx, gainNode, 150, 620, 0.35, 'sawtooth', 0.2);
        } else if (t === 'whoosh') {
            playNoise(ctx, gainNode, 0.22, 950, 'bandpass', 0.34, 0, 1.0);
        } else if (t === 'swish') {
            playNoise(ctx, gainNode, 0.18, 1600, 'highpass', 0.25, 0, 0.9);
        } else if (t === 'ding') {
            playTone(ctx, gainNode, 1180, 1180, 0.35, 'sine', 0.28);
        } else if (t === 'chime') {
            playTone(ctx, gainNode, 880, 880, 0.25, 'sine', 0.22, 0);
            playTone(ctx, gainNode, 1174.66, 1174.66, 0.3, 'sine', 0.22, 0.08);
            playTone(ctx, gainNode, 1567.98, 1567.98, 0.4, 'sine', 0.22, 0.16);
        } else if (t === 'sparkle') {
            [1320, 1760, 2217, 2637].forEach((fr, i) => {
                playTone(ctx, gainNode, fr, fr * 1.03, 0.14, 'sine', 0.16, i * 0.055);
            });
        } else if (t === 'fanfare') {
            playTone(ctx, gainNode, 523.25, 523.25, 0.14, 'triangle', 0.28, 0);
            playTone(ctx, gainNode, 659.25, 659.25, 0.14, 'triangle', 0.28, 0.13);
            playTone(ctx, gainNode, 783.99, 783.99, 0.14, 'triangle', 0.28, 0.26);
            playTone(ctx, gainNode, 1046.5, 1046.5, 0.38, 'triangle', 0.32, 0.39);
        } else if (t === 'cheer') {
            playNoise(ctx, gainNode, 0.5, 1900, 'bandpass', 0.28, 0, 0.7);
            playTone(ctx, gainNode, 660, 880, 0.25, 'triangle', 0.16, 0.05);
        } else if (t === 'drumroll') {
            for (let i = 0; i < 10; i++) {
                playNoise(ctx, gainNode, 0.05, 900, 'bandpass', 0.22, i * 0.045, 1.5);
            }
        } else if (t === 'kick') {
            playTone(ctx, gainNode, 150, 42, 0.18, 'sine', 0.45);
        } else if (t === 'snare') {
            playNoise(ctx, gainNode, 0.12, 1600, 'highpass', 0.3, 0, 1.0);
            playTone(ctx, gainNode, 190, 90, 0.09, 'triangle', 0.22);
        } else if (t === 'hihat') {
            playNoise(ctx, gainNode, 0.05, 6500, 'highpass', 0.22, 0, 1.2);
        } else if (t === 'woodblock') {
            playTone(ctx, gainNode, 820, 620, 0.06, 'triangle', 0.32);
        } else if (t === 'marimba') {
            playTone(ctx, gainNode, 587.33, 587.33, 0.18, 'sine', 0.28);
        } else if (t === 'slide_up') {
            playTone(ctx, gainNode, 240, 920, 0.22, 'sine', 0.25);
        } else if (t === 'slide_down') {
            playTone(ctx, gainNode, 860, 210, 0.24, 'sine', 0.25);
        } else if (t === 'zip') {
            playNoise(ctx, gainNode, 0.12, 2800, 'bandpass', 0.25, 0, 2.2);
            playTone(ctx, gainNode, 500, 1400, 0.11, 'sawtooth', 0.14);
        } else if (t === 'stretch') {
            playTone(ctx, gainNode, 200, 540, 0.25, 'triangle', 0.22);
        } else if (t === 'thud') {
            playTone(ctx, gainNode, 120, 38, 0.22, 'sine', 0.42);
            playNoise(ctx, gainNode, 0.09, 450, 'lowpass', 0.2, 0, 1.0);
        } else if (t === 'footstep') {
            playTone(ctx, gainNode, 160, 75, 0.07, 'triangle', 0.24);
        } else if (t === 'hop') {
            playTone(ctx, gainNode, 240, 560, 0.13, 'sine', 0.28);
        } else if (t === 'spin') {
            playTone(ctx, gainNode, 450, 820, 0.24, 'sine', 0.2);
        } else if (t === 'bonk') {
            playTone(ctx, gainNode, 320, 140, 0.12, 'triangle', 0.34);
        } else if (t === 'sproing') {
            playTone(ctx, gainNode, 180, 740, 0.28, 'sine', 0.26);
        } else if (t === 'sad_slide') {
            playTone(ctx, gainNode, 440, 220, 0.45, 'sawtooth', 0.16);
        } else if (t === 'bloop') {
            playTone(ctx, gainNode, 350, 650, 0.12, 'sine', 0.25);
        } else if (t === 'idea') {
            playTone(ctx, gainNode, 987.77, 987.77, 0.1, 'sine', 0.24, 0);
            playTone(ctx, gainNode, 1318.51, 1318.51, 0.28, 'sine', 0.28, 0.09);
        } else if (t === 'buzz') {
            playTone(ctx, gainNode, 145, 135, 0.25, 'sawtooth', 0.22);
        } else if (t === 'coin') {
            playTone(ctx, gainNode, 987.77, 987.77, 0.08, 'square', 0.15, 0);
            playTone(ctx, gainNode, 1318.51, 1318.51, 0.26, 'square', 0.15, 0.08);
        } else if (t === 'bubble') {
            playTone(ctx, gainNode, 320, 720, 0.1, 'sine', 0.24);
        } else if (t === 'splash') {
            playNoise(ctx, gainNode, 0.28, 1400, 'bandpass', 0.32, 0, 0.8);
        } else if (t === 'wind') {
            playNoise(ctx, gainNode, 0.45, 550, 'bandpass', 0.2, 0, 1.4);
        } else if (t === 'chirp') {
            playTone(ctx, gainNode, 2100, 2900, 0.08, 'sine', 0.2, 0);
            playTone(ctx, gainNode, 2300, 3100, 0.09, 'sine', 0.2, 0.11);
        } else if (t === 'meow') {
            playTone(ctx, gainNode, 680, 920, 0.14, 'triangle', 0.24, 0);
            playTone(ctx, gainNode, 900, 520, 0.26, 'triangle', 0.22, 0.14);
        } else if (t === 'bark') {
            playTone(ctx, gainNode, 240, 130, 0.09, 'sawtooth', 0.25, 0);
            playTone(ctx, gainNode, 260, 140, 0.09, 'sawtooth', 0.25, 0.13);
        } else if (t === 'tick') {
            playTone(ctx, gainNode, 2400, 2400, 0.03, 'sine', 0.2);
        } else if (t === 'zap') {
            playTone(ctx, gainNode, 1400, 180, 0.16, 'sawtooth', 0.22);
        } else if (t === 'powerup') {
            [440, 554, 659, 880].forEach((fr, i) => {
                playTone(ctx, gainNode, fr, fr * 1.05, 0.1, 'triangle', 0.24, i * 0.06);
            });
        } else if (t === 'beep') {
            playTone(ctx, gainNode, 1046.5, 1046.5, 0.11, 'sine', 0.24);
        } else if (t === 'tada') {
            playTone(ctx, gainNode, 523.25, 523.25, 0.12, 'triangle', 0.26, 0);
            playTone(ctx, gainNode, 659.25, 659.25, 0.12, 'triangle', 0.26, 0.1);
            playTone(ctx, gainNode, 783.99, 783.99, 0.35, 'triangle', 0.3, 0.2);
        }
    }

    // =========================================================================
    // UI EVENT MARK 2 (KHUSUS SOUND EFFECT — TERPISAH DARI EVENT MARK 1 & AUDIO)
    // =========================================================================
    function renderSfxMarkersOnTimeline() {
        const ticksLayer = document.getElementById('beatTicksLayer');
        if (!ticksLayer) return;
        ticksLayer.querySelectorAll('.sfx-mark2-pin').forEach(el => el.remove());

        const maxDur = typeof getDuration === 'function' ? getDuration() : 30;
        if (maxDur <= 0) return;

        sfxEventMap.forEach((ev, idx) => {
            if (ev.t < 0 || ev.t > maxDur) return;
            const sfxMeta = SFX_50_LIST.find(s => s.id === ev.sfxId);
            const pin = document.createElement('div');
            pin.className = 'sfx-mark2-pin';
            pin.style.cssText = `
                position:absolute;
                bottom:0;
                left:${(ev.t / maxDur) * 100}%;
                width:4px;
                height:100%;
                background:#f59e0b;
                box-shadow:0 0 6px rgba(245,158,11,0.9);
                pointer-events:none;
                z-index:4;
            `;
            pin.title = `SFX #${idx + 1} @ ${ev.t.toFixed(2)}s — ${sfxMeta ? sfxMeta.name : ev.sfxId}`;
            ticksLayer.appendChild(pin);
        });
    }

    function renderEventMark2List() {
        const listEl = document.getElementById('eventMark2SfxList');
        if (!listEl) return;

        listEl.innerHTML = '';
        if (sfxEventMap.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:11px;color:#94a3b8;';
            empty.textContent = 'Belum ada Event Mark 2 (SFX). Geser timeline ke detik yang diinginkan, pilih Sound Effect, lalu klik "+ Mark SFX di Waktu Ini".';
            listEl.appendChild(empty);
            renderSfxMarkersOnTimeline();
            return;
        }

        sfxEventMap.forEach((ev, idx) => {
            const meta = SFX_50_LIST.find(s => s.id === ev.sfxId);
            const row = document.createElement('div');
            row.style.cssText = `padding:7px 8px;border:1px solid ${editingSfxIdx === idx ? '#f59e0b' : '#475569'};border-radius:6px;background:${editingSfxIdx === idx ? 'rgba(120,53,15,0.35)' : 'rgba(30,41,59,0.85)'};display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;`;

            const info = document.createElement('span');
            info.style.cssText = 'font-size:11px;font-weight:700;color:#fbbf24;';
            info.textContent = `SFX #${idx + 1} [${Number(ev.t).toFixed(2)}s] • ${meta ? meta.name : ev.sfxId} (Vol: ${Math.round((ev.volume ?? 1.40) * 100)}%)`;

            const ctrls = document.createElement('div');
            ctrls.style.cssText = 'display:flex;align-items:center;gap:4px;';

            const timeInput = document.createElement('input');
            timeInput.type = 'number';
            timeInput.step = '0.05';
            timeInput.min = '0';
            timeInput.value = Number(ev.t).toFixed(2);
            timeInput.style.cssText = 'width:58px;padding:2px 4px;font-size:11px;';
            timeInput.title = 'Waktu muncul SFX (detik)';
            timeInput.addEventListener('change', () => {
                ev.t = Math.max(0, parseFloat(timeInput.value) || 0);
                sfxEventMap.sort((a, b) => a.t - b.t);
                persistSfxEventMap();
                renderEventMark2List();
            });

            const testBtn = document.createElement('button');
            testBtn.type = 'button';
            testBtn.textContent = '🔊';
            testBtn.title = 'Tes bunyi SFX ini';
            testBtn.style.cssText = 'padding:2px 6px;font-size:11px;cursor:pointer;';
            testBtn.addEventListener('click', () => playSfxById(ev.sfxId, ev.volume));

            const jumpBtn = document.createElement('button');
            jumpBtn.type = 'button';
            jumpBtn.textContent = '▶';
            jumpBtn.title = 'Lompat playhead ke waktu SFX ini';
            jumpBtn.style.cssText = 'padding:2px 6px;font-size:11px;cursor:pointer;';
            jumpBtn.addEventListener('click', () => {
                if (typeof setMasterTime === 'function') setMasterTime(ev.t);
                if (typeof renderSceneAtTime === 'function') renderSceneAtTime(ev.t, true);
            });

            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.textContent = '✏️';
            editBtn.title = 'Edit pilihan SFX & volume marker ini';
            editBtn.style.cssText = 'padding:2px 6px;font-size:11px;cursor:pointer;';
            editBtn.addEventListener('click', () => {
                editingSfxIdx = idx;
                const sel = document.getElementById('em2SfxSelect');
                const volSl = document.getElementById('em2SfxVolume');
                const volLb = document.getElementById('em2SfxVolLabel');
                const saveBtn = document.getElementById('btnSaveEm2Sfx');
                const cancelBtn = document.getElementById('btnCancelEm2Sfx');
                if (sel) sel.value = ev.sfxId;
                if (volSl) volSl.value = String(ev.volume ?? 1.40);
                if (volLb) volLb.textContent = `${Math.round((ev.volume ?? 1.40) * 100)}%`;
                if (saveBtn) saveBtn.style.display = 'inline-block';
                if (cancelBtn) cancelBtn.style.display = 'inline-block';
                renderEventMark2List();
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.textContent = '✕';
            delBtn.title = 'Hapus marker SFX ini';
            delBtn.style.cssText = 'padding:2px 6px;font-size:11px;cursor:pointer;';
            delBtn.addEventListener('click', () => {
                if (editingSfxIdx === idx) editingSfxIdx = null;
                sfxEventMap.splice(idx, 1);
                persistSfxEventMap();
                renderEventMark2List();
            });

            ctrls.append(timeInput, testBtn, jumpBtn, editBtn, delBtn);
            row.append(info, ctrls);
            listEl.appendChild(row);
        });

        renderSfxMarkersOnTimeline();
    }

    function ensureEventMark2UI() {
        if (document.getElementById('eventMark2SfxSection')) return;

        // Tempatkan di bawah Event Mark 1 (eventVisualList / btnMarkEvent), BUKAN di tempat Audio
        const eventMark1Anchor = document.getElementById('eventVisualList')?.closest('.section-card, .panel-box, .control-group, div')
            || document.getElementById('btnMarkEvent')?.closest('.section-card, .panel-box, .control-group, div')
            || document.body;

        const optionsHtml = SFX_50_LIST.map(s => `<option value="${s.id}">${s.name} — [${s.cat}]</option>`).join('');

        const section = document.createElement('div');
        section.id = 'eventMark2SfxSection';
        section.style.cssText = 'margin-top:12px;padding:12px;border:1px solid #d97706;border-radius:8px;background:rgba(15,23,42,0.82);';

        section.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <strong style="font-size:13px;color:#fbbf24;">🎬 Event Mark 2 — Timeline Sound Effect (50 SFX Umum)</strong>
                <span style="font-size:11px;color:#cbd5e1;">Terpisah dari Event Mark 1 (Frame)</span>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
                <select id="em2SfxSelect" style="flex:1;min-width:210px;padding:5px 7px;font-size:12px;">
                    ${optionsHtml}
                </select>
                <button type="button" id="btnTestEm2Sfx" style="padding:5px 9px;font-size:11px;cursor:pointer;">🔊 Tes Bunyi</button>
            </div>
            <div style="display:flex;align-items:center;gap:8px;font-size:11px;color:#cbd5e1;margin-bottom:8px;">
                <span>Volume SFX:</span>
                <input type="range" id="em2SfxVolume" min="0" max="3.5" step="0.02" value="1.40" style="flex:1;">
                <span id="em2SfxVolLabel" style="width:40px;text-align:right;">85%</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
                <button type="button" id="btnAddEm2Sfx" style="padding:6px 10px;font-size:11px;font-weight:700;background:#d97706;color:#fff;border:none;border-radius:6px;cursor:pointer;">
                    + Mark SFX di Waktu Ini
                </button>
                <button type="button" id="btnSaveEm2Sfx" style="display:none;padding:6px 10px;font-size:11px;font-weight:700;background:#16a34a;color:#fff;border:none;border-radius:6px;cursor:pointer;">
                    💾 Simpan Edit SFX
                </button>
                <button type="button" id="btnCancelEm2Sfx" style="display:none;padding:6px 10px;font-size:11px;cursor:pointer;">
                    Batal
                </button>
                <button type="button" id="btnClearEm2Sfx" style="padding:6px 9px;font-size:11px;cursor:pointer;">
                    🗑️ Hapus Semua SFX
                </button>
            </div>
            <div id="eventMark2SfxList" style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;"></div>
        `;

        if (eventMark1Anchor.parentElement) {
            eventMark1Anchor.parentElement.insertBefore(section, eventMark1Anchor.nextSibling);
        } else {
            document.body.appendChild(section);
        }

        const sel = document.getElementById('em2SfxSelect');
        const volSl = document.getElementById('em2SfxVolume');
        const volLb = document.getElementById('em2SfxVolLabel');

        volSl?.addEventListener('input', () => {
            if (volLb) volLb.textContent = `${Math.round((parseFloat(volSl.value) || 0) * 100)}%`;
        });

        document.getElementById('btnTestEm2Sfx')?.addEventListener('click', () => {
            playSfxById(sel?.value || 'pop_up', parseFloat(volSl?.value || '1.40'));
        });

        document.getElementById('btnAddEm2Sfx')?.addEventListener('click', () => {
            const curT = typeof getMasterTime === 'function' ? Number(getMasterTime().toFixed(3)) : 0;
            const sfxId = sel?.value || 'pop_up';
            const volume = parseFloat(volSl?.value || '1.40');
            sfxEventMap.push({
                id: `sfxm_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                t: curT,
                sfxId,
                volume
            });
            sfxEventMap.sort((a, b) => a.t - b.t);
            persistSfxEventMap();
            renderEventMark2List();
            playSfxById(sfxId, volume);
        });

        document.getElementById('btnSaveEm2Sfx')?.addEventListener('click', () => {
            if (editingSfxIdx === null || !sfxEventMap[editingSfxIdx]) return;
            sfxEventMap[editingSfxIdx].sfxId = sel?.value || 'pop_up';
            sfxEventMap[editingSfxIdx].volume = parseFloat(volSl?.value || '1.40');
            editingSfxIdx = null;
            document.getElementById('btnSaveEm2Sfx').style.display = 'none';
            document.getElementById('btnCancelEm2Sfx').style.display = 'none';
            persistSfxEventMap();
            renderEventMark2List();
        });

        document.getElementById('btnCancelEm2Sfx')?.addEventListener('click', () => {
            editingSfxIdx = null;
            document.getElementById('btnSaveEm2Sfx').style.display = 'none';
            document.getElementById('btnCancelEm2Sfx').style.display = 'none';
            renderEventMark2List();
        });

        document.getElementById('btnClearEm2Sfx')?.addEventListener('click', () => {
            editingSfxIdx = null;
            sfxEventMap = [];
            persistSfxEventMap();
            renderEventMark2List();
        });

        renderEventMark2List();
    }

    // Hook ke renderSceneAtTime & renderBeatTicksOnTimeline agar Event Mark 2 jalan otomatis saat Play
    function hookPlaybackTrigger() {
        if (typeof renderBeatTicksOnTimeline === 'function' && !renderBeatTicksOnTimeline._hookedEm2) {
            const _origTicks = renderBeatTicksOnTimeline;
            const wrappedTicks = function() {
                _origTicks();
                renderSfxMarkersOnTimeline();
            };
            wrappedTicks._hookedEm2 = true;
            window.renderBeatTicksOnTimeline = wrappedTicks;
        }

        if (typeof renderSceneAtTime === 'function' && !renderSceneAtTime._hookedEm2) {
            const _origRender = renderSceneAtTime;
            const wrappedRender = function(t, force) {
                _origRender(t, force);

                const playing = typeof isCurrentlyPlaying === 'function' ? isCurrentlyPlaying() : false;
                if (!playing) {
                    _lastCheckedTime = t;
                    _firedMarkIdsInPass.clear();
                    return;
                }

                // Reset daftar trigger jika timeline lompat mundur / loop
                if (_lastCheckedTime < 0 || t < _lastCheckedTime - 0.05) {
                    _firedMarkIdsInPass.clear();
                    _lastCheckedTime = Math.max(0, t - 0.02);
                }

                for (let i = 0; i < sfxEventMap.length; i++) {
                    const m = sfxEventMap[i];
                    if (_firedMarkIdsInPass.has(m.id)) continue;
                    if (m.t >= _lastCheckedTime - 0.015 && m.t <= t + 0.025) {
                        _firedMarkIdsInPass.add(m.id);
                        playSfxById(m.sfxId, m.volume);
                    }
                }
                _lastCheckedTime = t;
            };
            wrappedRender._hookedEm2 = true;
            window.renderSceneAtTime = wrappedRender;
        }
    }

    function boot() {
        ensureEventMark2UI();
        hookPlaybackTrigger();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
    window.addEventListener('load', boot);

    window.EventMark2Sfx = {
        getEvents: () => sfxEventMap,
        setEvents: (arr) => {
            if (Array.isArray(arr)) {
                sfxEventMap = arr.sort((a, b) => a.t - b.t);
                persistSfxEventMap();
                renderEventMark2List();
            }
        },
        playSfxById,
        getCatalog: () => SFX_50_LIST
    };
})();
Menganalisis
