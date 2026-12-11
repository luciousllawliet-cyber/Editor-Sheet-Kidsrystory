/**
 * =========================================================================
 * MULTI-AUDIO TRACK MIXER ONLY (v2)
 * =========================================================================
 * Khusus mengelola 2+ file audio (volume & cepat/lambat per track) serta
 * sinkronisasi Play / Pause / Seek / Export Video tanpa mencampur UI SFX.
 */
(function initMultiAudioMixerOnly() {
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
        const anySolo = hasAnySolo();
        const audible = !tr.muted && (!anySolo || tr.solo);
        tr.audioEl.volume = audible ? Math.max(0, Math.min(1.0, Number(tr.volume ?? 1.0))) : 0;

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
            for (let i = 0; i < ready.length; i++) {
                const tr = ready[i];
                const trRate = Math.max(0.25, Number(tr.rate ?? 1.0));
                if (!tr.audioEl.paused && !tr.audioEl.ended) {
                    const mappedT = tr.audioEl.currentTime / trRate;
                    MultiAudioState.masterTime = mappedT;
                    return mappedT;
                }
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
                solo: false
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
                    <strong style="font-size:12px;color:#f8fafc;">🎚️ Multi-Audio Track Mixer (Volume & Cepat/Lambat)</strong>
                    <label style="padding:4px 9px;font-size:11px;border-radius:6px;background:#2563eb;color:#fff;cursor:pointer;">
                        + Tambah Audio (Bisa Banyak)
                        <input type="file" id="multiAudioAddInputOnly" accept="audio/*" multiple style="display:none;">
                    </label>
                </div>
                <div id="multiAudioTracksListOnly" style="display:flex;flex-direction:column;gap:8px;"></div>
            `;

            if (anchor.parentElement) {
                anchor.parentElement.insertBefore(panel, anchor.nextSibling);
            } else {
                document.body.appendChild(panel);
            }

            document.getElementById('multiAudioAddInputOnly')?.addEventListener('change', (e) => {
                addAudioFiles(e.target.files);
                e.target.value = '';
            });
            audioInputEl?.addEventListener('change', (e) => {
                if (e.target.files && e.target.files.length > 0) {
                    addAudioFiles(e.target.files);
                }
            });
        }

        const listEl = document.getElementById('multiAudioTracksListOnly');
        if (!listEl) return;
        listEl.innerHTML = '';

        if (MultiAudioState.tracks.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:11px;color:#94a3b8;';
            empty.textContent = 'Klik "+ Tambah Audio (Bisa Banyak)" untuk memasukkan 2 file audio atau lebih, lalu atur volume & kecepatannya.';
            listEl.appendChild(empty);
            return;
        }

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

            btns.append(muteBtn, soloBtn, delBtn);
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

    function patchTransport() {
        if (typeof getDuration === 'function' && !getDuration._patchedAudioOnly) {
            const _origDur = getDuration;
            const wrappedDur = function() {
                const d1 = _origDur();
                const d2 = getMultiTracksDuration();
                const maxD = Math.max(d1, d2);
                return maxD > 0 ? maxD : 30;
            };
            wrappedDur._patchedAudioOnly = true;
            window.getDuration = wrappedDur;
        }

        if (typeof isCurrentlyPlaying === 'function' && !isCurrentlyPlaying._patchedAudioOnly) {
            const wrappedIsPlaying = function() {
                if (MultiAudioState.playing) return true;
                if (typeof TransportState !== 'undefined' && TransportState.manualPlaying) return true;
                if (typeof bgmAudio !== 'undefined' && bgmAudio && !bgmAudio.paused && !bgmAudio.ended) return true;
                return false;
            };
            wrappedIsPlaying._patchedAudioOnly = true;
            window.isCurrentlyPlaying = wrappedIsPlaying;
        }

        if (typeof playAudio === 'function' && !playAudio._patchedAudioOnly) {
            const wrappedPlay = function() {
                ensureAudioCtx();
                applyParamsToAllTracks();

                const maxD = getDuration();
                let curT = typeof getMasterTime === 'function' ? getMasterTime() : MultiAudioState.masterTime;
                if (curT >= maxD - 0.02) curT = 0;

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
                        const targetPos = curT * r;
                        if (targetPos < tr.audioEl.duration - 0.02) {
                            try { tr.audioEl.currentTime = targetPos; } catch (e) {}
                            tr.audioEl.play().catch(() => {});
                        } else {
                            tr.audioEl.pause();
                        }
                    });
                } else if (typeof bgmAudio !== 'undefined' && bgmAudio && bgmAudio.src && isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
                    try { bgmAudio.currentTime = curT; } catch (e) {}
                    bgmAudio.play().catch(() => {});
                }

                if (typeof syncPlayButtonsUI === 'function') syncPlayButtonsUI(true);
            };
            wrappedPlay._patchedAudioOnly = true;
            window.playAudio = wrappedPlay;
        }

        if (typeof pauseAudio === 'function' && !pauseAudio._patchedAudioOnly) {
            const wrappedPause = function() {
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
                    if (typeof bgmAudio !== 'undefined' && bgmAudio && !bgmAudio.paused) bgmAudio.pause();
                } catch (e) {}

                if (typeof syncPlayButtonsUI === 'function') syncPlayButtonsUI(false);
                if (typeof isRecordingVideo !== 'undefined' && isRecordingVideo && typeof stopVideoExport === 'function') {
                    stopVideoExport();
                }
            };
            wrappedPause._patchedAudioOnly = true;
            window.pauseAudio = wrappedPause;
        }

        if (typeof setMasterTime === 'function' && !setMasterTime._patchedAudioOnly) {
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
                    const targetPos = clamped * r;
                    if (targetPos <= tr.audioEl.duration) {
                        if (Math.abs(tr.audioEl.currentTime - targetPos) > 0.08) {
                            try { tr.audioEl.currentTime = targetPos; } catch (e) {}
                        }
                    } else {
                        tr.audioEl.pause();
                    }
                });
            };
            wrappedSetT._patchedAudioOnly = true;
            window.setMasterTime = wrappedSetT;
        }

        if (typeof getMasterTime === 'function' && !getMasterTime._patchedAudioOnly) {
            const _origGetT = getMasterTime;
            const wrappedGetT = function() {
                const baseT = _origGetT();
                if (getReadyTracks().length > 0 && MultiAudioState.playing) {
                    return computeEffectiveTime(baseT);
                }
                return MultiAudioState.playing ? MultiAudioState.masterTime : (MultiAudioState.masterTime || baseT);
            };
            wrappedGetT._patchedAudioOnly = true;
            window.getMasterTime = wrappedGetT;
        }

        if (typeof MediaRecorder !== 'undefined' && !MediaRecorder._patchedAudioOnly) {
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
            WrappedMediaRecorder._patchedAudioOnly = true;
            window.MediaRecorder = WrappedMediaRecorder;
        }
    }

    function boot() {
        renderMixerUI();
        patchTransport();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
    window.addEventListener('load', boot);

    window.MultiAudioBridge = {
        ensureAudioCtx,
        getMasterGain: () => _masterGain,
        addAudioFiles,
        removeTrack,
        getTracks: () => MultiAudioState.tracks
    };
})();
Menganalisis
