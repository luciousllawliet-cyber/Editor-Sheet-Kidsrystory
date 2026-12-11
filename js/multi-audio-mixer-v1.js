/**
 * =========================================================================
 * MULTI-AUDIO TRACK MIXER (2+ AUDIO FILES, PER-TRACK VOLUME & SPEED/RATE)
 * =========================================================================
 * Mendukung input banyak file audio sekaligus (mis. BGM + Voiceover + SFX),
 * mengatur volume tiap track (0% - 200%), dan mengatur kecepatan/tempo tiap
 * track (0.5x - 2.0x) baik saat preview maupun saat rekam video MP4/WebM.
 */
(function initMultiAudioMixer() {
    const MultiAudioState = {
        tracks: [], // { id, name, audioEl, url, volume, rate, muted, solo }
        isPlaying: false
    };

    let _seq = 1;
    let _mixerAudioCtx = null;
    let _mixerExportDest = null;
    const _connectedElements = new WeakSet();

    function ensureAudioContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!_mixerAudioCtx) {
            _mixerAudioCtx = new AudioCtx();
            _mixerExportDest = _mixerAudioCtx.createMediaStreamDestination();
        }
        if (_mixerAudioCtx.state === 'suspended') {
            _mixerAudioCtx.resume().catch(() => {});
        }
        return _mixerAudioCtx;
    }

    function connectElementToMixer(audioEl) {
        if (!audioEl || _connectedElements.has(audioEl)) return;
        const ctx = ensureAudioContext();
        if (!ctx) return;
        try {
            const src = ctx.createMediaElementSource(audioEl);
            src.connect(ctx.destination);
            if (_mixerExportDest) {
                src.connect(_mixerExportDest);
            }
            _connectedElements.add(audioEl);
        } catch (err) {
            // Aman diabaikan jika elemen sudah terhubung ke AudioContext lain
        }
    }

    function hasAnySolo() {
        return MultiAudioState.tracks.some(tr => Boolean(tr.solo));
    }

    function applyTrackAudioParams(tr) {
        if (!tr || !tr.audioEl) return;
        const anySolo = hasAnySolo();
        const audible = !tr.muted && (!anySolo || tr.solo);
        const effVol = audible ? Math.max(0, Math.min(2.0, Number(tr.volume ?? 1.0))) : 0;
        // HTMLAudioElement.volume menerima 0.0 - 1.0
        tr.audioEl.volume = Math.min(1.0, effVol);

        const globalRate = (typeof manualPlaybackRate === 'number' && isFinite(manualPlaybackRate) && manualPlaybackRate > 0)
            ? manualPlaybackRate
            : 1.0;
        const trackRate = Math.max(0.25, Math.min(3.0, Number(tr.rate ?? 1.0)));
        const finalRate = Math.max(0.25, Math.min(4.0, trackRate * globalRate));
        try {
            tr.audioEl.playbackRate = finalRate;
        } catch (e) {}
    }

    function applyAllTracksParams() {
        MultiAudioState.tracks.forEach(applyTrackAudioParams);
    }

    function getActiveTracks() {
        return MultiAudioState.tracks.filter(tr => tr.audioEl && isFinite(tr.audioEl.duration) && tr.audioEl.duration > 0);
    }

    function getMaxTrackDuration() {
        const active = getActiveTracks();
        if (active.length === 0) return 0;
        let maxD = 0;
        active.forEach(tr => {
            const rate = Math.max(0.25, Number(tr.rate ?? 1.0));
            const effDur = tr.audioEl.duration / rate;
            if (effDur > maxD) maxD = effDur;
        });
        return maxD;
    }

    function syncTransportAudioFlag() {
        const activeCount = getActiveTracks().length;
        const primaryLoaded = (typeof TransportState !== 'undefined' && Boolean(TransportState.hasLoadedAudio));
        if (typeof TransportState !== 'undefined') {
            if (activeCount > 0) {
                TransportState.hasLoadedAudio = true;
            } else if (!primaryLoaded) {
                TransportState.hasLoadedAudio = false;
            }
        }
    }

    function addAudioFiles(fileList) {
        if (!fileList || fileList.length === 0) return;
        ensureAudioContext();

        Array.from(fileList).forEach((file) => {
            const url = URL.createObjectURL(file);
            const audioEl = new Audio();
            audioEl.src = url;
            audioEl.preload = 'metadata';
            audioEl.crossOrigin = 'anonymous';

            const defaultVol = MultiAudioState.tracks.length === 0 ? 1.0 : 0.7;
            const track = {
                id: `aud_${Date.now()}_${_seq++}`,
                name: file.name,
                audioEl,
                url,
                volume: defaultVol,
                rate: 1.0,
                muted: false,
                solo: false
            };

            audioEl.addEventListener('loadedmetadata', () => {
                connectElementToMixer(audioEl);
                applyTrackAudioParams(track);
                syncTransportAudioFlag();
                if (typeof beats !== 'undefined' && typeof generateBeatsFromBpm === 'function' && typeof TransportState !== 'undefined') {
                    const dur = getMaxTrackDuration();
                    if (dur > 0 && (!beats || beats.length === 0)) {
                        beats = generateBeatsFromBpm(TransportState.bpm, dur);
                    }
                }
                if (typeof syncEditorsFromData === 'function') syncEditorsFromData();
                if (typeof renderSceneAtTime === 'function') {
                    renderSceneAtTime(typeof getMasterTime === 'function' ? getMasterTime() : 0, true);
                }
                renderMixerListUI();
            });

            MultiAudioState.tracks.push(track);
            applyTrackAudioParams(track);
        });

        syncTransportAudioFlag();
        renderMixerListUI();
    }

    function removeTrack(trackId) {
        const idx = MultiAudioState.tracks.findIndex(t => t.id === trackId);
        if (idx === -1) return;
        const [removed] = MultiAudioState.tracks.splice(idx, 1);
        try {
            removed.audioEl.pause();
            if (removed.url) URL.revokeObjectURL(removed.url);
        } catch (e) {}
        syncTransportAudioFlag();
        renderMixerListUI();
    }

    function ensureMixerPanelUI() {
        if (document.getElementById('multiAudioMixerPanel')) return;

        const audioInputEl = document.getElementById('audioFileInput');
        if (audioInputEl) {
            audioInputEl.setAttribute('multiple', 'multiple');
        }

        const anchor = audioInputEl?.closest('.section-card, .panel-box, .control-group, div') || document.body;

        const panel = document.createElement('div');
        panel.id = 'multiAudioMixerPanel';
        panel.style.cssText = 'margin-top:10px;padding:10px;border:1px solid #334155;border-radius:8px;background:rgba(15,23,42,0.65);';

        panel.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <strong style="font-size:12px;color:#f8fafc;">🎚️ Multi-Audio Mixer (2+ Track: Volume & Kecepatan)</strong>
                <label style="padding:4px 9px;font-size:11px;border-radius:6px;background:#2563eb;color:#fff;cursor:pointer;">
                    + Tambah Audio (Bisa Banyak)
                    <input type="file" id="multiAudioAddInput" accept="audio/*" multiple style="display:none;">
                </label>
            </div>
            <div id="multiAudioTracksList" style="display:flex;flex-direction:column;gap:8px;"></div>
            <div style="margin-top:6px;font-size:11px;color:#94a3b8;">
                💡 Atur volume tiap track (0%–200%) & kecepatan/tempo tiap track (0.5x–2.0x).
            </div>
        `;

        if (anchor.parentElement) {
            anchor.parentElement.insertBefore(panel, anchor.nextSibling);
        } else {
            document.body.appendChild(panel);
        }

        const addMultiInput = document.getElementById('multiAudioAddInput');
        if (addMultiInput) {
            addMultiInput.addEventListener('change', (e) => {
                addAudioFiles(e.target.files);
                e.target.value = '';
            });
        }

        if (audioInputEl) {
            audioInputEl.addEventListener('change', (e) => {
                if (e.target.files && e.target.files.length > 0) {
                    addAudioFiles(e.target.files);
                }
            });
        }
    }

    function renderMixerListUI() {
        ensureMixerPanelUI();
        const listEl = document.getElementById('multiAudioTracksList');
        if (!listEl) return;

        listEl.innerHTML = '';
        if (MultiAudioState.tracks.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:11px;color:#94a3b8;';
            empty.textContent = 'Belum ada track multi-audio tambahan. Klik "+ Tambah Audio (Bisa Banyak)" untuk memasukkan 2 audio atau lebih (mis. Musik Latar + Suara/SFX).';
            listEl.appendChild(empty);
            return;
        }

        MultiAudioState.tracks.forEach((tr, idx) => {
            const card = document.createElement('div');
            card.style.cssText = 'padding:8px;border:1px solid #475569;border-radius:6px;background:rgba(30,41,59,0.8);display:flex;flex-direction:column;gap:6px;';

            const top = document.createElement('div');
            top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;';

            const title = document.createElement('span');
            title.style.cssText = 'font-size:11px;font-weight:700;color:#e2e8f0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
            title.textContent = `Track #${idx + 1}: ${tr.name}`;

            const actions = document.createElement('div');
            actions.style.cssText = 'display:flex;gap:4px;align-items:center;';

            const muteBtn = document.createElement('button');
            muteBtn.type = 'button';
            muteBtn.textContent = tr.muted ? '🔇 Mute' : '🔊 Aktif';
            muteBtn.style.cssText = 'padding:2px 6px;font-size:10px;cursor:pointer;';
            muteBtn.addEventListener('click', () => {
                tr.muted = !tr.muted;
                applyAllTracksParams();
                renderMixerListUI();
            });

            const soloBtn = document.createElement('button');
            soloBtn.type = 'button';
            soloBtn.textContent = tr.solo ? '⭐ Solo' : 'Solo';
            soloBtn.style.cssText = `padding:2px 6px;font-size:10px;cursor:pointer;${tr.solo ? 'background:#eab308;color:#0f172a;font-weight:700;' : ''}`;
            soloBtn.addEventListener('click', () => {
                tr.solo = !tr.solo;
                applyAllTracksParams();
                renderMixerListUI();
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.textContent = '✕';
            delBtn.title = 'Hapus track ini';
            delBtn.style.cssText = 'padding:2px 6px;font-size:10px;cursor:pointer;';
            delBtn.addEventListener('click', () => removeTrack(tr.id));

            actions.append(muteBtn, soloBtn, delBtn);
            top.append(title, actions);

            // Kontrol Volume (0% - 200%)
            const volRow = document.createElement('div');
            volRow.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:11px;color:#cbd5e1;';
            const volLbl = document.createElement('span');
            volLbl.style.width = '68px';
            volLbl.textContent = 'Volume:';
            const volSlider = document.createElement('input');
            volSlider.type = 'range';
            volSlider.min = '0';
            volSlider.max = '2.0';
            volSlider.step = '0.01';
            volSlider.value = String(tr.volume ?? 1.0);
            volSlider.style.flex = '1';
            const volVal = document.createElement('span');
            volVal.style.width = '44px';
            volVal.style.textAlign = 'right';
            volVal.textContent = `${Math.round((tr.volume ?? 1.0) * 100)}%`;
            volSlider.addEventListener('input', (e) => {
                tr.volume = parseFloat(e.target.value) || 0;
                volVal.textContent = `${Math.round(tr.volume * 100)}%`;
                applyTrackAudioParams(tr);
            });
            volRow.append(volLbl, volSlider, volVal);

            // Kontrol Kecepatan / Tempo Track (0.5x - 2.0x)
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
            rateVal.style.width = '44px';
            rateVal.style.textAlign = 'right';
            rateVal.textContent = `${Number(tr.rate ?? 1.0).toFixed(2)}x`;
            rateSlider.addEventListener('input', (e) => {
                tr.rate = parseFloat(e.target.value) || 1.0;
                rateVal.textContent = `${tr.rate.toFixed(2)}x`;
                applyTrackAudioParams(tr);
                if (typeof syncEditorsFromData === 'function') syncEditorsFromData();
            });
            rateRow.append(rateLbl, rateSlider, rateVal);

            card.append(top, volRow, rateRow);
            listEl.appendChild(card);
        });
    }

    // Hook transport & durasi agar semua track audio tersinkronisasi dengan timeline & rekaman
    window.addEventListener('load', () => {
        ensureMixerPanelUI();
        renderMixerListUI();

        if (typeof bgmAudio !== 'undefined' && bgmAudio) {
            bgmAudio.addEventListener('loadedmetadata', () => {
                connectElementToMixer(bgmAudio);
            });
        }

        if (typeof getDuration === 'function') {
            const _origGetDuration = getDuration;
            window.getDuration = function() {
                const baseD = _origGetDuration();
                const multiD = getMaxTrackDuration();
                return Math.max(baseD, multiD);
            };
        }

        if (typeof playAudio === 'function') {
            const _origPlayAudio = playAudio;
            window.playAudio = function() {
                ensureAudioContext();
                applyAllTracksParams();
                const active = getActiveTracks();
                if (active.length > 0) {
                    const curT = typeof getMasterTime === 'function' ? getMasterTime() : 0;
                    const maxD = getDuration();
                    const startT = curT >= maxD - 0.02 ? 0 : curT;
                    if (typeof setMasterTime === 'function') setMasterTime(startT);
                    active.forEach(tr => {
                        const rate = Math.max(0.25, Number(tr.rate ?? 1.0));
                        const targetMediaT = startT * rate;
                        if (targetMediaT < tr.audioEl.duration) {
                            tr.audioEl.currentTime = targetMediaT;
                            tr.audioEl.play().catch(() => {});
                        } else {
                            tr.audioEl.pause();
                        }
                    });
                    if (typeof TransportState !== 'undefined') {
                        TransportState.manualPlaying = true;
                        if (typeof lastRafPerf !== 'undefined') lastRafPerf = performance.now();
                    }
                    if (typeof syncPlayButtonsUI === 'function') syncPlayButtonsUI(true);
                } else {
                    _origPlayAudio();
                }
            };
        }

        if (typeof pauseAudio === 'function') {
            const _origPauseAudio = pauseAudio;
            window.pauseAudio = function() {
                MultiAudioState.tracks.forEach(tr => {
                    try { tr.audioEl.pause(); } catch (e) {}
                });
                _origPauseAudio();
            };
        }

        if (typeof setMasterTime === 'function') {
            const _origSetMasterTime = setMasterTime;
            window.setMasterTime = function(newT) {
                _origSetMasterTime(newT);
                const clampedT = typeof getMasterTime === 'function' ? getMasterTime() : Math.max(0, Number(newT) || 0);
                MultiAudioState.tracks.forEach(tr => {
                    if (!tr.audioEl || !isFinite(tr.audioEl.duration) || tr.audioEl.duration <= 0) return;
                    const rate = Math.max(0.25, Number(tr.rate ?? 1.0));
                    const targetMediaT = clampedT * rate;
                    if (targetMediaT <= tr.audioEl.duration) {
                        if (Math.abs(tr.audioEl.currentTime - targetMediaT) > 0.08) {
                            tr.audioEl.currentTime = targetMediaT;
                        }
                    } else {
                        tr.audioEl.pause();
                    }
                });
            };
        }

        // Pastikan stream audio multi-track ikut masuk saat rekam video MP4/WebM
        if (typeof MediaRecorder !== 'undefined' && !MediaRecorder._multiAudioWrapped) {
            const _OrigMR = MediaRecorder;
            function WrappedMediaRecorder(stream, options) {
                let finalStream = stream;
                if (_mixerExportDest && _mixerExportDest.stream && getActiveTracks().length > 0) {
                    const existingAudio = stream.getAudioTracks();
                    const mixedAudio = _mixerExportDest.stream.getAudioTracks();
                    if (existingAudio.length === 0 && mixedAudio.length > 0) {
                        finalStream = new MediaStream([...stream.getVideoTracks(), ...mixedAudio]);
                    }
                }
                return new _OrigMR(finalStream, options);
            }
            WrappedMediaRecorder.prototype = _OrigMR.prototype;
            WrappedMediaRecorder.isTypeSupported = _OrigMR.isTypeSupported.bind(_OrigMR);
            WrappedMediaRecorder._multiAudioWrapped = true;
            window.MediaRecorder = WrappedMediaRecorder;
        }

        // Perbarui playbackRate semua track saat tombol kecepatan global diklik
        document.querySelectorAll('.speed-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                setTimeout(applyAllTracksParams, 0);
            });
        });
    });

    window.MultiAudioMixer = {
        addAudioFiles,
        removeTrack,
        getTracks: () => MultiAudioState.tracks
    };
})();
