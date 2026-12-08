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
        const charScaleValue  = document.getElementById('charScaleValue');
        
        const CharScaleState = {
            scale: 1.0
        };
        
        const STORAGE_KEY_CHAR_SCALE = 'counting_numbers_char_scale_v1';
        
        function applyCharScaleUI(val, opts = {}) {
            const v = MathUtil.clamp(parseFloat(val) || 1, 0.4, 10);
            CharScaleState.scale = v;
            if (charScaleSlider) charScaleSlider.value = v.toFixed(2);
            if (charScaleValue)  charScaleValue.textContent = v.toFixed(2) + 'x';
            if (opts.persist !== false) {
                try { localStorage.setItem(STORAGE_KEY_CHAR_SCALE, String(v)); } catch (e) {}
            }
        }
        
        // Muat nilai tersimpan saat halaman dibuka
        (function restoreCharScale() {
            let saved = 1.0;
            try {
                const raw = localStorage.getItem(STORAGE_KEY_CHAR_SCALE);
                if (raw !== null) saved = parseFloat(raw);
            } catch (e) {}
            applyCharScaleUI(saved, { persist: false });
        })();

        // === State jarak antar karakter (spacing) ===
        const CharSpacingState = {
            spacing: 0.0
        };
        
        const charSpacingSlider = document.getElementById('charSpacingSlider');
        const charSpacingValue  = document.getElementById('charSpacingValue');
        
        const STORAGE_KEY_CHAR_SPACING = 'counting_numbers_char_spacing_v1';
        
        function applyCharSpacingUI(val, opts = {}) {
            const v = MathUtil.clamp(parseFloat(val) || 0, -10, 5); 
            CharSpacingState.spacing = v;
            if (charSpacingSlider) charSpacingSlider.value = v.toFixed(2);
            if (charSpacingValue)  charSpacingValue.textContent = v.toFixed(2) + 'x';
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
                // Render ulang agar perubahan langsung terlihat saat pause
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

        // Mark Event dengan Multi-Angka & Huruf A-Z, Ekspresi, Paduan Aksi, Environment & Shot Angle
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

        // Unduh 1 Frame PNG Super HD 1920x1080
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

        // Rekam & Unduh Video MP4/WebM Super HD 1920x1080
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
