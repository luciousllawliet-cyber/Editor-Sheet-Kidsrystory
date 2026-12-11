/**
 * =========================================================================
 * MULTI-AUDIO MIXER + 50 SOUND EFFECTS ENGINE (v2)
 * =========================================================================
 * Memperbaiki sinkronisasi Play/Pause/Loop/Durasi pada Multi-Audio,
 * mencegah Pause kembali ke 0, serta menyediakan 50 Sound Effect umum
 * berbasis Web Audio API (tanpa perlu file eksternal tambahan) yang dapat
 * di-preview, dipicu otomatis sesuai aksi/event, atau ditautkan ke Event Mark.
 */
(function initMultiAudioAndSfxV2() {
    const MultiAudioState = {
        tracks: [], // { id, name, audioEl, url, volume, rate, muted, solo }
        masterTime: 0,
        playing: false
    };

    let _seq = 1;
    let _audioCtx = null;
    let _exportDest = null;
    let _masterGain = null;
    const _connectedEls = new WeakSet();
    let _lastTriggeredEventKey = '';
    let _lastTriggeredBeatIdx = -1;

    function ensureAudioCtx() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!_audioCtx) {
            _audioCtx = new AudioCtx();
            _masterGain = _audioCtx.createGain();
            _masterGain.gain.value = 1.0;
            _masterGain.connect(_audioCtx.destination);
            _exportDest = _audioCtx.createMediaStreamDestination();
            _masterGain.connect(_exportDest);
        }
        if (_audioCtx.state === 'suspended') {
            _audioCtx.resume().catch(() => {});
        }
        return _audioCtx;
    }

    function connectAudioElement(el) {
        if (!el || _connectedEls.has(el)) return;
        const ctx = ensureAudioCtx();
        if (!ctx || !_masterGain) return;
        try {
            const src = ctx.createMediaElementSource(el);
            src.connect(_masterGain);
            _connectedEls.add(el);
        } catch (e) {}
    }

    function hasAnySolo() {
        return MultiAudioState.tracks.some(t => Boolean(t.solo));
    }

    function getGlobalRate() {
        if (typeof manualPlaybackRate === 'number' && isFinite(manualPlaybackRate) && manualPlaybackRate > 0) {
            return manualPlaybackRate;
        }
        return 1.0;
    }

    function applyParamsToTrack(tr) {
        if (!tr || !tr.audioEl) return;
        tr.audioEl.loop = Boolean(tr.loop);
        const anySolo = hasAnySolo();
        const audible = !tr.muted && (!anySolo || tr.solo);
        const vol = audible ? Math.max(0, Math.min(1.0, Number(tr.volume ?? 1.0))) : 0;
        tr.audioEl.volume = vol;

        const trRate = Math.max(0.25, Math.min(2.5, Number(tr.rate ?? 1.0)));
        const finalRate = Math.max(0.25, Math.min(4.0, trRate * getGlobalRate()));
        try {
            tr.audioEl.playbackRate = finalRate;
        } catch (e) {}
    }

    function applyParamsToAllTracks() {
        MultiAudioState.tracks.forEach(applyParamsToTrack);
    }

    function getReadyTracks() {
        return MultiAudioState.tracks.filter(t => t.audioEl && isFinite(t.audioEl.duration) && t.audioEl.duration > 0);
    }

    function getMultiTracksDuration() {
        const ready = getReadyTracks();
        if (ready.length === 0) return 0;
        let maxSec = 0;
        ready.forEach(tr => {
            const trRate = Math.max(0.25, Number(tr.rate ?? 1.0));
            const effDur = tr.audioEl.duration / trRate;
            if (effDur > maxSec) maxSec = effDur;
        });
        return maxSec;
    }

    function computeEffectiveTime(fallbackT) {
        const ready = getReadyTracks();
        if (ready.length > 0) {
            // Gunakan rata-rata atau track pertama yang aktif & belum selesai
            let bestT = null;
            // Prioritaskan track non-loop sebagai referensi waktu utama agar waktu timeline terus maju melampaui 1 putaran backsound
            const nonLoopReady = ready.filter(t => !t.loop);
            const clockCandidates = nonLoopReady.length > 0 ? nonLoopReady : ready;
            for (let i = 0; i < clockCandidates.length; i++) {
                const tr = clockCandidates[i];
                const trRate = Math.max(0.25, Number(tr.rate ?? 1.0));
                if (!tr.audioEl.paused && !tr.audioEl.ended) {
                    const mappedT = tr.audioEl.currentTime / trRate;
                    if (bestT === null) bestT = mappedT;
                }
            }
            if (bestT !== null) {
                MultiAudioState.masterTime = bestT;
                return bestT;
            }
            if (MultiAudioState.playing) {
                const tr0 = ready[0];
                const r0 = Math.max(0.25, Number(tr0.rate ?? 1.0));
                return Math.min(getMultiTracksDuration(), tr0.audioEl.currentTime / r0);
            }
        }
        return fallbackT;
    }

    function addAudioFiles(fileList) {
        if (!fileList || fileList.length === 0) return;
        ensureAudioCtx();

        Array.from(fileList).forEach((file) => {
            const url = URL.createObjectURL(file);
            const audioEl = new Audio();
            audioEl.src = url;
            audioEl.preload = 'metadata';

            const defaultVol = MultiAudioState.tracks.length === 0 ? 1.0 : 0.7;
            const track = {
                id: `trk_${Date.now()}_${_seq++}`,
                name: file.name,
                audioEl,
                url,
                volume: defaultVol,
                rate: 1.0,
                muted: false,
                solo: false,
                loop: false
            };

            audioEl.addEventListener('loadedmetadata', () => {
                connectAudioElement(audioEl);
                applyParamsToTrack(track);
                if (typeof TransportState !== 'undefined') {
                    TransportState.hasLoadedAudio = true;
                }
                if (typeof beats !== 'undefined' && typeof generateBeatsFromBpm === 'function' && typeof TransportState !== 'undefined') {
                    const dur = getMultiTracksDuration();
                    if (dur > 0 && (!beats || beats.length === 0)) {
                        beats = generateBeatsFromBpm(TransportState.bpm, dur);
                    }
                }
                if (typeof syncEditorsFromData === 'function') syncEditorsFromData();
                if (typeof renderSceneAtTime === 'function') {
                    renderSceneAtTime(MultiAudioState.masterTime || 0, true);
                }
                renderMixerUI();
            });

            MultiAudioState.tracks.push(track);
            applyParamsToTrack(track);
        });

        renderMixerUI();
    }

    function removeTrack(id) {
        const idx = MultiAudioState.tracks.findIndex(t => t.id === id);
        if (idx === -1) return;
        const [removed] = MultiAudioState.tracks.splice(idx, 1);
        try {
            removed.audioEl.pause();
            if (removed.url) URL.revokeObjectURL(removed.url);
        } catch (e) {}
        if (typeof TransportState !== 'undefined') {
            const hasPrimary = typeof bgmAudio !== 'undefined' && bgmAudio && isFinite(bgmAudio.duration) && bgmAudio.duration > 0;
            TransportState.hasLoadedAudio = hasPrimary || getReadyTracks().length > 0;
        }
        renderMixerUI();
    }

    // =========================================================================
    // 50 SOUND EFFECTS LIBRARY (WEB AUDIO API SYNTHESIS)
    // =========================================================================
    const SFX_50_CATALOG = [
        { id: 'pop_up',         name: '1. Pop Up',             cat: 'UI & Gerak',    type: 'pop' },
        { id: 'pop_down',       name: '2. Pop Down',           cat: 'UI & Gerak',    type: 'pop_down' },
        { id: 'clap_hands',     name: '3. Tepuk Tangan',       cat: 'Reaksi',        type: 'clap' },
        { id: 'bounce_soft',    name: '4. Bounce Lembut',      cat: 'UI & Gerak',    type: 'bounce' },
        { id: 'bounce_heavy',   name: '5. Bounce Berat',       cat: 'UI & Gerak',    type: 'bounce_heavy' },
        { id: 'confused_huh',   name: '6. Kebingungan (Huh?)',  cat: 'Emosi',         type: 'confused' },
        { id: 'tired_sigh',     name: '7. Cape / Menghela',    cat: 'Emosi',         type: 'tired' },
        { id: 'cry_sad',        name: '8. Nangis / Sedih',     cat: 'Emosi',         type: 'cry' },
        { id: 'laugh_giggle',   name: '9. Ketawa / Cekikikan', cat: 'Emosi',         type: 'laugh' },
        { id: 'gasp_shock',     name: '10. Kaget (Gasp!)',     cat: 'Emosi',         type: 'gasp' },
        { id: 'boing_spring',   name: '11. Boing / Pegas',     cat: 'UI & Gerak',    type: 'boing' },
        { id: 'whoosh_fast',    name: '12. Whoosh Cepat',      cat: 'Transisi',      type: 'whoosh' },
        { id: 'whoosh_swish',   name: '13. Swish Angin',       cat: 'Transisi',      type: 'swish' },
        { id: 'ding_bell',      name: '14. Ding Lonceng',      cat: 'Notifikasi',    type: 'ding' },
        { id: 'chime_magic',    name: '15. Chime Ajaib',       cat: 'Notifikasi',    type: 'chime' },
        { id: 'sparkle_twinkle',name: '16. Sparkle Berkilau',  cat: 'Notifikasi',    type: 'sparkle' },
        { id: 'fanfare_win',    name: '17. Fanfare Menang',    cat: 'Reaksi',        type: 'fanfare' },
        { id: 'applause_cheer', name: '18. Sorak & Tepuk',     cat: 'Reaksi',        type: 'cheer' },
        { id: 'drum_roll',      name: '19. Drum Roll',         cat: 'Musik & Ritme', type: 'drumroll' },
        { id: 'kick_bass',      name: '20. Kick Bass',         cat: 'Musik & Ritme', type: 'kick' },
        { id: 'snare_hit',      name: '21. Snare Hit',         cat: 'Musik & Ritme', type: 'snare' },
        { id: 'hihat_tick',     name: '22. Hi-Hat Tick',       cat: 'Musik & Ritme', type: 'hihat' },
        { id: 'woodblock_tok',  name: '23. Woodblock Tok',     cat: 'Musik & Ritme', type: 'woodblock' },
        { id: 'marimba_pluk',   name: '24. Marimba Pluk',      cat: 'Musik & Ritme', type: 'marimba' },
        { id: 'slide_up',       name: '25. Slide Naik',        cat: 'UI & Gerak',    type: 'slide_up' },
        { id: 'slide_down',     name: '26. Slide Turun',       cat: 'UI & Gerak',    type: 'slide_down' },
        { id: 'zip_fast',       name: '27. Zip Cepat',         cat: 'Transisi',      type: 'zip' },
        { id: 'stretch_rubber', name: '28. Tarik Karet',       cat: 'UI & Gerak',    type: 'stretch' },
        { id: 'thud_fall',      name: '29. Jatuh / Thud',      cat: 'Aksi',          type: 'thud' },
        { id: 'step_footstep',  name: '30. Langkah Kaki',      cat: 'Aksi',          type: 'footstep' },
        { id: 'jump_hop',       name: '31. Lompat (Hop)',      cat: 'Aksi',          type: 'hop' },
        { id: 'spin_whirl',     name: '32. Berputar (Spin)',   cat: 'Aksi',          type: 'spin' },
        { id: 'bonk_head',      name: '33. Bonk Ringan',       cat: 'Komedi',        type: 'bonk' },
        { id: 'sproing_funny',  name: '34. Sproing Lucu',      cat: 'Komedi',        type: 'sproing' },
        { id: 'trombone_sad',   name: '35. Nada Turun Lucu',   cat: 'Komedi',        type: 'sad_slide' },
        { id: 'question_bloop', name: '36. Bloop Tanda Tanya', cat: 'Emosi',         type: 'bloop' },
        { id: 'bulb_idea',      name: '37. Muncul Ide (Ting!)',cat: 'Reaksi',        type: 'idea' },
        { id: 'error_buzz',     name: '38. Buzz / Keliru',     cat: 'Notifikasi',    type: 'buzz' },
        { id: 'success_coin',   name: '39. Koin / Sukses',     cat: 'Notifikasi',    type: 'coin' },
        { id: 'bubble_plop',    name: '40. Gelembung Plop',    cat: 'Alam & Dunia',  type: 'bubble' },
        { id: 'water_splash',   name: '41. Percikan Air',      cat: 'Alam & Dunia',  type: 'splash' },
        { id: 'wind_breeze',    name: '42. Hembusan Angin',    cat: 'Alam & Dunia',  type: 'wind' },
        { id: 'bird_chirp',     name: '43. Kicau Burung',      cat: 'Alam & Dunia',  type: 'chirp' },
        { id: 'animal_meow',    name: '44. Suara Meong',       cat: 'Alam & Dunia',  type: 'meow' },
        { id: 'animal_bark',    name: '45. Suara Gonggong',    cat: 'Alam & Dunia',  type: 'bark' },
        { id: 'clock_tick',     name: '46. Detak Jam',         cat: 'Musik & Ritme', type: 'tick' },
        { id: 'laser_zap',      name: '47. Zap Laser',         cat: 'Sci-Fi & Game', type: 'zap' },
        { id: 'power_up',       name: '48. Power Up',          cat: 'Sci-Fi & Game', type: 'powerup' },
        { id: 'countdown_beep', name: '49. Beep Hitungan',     cat: 'Notifikasi',    type: 'beep' },
        { id: 'ta_da_chord',    name: '50. Ta-Da! Akor',       cat: 'Reaksi',        type: 'tada' }
    ];

    const SfxState = {
        volume: 0.75,
        autoByAction: true,
        selectedId: 'pop_up'
    };

    function makeNoiseBuffer(ctx, durationSec) {
        const len = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
            data[i] = (Math.random() * 2 - 1);
        }
        return buf;
    }

    function playTone(ctx, dest, freqStart, freqEnd, dur, type = 'sine', gainPeak = 0.25, delay = 0) {
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(25, freqStart), now);
        if (freqEnd !== null && freqEnd !== undefined) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + dur);
        }
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.015, dur * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(dest);
        osc.start(now);
        osc.stop(now + dur + 0.02);
    }

    function playNoiseBurst(ctx, dest, dur, filterFreq, filterType = 'bandpass', gainPeak = 0.25, delay = 0, qVal = 1.5) {
        const now = ctx.currentTime + delay;
        const src = ctx.createBufferSource();
        src.buffer = makeNoiseBuffer(ctx, dur + 0.02);
        const filter = ctx.createBiquadFilter();
        filter.type = filterType;
        filter.frequency.setValueAtTime(filterFreq, now);
        filter.Q.setValueAtTime(qVal, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.01, dur * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(filter);
        filter.connect(g);
        g.connect(dest);
        src.start(now);
        src.stop(now + dur + 0.03);
    }

    function triggerSoundEffect(sfxId, volOverride) {
        if (!sfxId || sfxId === 'none') return;
        const item = SFX_50_CATALOG.find(s => s.id === sfxId);
        if (!item) return;

        const ctx = ensureAudioCtx();
        if (!ctx || !_masterGain) return;

        const effVol = Math.max(0, Math.min(1.5, (volOverride !== undefined ? Number(volOverride) : SfxState.volume)));
        if (effVol <= 0.001) return;

        const sfxGain = ctx.createGain();
        sfxGain.gain.value = effVol;
        sfxGain.connect(_masterGain);

        const t = item.type;
        if (t === 'pop') {
            playTone(ctx, sfxGain, 280, 760, 0.09, 'sine', 0.35);
        } else if (t === 'pop_down') {
            playTone(ctx, sfxGain, 680, 220, 0.1, 'sine', 0.32);
        } else if (t === 'clap') {
            playNoiseBurst(ctx, sfxGain, 0.06, 1800, 'bandpass', 0.4, 0, 1.2);
            playNoiseBurst(ctx, sfxGain, 0.07, 2100, 'bandpass', 0.35, 0.11, 1.2);
        } else if (t === 'bounce') {
            playTone(ctx, sfxGain, 170, 460, 0.14, 'sine', 0.3);
            playTone(ctx, sfxGain, 220, 420, 0.11, 'sine', 0.2, 0.15);
        } else if (t === 'bounce_heavy') {
            playTone(ctx, sfxGain, 130, 52, 0.24, 'triangle', 0.42);
            playTone(ctx, sfxGain, 110, 48, 0.16, 'sine', 0.28, 0.25);
        } else if (t === 'confused') {
            playTone(ctx, sfxGain, 330, 440, 0.14, 'triangle', 0.25, 0);
            playTone(ctx, sfxGain, 390, 560, 0.22, 'sine', 0.28, 0.16);
        } else if (t === 'tired') {
            playTone(ctx, sfxGain, 410, 190, 0.55, 'sine', 0.22, 0);
            playNoiseBurst(ctx, sfxGain, 0.45, 700, 'lowpass', 0.12, 0.02, 0.8);
        } else if (t === 'cry') {
            playTone(ctx, sfxGain, 540, 390, 0.22, 'sine', 0.22, 0);
            playTone(ctx, sfxGain, 520, 360, 0.24, 'sine', 0.22, 0.26);
        } else if (t === 'laugh') {
            [0, 0.11, 0.22, 0.33].forEach((d, idx) => {
                playTone(ctx, sfxGain, 420 + idx * 45, 620 + idx * 40, 0.08, 'triangle', 0.24, d);
            });
        } else if (t === 'gasp') {
            playTone(ctx, sfxGain, 300, 880, 0.16, 'sine', 0.3);
            playNoiseBurst(ctx, sfxGain, 0.14, 2400, 'bandpass', 0.18, 0.02, 1.5);
        } else if (t === 'boing') {
            playTone(ctx, sfxGain, 150, 620, 0.35, 'sawtooth', 0.18);
        } else if (t === 'whoosh') {
            playNoiseBurst(ctx, sfxGain, 0.22, 950, 'bandpass', 0.32, 0, 1.0);
        } else if (t === 'swish') {
            playNoiseBurst(ctx, sfxGain, 0.18, 1600, 'highpass', 0.24, 0, 0.9);
        } else if (t === 'ding') {
            playTone(ctx, sfxGain, 1180, 1180, 0.35, 'sine', 0.28);
        } else if (t === 'chime') {
            playTone(ctx, sfxGain, 880, 880, 0.25, 'sine', 0.22, 0);
            playTone(ctx, sfxGain, 1174.66, 1174.66, 0.3, 'sine', 0.22, 0.08);
            playTone(ctx, sfxGain, 1567.98, 1567.98, 0.4, 'sine', 0.22, 0.16);
        } else if (t === 'sparkle') {
            [1320, 1760, 2217, 2637].forEach((fr, i) => {
                playTone(ctx, sfxGain, fr, fr * 1.03, 0.14, 'sine', 0.16, i * 0.055);
            });
        } else if (t === 'fanfare') {
            playTone(ctx, sfxGain, 523.25, 523.25, 0.14, 'triangle', 0.28, 0);
            playTone(ctx, sfxGain, 659.25, 659.25, 0.14, 'triangle', 0.28, 0.13);
            playTone(ctx, sfxGain, 783.99, 783.99, 0.14, 'triangle', 0.28, 0.26);
            playTone(ctx, sfxGain, 1046.5, 1046.5, 0.38, 'triangle', 0.32, 0.39);
        } else if (t === 'cheer') {
            playNoiseBurst(ctx, sfxGain, 0.5, 1900, 'bandpass', 0.28, 0, 0.7);
            playTone(ctx, sfxGain, 660, 880, 0.25, 'triangle', 0.16, 0.05);
        } else if (t === 'drumroll') {
            for (let i = 0; i < 10; i++) {
                playNoiseBurst(ctx, sfxGain, 0.05, 900, 'bandpass', 0.22, i * 0.045, 1.5);
            }
        } else if (t === 'kick') {
            playTone(ctx, sfxGain, 150, 42, 0.18, 'sine', 0.45);
        } else if (t === 'snare') {
            playNoiseBurst(ctx, sfxGain, 0.12, 1600, 'highpass', 0.3, 0, 1.0);
            playTone(ctx, sfxGain, 190, 90, 0.09, 'triangle', 0.22);
        } else if (t === 'hihat') {
            playNoiseBurst(ctx, sfxGain, 0.05, 6500, 'highpass', 0.22, 0, 1.2);
        } else if (t === 'woodblock') {
            playTone(ctx, sfxGain, 820, 620, 0.06, 'triangle', 0.32);
        } else if (t === 'marimba') {
            playTone(ctx, sfxGain, 587.33, 587.33, 0.18, 'sine', 0.28);
        } else if (t === 'slide_up') {
            playTone(ctx, sfxGain, 240, 920, 0.22, 'sine', 0.25);
        } else if (t === 'slide_down') {
            playTone(ctx, sfxGain, 860, 210, 0.24, 'sine', 0.25);
        } else if (t === 'zip') {
            playNoiseBurst(ctx, sfxGain, 0.12, 2800, 'bandpass', 0.25, 0, 2.2);
            playTone(ctx, sfxGain, 500, 1400, 0.11, 'sawtooth', 0.14);
        } else if (t === 'stretch') {
            playTone(ctx, sfxGain, 200, 540, 0.25, 'triangle', 0.22);
        } else if (t === 'thud') {
            playTone(ctx, sfxGain, 120, 38, 0.22, 'sine', 0.42);
            playNoiseBurst(ctx, sfxGain, 0.09, 450, 'lowpass', 0.2, 0, 1.0);
        } else if (t === 'footstep') {
            playTone(ctx, sfxGain, 160, 75, 0.07, 'triangle', 0.24);
        } else if (t === 'hop') {
            playTone(ctx, sfxGain, 240, 560, 0.13, 'sine', 0.28);
        } else if (t === 'spin') {
            playTone(ctx, sfxGain, 450, 820, 0.24, 'sine', 0.2);
        } else if (t === 'bonk') {
            playTone(ctx, sfxGain, 320, 140, 0.12, 'triangle', 0.34);
        } else if (t === 'sproing') {
            playTone(ctx, sfxGain, 180, 740, 0.28, 'sine', 0.26);
        } else if (t === 'sad_slide') {
            playTone(ctx, sfxGain, 440, 220, 0.45, 'sawtooth', 0.16);
        } else if (t === 'bloop') {
            playTone(ctx, sfxGain, 350, 650, 0.12, 'sine', 0.25);
        } else if (t === 'idea') {
            playTone(ctx, sfxGain, 987.77, 987.77, 0.1, 'sine', 0.24, 0);
            playTone(ctx, sfxGain, 1318.51, 1318.51, 0.28, 'sine', 0.28, 0.09);
        } else if (t === 'buzz') {
            playTone(ctx, sfxGain, 145, 135, 0.25, 'sawtooth', 0.22);
        } else if (t === 'coin') {
            playTone(ctx, sfxGain, 987.77, 987.77, 0.08, 'square', 0.15, 0);
            playTone(ctx, sfxGain, 1318.51, 1318.51, 0.26, 'square', 0.15, 0.08);
        } else if (t === 'bubble') {
            playTone(ctx, sfxGain, 320, 720, 0.1, 'sine', 0.24);
        } else if (t === 'splash') {
            playNoiseBurst(ctx, sfxGain, 0.28, 1400, 'bandpass', 0.32, 0, 0.8);
        } else if (t === 'wind') {
            playNoiseBurst(ctx, sfxGain, 0.45, 550, 'bandpass', 0.2, 0, 1.4);
        } else if (t === 'chirp') {
            playTone(ctx, sfxGain, 2100, 2900, 0.08, 'sine', 0.2, 0);
            playTone(ctx, sfxGain, 2300, 3100, 0.09, 'sine', 0.2, 0.11);
        } else if (t === 'meow') {
            playTone(ctx, sfxGain, 680, 920, 0.14, 'triangle', 0.24, 0);
            playTone(ctx, sfxGain, 900, 520, 0.26, 'triangle', 0.22, 0.14);
        } else if (t === 'bark') {
            playTone(ctx, sfxGain, 240, 130, 0.09, 'sawtooth', 0.25, 0);
            playTone(ctx, sfxGain, 260, 140, 0.09, 'sawtooth', 0.25, 0.13);
        } else if (t === 'tick') {
            playTone(ctx, sfxGain, 2400, 2400, 0.03, 'sine', 0.2);
        } else if (t === 'zap') {
            playTone(ctx, sfxGain, 1400, 180, 0.16, 'sawtooth', 0.22);
        } else if (t === 'powerup') {
            [440, 554, 659, 880].forEach((fr, i) => {
                playTone(ctx, sfxGain, fr, fr * 1.05, 0.1, 'triangle', 0.24, i * 0.06);
            });
        } else if (t === 'beep') {
            playTone(ctx, sfxGain, 1046.5, 1046.5, 0.11, 'sine', 0.24);
        } else if (t === 'tada') {
            playTone(ctx, sfxGain, 523.25, 523.25, 0.12, 'triangle', 0.26, 0);
            playTone(ctx, sfxGain, 659.25, 659.25, 0.12, 'triangle', 0.26, 0.1);
            playTone(ctx, sfxGain, 783.99, 783.99, 0.35, 'triangle', 0.3, 0.2);
        }
    }

    const ACTION_TO_SFX = {
        pop_in: 'pop_up',
        clap: 'clap_hands',
        bunny_hop: 'bounce_soft',
        jump_x3: 'hop',
        spin_360: 'spin_whirl',
        celebrate: 'fanfare_win',
        sleep: 'tired_sigh',
        fall: 'thud_fall',
        roll: 'boing_spring',
        laugh: 'laugh_giggle',
        cry: 'cry_sad',
        whoosh: 'whoosh_fast',
        slide: 'slide_down',
        walk: 'step_footstep',
        run: 'whoosh_swish'
    };

    function mapActionToSfx(actName) {
        if (!actName) return null;
        return ACTION_TO_SFX[actName] || null;
    }

    // =========================================================================
    // UI MULTI-AUDIO + 50 SOUND EFFECTS
    // =========================================================================
    function renderMixerUI() {
        let panel = document.getElementById('multiAudioMixerPanel');
        if (!panel) {
            const audioInputEl = document.getElementById('audioFileInput');
            if (audioInputEl) audioInputEl.setAttribute('multiple', 'multiple');
            const anchor = audioInputEl?.closest('.section-card, .panel-box, .control-group, div') || document.body;

            panel = document.createElement('div');
            panel.id = 'multiAudioMixerPanel';
            panel.style.cssText = 'margin-top:10px;padding:10px;border:1px solid #334155;border-radius:8px;background:rgba(15,23,42,0.7);';
            panel.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                    <strong style="font-size:12px;color:#f8fafc;">🎚️ Multi-Audio Mixer (2+ Track: Volume & Kecepatan)</strong>
                    <label style="padding:4px 9px;font-size:11px;border-radius:6px;background:#2563eb;color:#fff;cursor:pointer;">
                        + Tambah Audio (Bisa Banyak)
                        <input type="file" id="multiAudioAddInputV2" accept="audio/*" multiple style="display:none;">
                    </label>
                </div>
                <div id="multiAudioTracksListV2" style="display:flex;flex-direction:column;gap:8px;"></div>
            `;

            if (anchor.parentElement) {
                anchor.parentElement.insertBefore(panel, anchor.nextSibling);
            } else {
                document.body.appendChild(panel);
            }

            document.getElementById('multiAudioAddInputV2')?.addEventListener('change', (e) => {
                addAudioFiles(e.target.files);
                e.target.value = '';
            });
            audioInputEl?.addEventListener('change', (e) => {
                if (e.target.files && e.target.files.length > 0) {
                    addAudioFiles(e.target.files);
                }
            });
            if (typeof bgmAudio !== 'undefined' && bgmAudio && !document.getElementById('btnLoopPrimaryBgm')) {
                const bgmLoopBtn = document.createElement('button');
                bgmLoopBtn.id = 'btnLoopPrimaryBgm';
                bgmLoopBtn.type = 'button';
                bgmLoopBtn.textContent = bgmAudio.loop ? '🔁 Loop Backsound Utama: ON' : '🔁 Loop Backsound Utama: OFF';
                bgmLoopBtn.style.cssText = 'margin-top:6px;padding:4px 8px;font-size:11px;cursor:pointer;';
                bgmLoopBtn.addEventListener('click', () => {
                    bgmAudio.loop = !bgmAudio.loop;
                    bgmLoopBtn.textContent = bgmAudio.loop ? '🔁 Loop Backsound Utama: ON' : '🔁 Loop Backsound Utama: OFF';
                    bgmLoopBtn.style.background = bgmAudio.loop ? '#10b981' : '';
                    bgmLoopBtn.style.color = bgmAudio.loop ? '#0f172a' : '';
                });
                panel.insertBefore(bgmLoopBtn, listEl);
            }
        }

        const listEl = document.getElementById('multiAudioTracksListV2');
        if (!listEl) return;
        listEl.innerHTML = '';

        if (MultiAudioState.tracks.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:11px;color:#94a3b8;';
            empty.textContent = 'Klik "+ Tambah Audio (Bisa Banyak)" untuk memuat 2 audio atau lebih, lalu atur volume & kecepatannya.';
            listEl.appendChild(empty);
        } else {
            MultiAudioState.tracks.forEach((tr, idx) => {
                const card = document.createElement('div');
                card.style.cssText = 'padding:8px;border:1px solid #475569;border-radius:6px;background:rgba(30,41,59,0.85);display:flex;flex-direction:column;gap:6px;';

                const top = document.createElement('div');
                top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;';

                const title = document.createElement('span');
                title.style.cssText = 'font-size:11px;font-weight:700;color:#e2e8f0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
                title.textContent = `Audio #${idx + 1}: ${tr.name}`;

                const btns = document.createElement('div');
                btns.style.cssText = 'display:flex;gap:4px;';

                const muteBtn = document.createElement('button');
                muteBtn.type = 'button';
                muteBtn.textContent = tr.muted ? '🔇 Mute' : '🔊 Aktif';
                muteBtn.style.cssText = 'padding:2px 6px;font-size:10px;cursor:pointer;';
                muteBtn.addEventListener('click', () => {
                    tr.muted = !tr.muted;
                    applyParamsToAllTracks();
                    renderMixerUI();
                });

                const loopBtn = document.createElement('button');
                loopBtn.type = 'button';
                loopBtn.textContent = tr.loop ? '🔁 Loop: ON' : '🔁 Loop';
                loopBtn.title = 'Ulangi otomatis audio backsound ini terus-menerus selama timeline berjalan';
                loopBtn.style.cssText = `padding:2px 6px;font-size:10px;cursor:pointer;${tr.loop ? 'background:#10b981;color:#0f172a;font-weight:700;' : ''}`;
                loopBtn.addEventListener('click', () => {
                    tr.loop = !tr.loop;
                    applyParamsToTrack(tr);
                    renderMixerUI();
                });

                const soloBtn = document.createElement('button');
                soloBtn.type = 'button';
                soloBtn.textContent = tr.solo ? '⭐ Solo' : 'Solo';
                soloBtn.style.cssText = `padding:2px 6px;font-size:10px;cursor:pointer;${tr.solo ? 'background:#eab308;color:#0f172a;font-weight:700;' : ''}`;
                soloBtn.addEventListener('click', () => {
                    tr.solo = !tr.solo;
                    applyParamsToAllTracks();
                    renderMixerUI();
                });

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.textContent = '✕';
                delBtn.style.cssText = 'padding:2px 6px;font-size:10px;cursor:pointer;';
                delBtn.addEventListener('click', () => removeTrack(tr.id));

                btns.append(loopBtn, muteBtn, soloBtn, delBtn);
                top.append(title, btns);

                const volRow = document.createElement('div');
                volRow.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:11px;color:#cbd5e1;';
                const volLbl = document.createElement('span');
                volLbl.style.width = '68px';
                volLbl.textContent = 'Volume:';
                const volSlider = document.createElement('input');
                volSlider.type = 'range';
                volSlider.min = '0';
                volSlider.max = '1';
                volSlider.step = '0.01';
                volSlider.value = String(tr.volume ?? 1.0);
                volSlider.style.flex = '1';
                const volVal = document.createElement('span');
                volVal.style.width = '42px';
                volVal.style.textAlign = 'right';
                volVal.textContent = `${Math.round((tr.volume ?? 1.0) * 100)}%`;
                volSlider.addEventListener('input', (e) => {
                    tr.volume = parseFloat(e.target.value) || 0;
                    volVal.textContent = `${Math.round(tr.volume * 100)}%`;
                    applyParamsToTrack(tr);
                });
                volRow.append(volLbl, volSlider, volVal);

                const rateRow = document.createElement('div');
                rateRow.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:11px;color:#cbd5e1;';
                const rateLbl = document.createElement('span');
                rateLbl.style.width = '68px';
                rateLbl.textContent = 'Kecepatan:';
                const rateSlider = document.createElement('input');
                rateSlider.type = 'range';
                rateSlider.min = '0.5';
                rateSlider.max = '2.0';
                rateSlider.step = '0.05';
                rateSlider.value = String(tr.rate ?? 1.0);
                rateSlider.style.flex = '1';
                const rateVal = document.createElement('span');
                rateVal.style.width = '42px';
                rateVal.style.textAlign = 'right';
                rateVal.textContent = `${Number(tr.rate ?? 1.0).toFixed(2)}x`;
                rateSlider.addEventListener('input', (e) => {
                    tr.rate = parseFloat(e.target.value) || 1.0;
                    rateVal.textContent = `${tr.rate.toFixed(2)}x`;
                    applyParamsToTrack(tr);
                    if (typeof syncEditorsFromData === 'function') syncEditorsFromData();
                });
                rateRow.append(rateLbl, rateSlider, rateVal);

                card.append(top, volRow, rateRow);
                listEl.appendChild(card);
            });
        }

        renderSfx50Panel(panel);
    }

    function renderSfx50Panel(parentMixerEl) {
        if (document.getElementById('sfx50StudioPanel')) return;

        const sfxPanel = document.createElement('div');
        sfxPanel.id = 'sfx50StudioPanel';
        sfxPanel.style.cssText = 'margin-top:10px;padding:10px;border:1px solid #475569;border-radius:8px;background:rgba(15,23,42,0.75);';

        const optionsHtml = SFX_50_CATALOG.map(s => `<option value="${s.id}">${s.name} (${s.cat})</option>`).join('');

        sfxPanel.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                <strong style="font-size:12px;color:#f8fafc;">🔊 50 Sound Effect (Pop, Tepuk, Bounce, Bingung, Cape, Nangis, dll.)</strong>
                <label style="font-size:11px;color:#cbd5e1;display:flex;align-items:center;gap:4px;cursor:pointer;">
                    <input type="checkbox" id="sfxAutoByActionChk" checked> Auto SFX sesuai Aksi/Event
                </label>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
                <select id="sfx50Select" style="flex:1;min-width:190px;padding:5px 7px;font-size:11px;">
                    ${optionsHtml}
                </select>
                <button type="button" id="btnPreviewSfx50" style="padding:5px 9px;font-size:11px;cursor:pointer;">▶ Tes Suara</button>
                <button type="button" id="btnTriggerSfxNow" style="padding:5px 9px;font-size:11px;cursor:pointer;">⚡ Bunyikan Sekarang</button>
            </div>
            <div style="display:flex;align-items:center;gap:6px;font-size:11px;color:#cbd5e1;">
                <span style="width:68px;">Vol SFX:</span>
                <input type="range" id="sfx50VolumeSlider" min="0" max="1.2" step="0.02" value="0.75" style="flex:1;">
                <span id="sfx50VolumeVal" style="width:42px;text-align:right;">75%</span>
            </div>
        `;

        if (parentMixerEl && parentMixerEl.parentElement) {
            parentMixerEl.parentElement.insertBefore(sfxPanel, parentMixerEl.nextSibling);
        } else {
            document.body.appendChild(sfxPanel);
        }

        const sel = document.getElementById('sfx50Select');
        sel?.addEventListener('change', (e) => {
            SfxState.selectedId = e.target.value;
            triggerSoundEffect(SfxState.selectedId);
        });

        document.getElementById('btnPreviewSfx50')?.addEventListener('click', () => {
            triggerSoundEffect(sel?.value || SfxState.selectedId);
        });

        document.getElementById('btnTriggerSfxNow')?.addEventListener('click', () => {
            triggerSoundEffect(sel?.value || SfxState.selectedId);
        });

        document.getElementById('sfxAutoByActionChk')?.addEventListener('change', (e) => {
            SfxState.autoByAction = Boolean(e.target.checked);
        });

        const volSlider = document.getElementById('sfx50VolumeSlider');
        const volVal = document.getElementById('sfx50VolumeVal');
        volSlider?.addEventListener('input', (e) => {
            SfxState.volume = parseFloat(e.target.value) || 0;
            if (volVal) volVal.textContent = `${Math.round(SfxState.volume * 100)}%`;
        });
    }

    // =========================================================================
    // PERBAIKAN PLAY / PAUSE / DURATION / RENDERLOOP
    // =========================================================================
    function patchTransportAndLoop() {
        if (typeof getDuration === 'function' && !getDuration._patchedV2) {
            const _origDur = getDuration;
            const wrappedDur = function() {
                const d1 = _origDur();
                const d2 = getMultiTracksDuration();
                const maxD = Math.max(d1, d2);
                return maxD > 0 ? maxD : (d1 > 0 ? d1 : 30);
            };
            wrappedDur._patchedV2 = true;
            window.getDuration = wrappedDur;
        }

        if (typeof isCurrentlyPlaying === 'function' && !isCurrentlyPlaying._patchedV2) {
            const wrappedIsPlaying = function() {
                if (MultiAudioState.playing) return true;
                if (typeof TransportState !== 'undefined' && TransportState.manualPlaying) return true;
                if (typeof bgmAudio !== 'undefined' && bgmAudio && !bgmAudio.paused && !bgmAudio.ended) return true;
                return false;
            };
            wrappedIsPlaying._patchedV2 = true;
            window.isCurrentlyPlaying = wrappedIsPlaying;
        }

        if (typeof playAudio === 'function' && !playAudio._patchedV2) {
            const wrappedPlay = function() {
                ensureAudioCtx();
                applyParamsToAllTracks();

                const maxD = getDuration();
                let curT = typeof getMasterTime === 'function' ? getMasterTime() : MultiAudioState.masterTime;
                if (curT >= maxD - 0.02) {
                    curT = 0;
                }
                MultiAudioState.masterTime = curT;
                MultiAudioState.playing = true;

                if (typeof TransportState !== 'undefined') {
                    TransportState.manualTime = curT;
                    TransportState.manualPlaying = true;
                }
                if (typeof lastRafPerf !== 'undefined') {
                    lastRafPerf = performance.now();
                }

                const readyTracks = getReadyTracks();
                if (readyTracks.length > 0) {
                    readyTracks.forEach(tr => {
                        const r = Math.max(0.25, Number(tr.rate ?? 1.0));
                        const rawPos = curT * r;
                        if (tr.loop && tr.audioEl.duration > 0.05) {
                            const loopedPos = rawPos % tr.audioEl.duration;
                            try { tr.audioEl.currentTime = loopedPos; } catch (e) {}
                            tr.audioEl.play().catch(() => {});
                        } else if (rawPos < tr.audioEl.duration - 0.02) {
                            try { tr.audioEl.currentTime = rawPos; } catch (e) {}
                            tr.audioEl.play().catch(() => {});
                        } else {
                            tr.audioEl.pause();
                        }
                    });
                } else if (typeof bgmAudio !== 'undefined' && bgmAudio && bgmAudio.src && isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
                    try { bgmAudio.currentTime = curT; } catch (e) {}
                    bgmAudio.play().catch(() => {});
                }

                if (typeof syncPlayButtonsUI === 'function') {
                    syncPlayButtonsUI(true);
                }
            };
            wrappedPlay._patchedV2 = true;
            window.playAudio = wrappedPlay;
        }

        if (typeof pauseAudio === 'function' && !pauseAudio._patchedV2) {
            const wrappedPause = function() {
                // Simpan posisi waktu saat ini agar Pause TIDAK pernah mengulang dari 0
                const curT = typeof getMasterTime === 'function' ? getMasterTime() : MultiAudioState.masterTime;
                MultiAudioState.masterTime = curT;
                MultiAudioState.playing = false;

                if (typeof TransportState !== 'undefined') {
                    TransportState.manualTime = curT;
                    TransportState.manualPlaying = false;
                }

                MultiAudioState.tracks.forEach(tr => {
                    try { tr.audioEl.pause(); } catch (e) {}
                });

                try {
                    if (typeof bgmAudio !== 'undefined' && bgmAudio && !bgmAudio.paused) {
                        bgmAudio.pause();
                    }
                } catch (e) {}

                if (typeof syncPlayButtonsUI === 'function') {
                    syncPlayButtonsUI(false);
                }
                if (typeof isRecordingVideo !== 'undefined' && isRecordingVideo && typeof stopVideoExport === 'function') {
                    stopVideoExport();
                }
            };
            wrappedPause._patchedV2 = true;
            window.pauseAudio = wrappedPause;
        }

        if (typeof setMasterTime === 'function' && !setMasterTime._patchedV2) {
            const _origSetT = setMasterTime;
            const wrappedSetT = function(val) {
                const maxD = getDuration();
                const clamped = Math.max(0, Math.min(maxD, Number(val) || 0));
                MultiAudioState.masterTime = clamped;
                if (typeof TransportState !== 'undefined') {
                    TransportState.manualTime = clamped;
                }
                _origSetT(clamped);

                MultiAudioState.tracks.forEach(tr => {
                    if (!tr.audioEl || !isFinite(tr.audioEl.duration) || tr.audioEl.duration <= 0) return;
                    const r = Math.max(0.25, Number(tr.rate ?? 1.0));
                    const rawPos = clamped * r;
                    if (tr.loop) {
                        const loopedPos = rawPos % tr.audioEl.duration;
                        if (Math.abs(tr.audioEl.currentTime - loopedPos) > 0.08) {
                            try { tr.audioEl.currentTime = loopedPos; } catch (e) {}
                        }
                        if (MultiAudioState.playing && tr.audioEl.paused) {
                            tr.audioEl.play().catch(() => {});
                        }
                    } else if (rawPos <= tr.audioEl.duration) {
                        if (Math.abs(tr.audioEl.currentTime - rawPos) > 0.08) {
                            try { tr.audioEl.currentTime = rawPos; } catch (e) {}
                        }
                    } else {
                        tr.audioEl.pause();
                    }
                });
            };
            wrappedSetT._patchedV2 = true;
            window.setMasterTime = wrappedSetT;
        }

        if (typeof getMasterTime === 'function' && !getMasterTime._patchedV2) {
            const _origGetT = getMasterTime;
            const wrappedGetT = function() {
                const baseT = _origGetT();
                if (getReadyTracks().length > 0 && MultiAudioState.playing) {
                    return computeEffectiveTime(baseT);
                }
                return MultiAudioState.playing ? MultiAudioState.masterTime : (MultiAudioState.masterTime || baseT);
            };
            wrappedGetT._patchedV2 = true;
            window.getMasterTime = wrappedGetT;
        }

        // Hook renderSceneAtTime untuk memicu SFX otomatis saat event mark / beat berganti saat sedang diputar
        if (typeof renderSceneAtTime === 'function' && !renderSceneAtTime._patchedSfxV2) {
            const _origRender = renderSceneAtTime;
            const wrappedRender = function(t, force) {
                _origRender(t, force);
                if (!SfxState.autoByAction || !isCurrentlyPlaying()) return;
                if (typeof stateAt === 'function') {
                    const st = stateAt(t);
                    if (st) {
                        const evKey = `${st.activeIndex}_${st.action}_${st.activeEvent?.t ?? ''}`;
                        if (evKey !== _lastTriggeredEventKey) {
                            _lastTriggeredEventKey = evKey;
                            const mapped = mapActionToSfx(st.action);
                            if (mapped) triggerSoundEffect(mapped);
                        }
                    }
                }
            };
            wrappedRender._patchedSfxV2 = true;
            window.renderSceneAtTime = wrappedRender;
        }

        // Pastikan stream audio dari _masterGain masuk saat rekam video
        if (typeof MediaRecorder !== 'undefined' && !MediaRecorder._patchedMultiAudioV2) {
            const _OrigMR = MediaRecorder;
            function WrappedMediaRecorder(stream, options) {
                let targetStream = stream;
                if (_exportDest && _exportDest.stream && getReadyTracks().length > 0) {
                    const hasAud = stream.getAudioTracks().length > 0;
                    const mixedAud = _exportDest.stream.getAudioTracks();
                    if (!hasAud && mixedAud.length > 0) {
                        targetStream = new MediaStream([...stream.getVideoTracks(), ...mixedAud]);
                    }
                }
                return new _OrigMR(targetStream, options);
            }
            WrappedMediaRecorder.prototype = _OrigMR.prototype;
            WrappedMediaRecorder.isTypeSupported = _OrigMR.isTypeSupported.bind(_OrigMR);
            WrappedMediaRecorder._patchedMultiAudioV2 = true;
            window.MediaRecorder = WrappedMediaRecorder;
        }
    }

    // Jalankan inisialisasi UI & patch segera serta saat DOM/load siap
    function boot() {
        renderMixerUI();
        patchTransportAndLoop();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
    window.addEventListener('load', boot);

    window.MultiAudioSfx = {
        addAudioFiles,
        removeTrack,
        triggerSoundEffect,
        get50Catalog: () => SFX_50_CATALOG,
        getTracks: () => MultiAudioState.tracks,
        getExportStream: () => {
            ensureAudioCtx();
            return _exportDest ? _exportDest.stream : null;
        }
    };
})();
