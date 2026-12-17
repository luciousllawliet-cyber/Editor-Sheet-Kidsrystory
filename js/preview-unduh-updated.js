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

// === Debounce helper agar localStorage tidak membuat patah-patah saat geser slider ===
let _persistScaleTimer = null;
let _persistSpacingTimer = null;
let _syncStorageTimer = null;

function schedulePersist(key, value, timerRefName) {
    if (timerRefName === 'scale') {
        clearTimeout(_persistScaleTimer);
        _persistScaleTimer = setTimeout(() => {
            try { localStorage.setItem(key, String(value)); } catch (e) {}
        }, 250);
    } else {
        clearTimeout(_persistSpacingTimer);
        _persistSpacingTimer = setTimeout(() => {
            try { localStorage.setItem(key, String(value)); } catch (e) {}
        }, 250);
    }
}

// === State & referensi slider ukuran karakter per Event Mark (0.4x – 10x) ===
const charScaleSlider = document.getElementById('charScaleSlider');
const charScaleValue  = document.getElementById('charScaleValue');

const CharScaleState = {
    scale: 1.0
};

const STORAGE_KEY_CHAR_SCALE = 'counting_numbers_char_scale_v1';

function applyCharScaleUI(val, opts = {}) {
    const v = MathUtil.clamp(parseFloat(val) || 1, 0.4, 10);
    if (Math.abs(CharScaleState.scale - v) < 0.001 && !opts.force) return;
    CharScaleState.scale = v;
    if (charScaleSlider) charScaleSlider.value = v.toFixed(2);
    if (charScaleValue)  charScaleValue.textContent = v.toFixed(2) + 'x';
    if (opts.persist !== false) {
        schedulePersist(STORAGE_KEY_CHAR_SCALE, v, 'scale');
    }
}

(function restoreCharScale() {
    let saved = 1.0;
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CHAR_SCALE);
        if (raw !== null) saved = parseFloat(raw);
    } catch (e) {}
    applyCharScaleUI(saved, { persist: false, force: true });
})();

// === State jarak antar karakter (spacing) per Event Mark ===
const CharSpacingState = {
    spacing: 0.0
};

const charSpacingSlider = document.getElementById('charSpacingSlider');
const charSpacingValue  = document.getElementById('charSpacingValue');

const STORAGE_KEY_CHAR_SPACING = 'counting_numbers_char_spacing_v1';

function applyCharSpacingUI(val, opts = {}) {
    const parsed = parseFloat(val);
    const v = MathUtil.clamp(isFinite(parsed) ? parsed : 0, -10, 5);
    if (Math.abs(CharSpacingState.spacing - v) < 0.001 && !opts.force) return;
    CharSpacingState.spacing = v;
    if (charSpacingSlider) charSpacingSlider.value = v.toFixed(2);
    if (charSpacingValue)  charSpacingValue.textContent = v.toFixed(2) + 'x';
    if (opts.persist !== false) {
        schedulePersist(STORAGE_KEY_CHAR_SPACING, v, 'spacing');
    }
}

(function restoreCharSpacing() {
    let saved = 0.0;
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CHAR_SPACING);
        if (raw !== null) saved = parseFloat(raw);
    } catch (e) {}
    applyCharSpacingUI(saved, { persist: false, force: true });
})();

// RequestAnimationFrame throttle untuk input slider agar 60fps mulus tanpa antrian render menumpuk
let _sliderRafPending = false;
function requestSmoothPreviewRender() {
    if (typeof markSceneDirty === 'function') markSceneDirty();
    if (_sliderRafPending) return;
    _sliderRafPending = true;
    requestAnimationFrame(() => {
        _sliderRafPending = false;
        if (typeof renderSceneAtTime === 'function') {
            renderSceneAtTime(getMasterTime(), true);
        }
    });
}

if (charSpacingSlider) {
    charSpacingSlider.addEventListener('input', (e) => {
        applyCharSpacingUI(e.target.value);
        if (editingEventIndex !== null && eventMap[editingEventIndex]) {
            eventMap[editingEventIndex].charSpacing = CharSpacingState.spacing;
        }
        requestSmoothPreviewRender();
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
    const frag = document.createDocumentFragment();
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
        const motionList = Array.isArray(COLLAGE_MOTIONS) ? COLLAGE_MOTIONS.slice() : [];
        const existingIds = new Set(motionList.map(x => x.id));
        [
            { id: 'walk_casual', label: '🚶 Berjalan Santai' },
            { id: 'stroll',      label: '🌿 Jalan Santai Pelan' },
            { id: 'bounce_hop',  label: '🐰 Lompat / Bounce' },
            { id: 'sway_breeze', label: '🍃 Goyah Angin' }
        ].forEach(extra => {
            if (!existingIds.has(extra.id)) motionList.push(extra);
        });
        motionList.forEach((m) => {
            const opt = document.createElement('option');
            opt.value = m.id;
            opt.textContent = m.label;
            if (m.id === 'auto') opt.selected = true;
            motionSel.appendChild(opt);
        });

        const speedSel = document.createElement('select');
        speedSel.className = 'collage-speed-sel collage-item-speed';
        speedSel.title = 'Kecepatan / lamanya gerakan collage';
        [
            { val: '0.1',  label: '0.1x (Sangat Pelan)' },
            { val: '0.2',  label: '0.2x (Pelan / Default)' },
            { val: '0.35', label: '0.35x (Santai)' },
            { val: '0.5',  label: '0.5x (Sedang)' },
            { val: '1.0',  label: '1.0x (Cepat)' }
        ].forEach((sp) => {
            const opt = document.createElement('option');
            opt.value = sp.val;
            opt.textContent = sp.label;
            if (sp.val === '0.2') opt.selected = true;
            speedSel.appendChild(opt);
        });

        row.append(nameLabel, scaleWrap, motionSel, speedSel);
        frag.appendChild(row);
    });
    collageItemsPanel.innerHTML = '';
    collageItemsPanel.appendChild(frag);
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
    const existingMap = new Map();
    if (typeof editingEventIndex !== 'undefined' && editingEventIndex !== null && eventMap[editingEventIndex] && Array.isArray(eventMap[editingEventIndex].collageItems)) {
        eventMap[editingEventIndex].collageItems.forEach(it => {
            if (it && it.id) existingMap.set(String(it.id), it);
        });
    }
    const items = [];
    document.querySelectorAll('.collage-item-row').forEach((row) => {
        const chk = row.querySelector('.collage-item-chk');
        if (chk && chk.checked) {
            const id = row.dataset.itemId;
            const scale = parseFloat(row.querySelector('.collage-item-scale').value) || 1.0;
            const motion = row.querySelector('.collage-item-motion').value || 'auto';
            const speed = parseFloat(row.querySelector('.collage-item-speed')?.value) || 0.2;
            const prev = existingMap.get(String(id));
            const entry = { id, scale: Number(scale.toFixed(2)), motion, speed: Number(speed.toFixed(2)) };
            if (prev && typeof prev.x === 'number' && isFinite(prev.x)) entry.x = prev.x;
            if (prev && typeof prev.y === 'number' && isFinite(prev.y)) entry.y = prev.y;
            items.push(entry);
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
        const speedSel = row.querySelector('.collage-item-speed');

        if (found) {
            chk.checked = true;
            const sc = Number(found.scale) || (def ? def.defaultScale : 1.0);
            slider.value = String(sc);
            valSpan.textContent = `${sc.toFixed(2)}x`;
            motionSel.value = found.motion || 'auto';
            if (speedSel) {
                const targetSp = String(Number(found.speed ?? 0.2));
                const matchedOpt = Array.from(speedSel.options).find(o => String(Number(o.value)) === targetSp);
                speedSel.value = matchedOpt ? matchedOpt.value : String(found.speed ?? 0.2);
            }
        } else {
            chk.checked = false;
            const sc = def ? def.defaultScale : 1.0;
            slider.value = String(sc);
            valSpan.textContent = `${sc.toFixed(2)}x`;
            motionSel.value = 'auto';
            if (speedSel) speedSel.value = '0.2';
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
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.toggle('active-playing-mark', i === activeIdx);
    }

    const bars = beatTicksLayer ? beatTicksLayer.querySelectorAll('.event-span-bar') : [];
    for (let i = 0; i < bars.length; i++) {
        bars[i].classList.toggle('active-mark', i === activeIdx);
    }

    if (editingEventIndex === null && activeIdx >= 0 && eventMap[activeIdx]) {
        const activeEv = eventMap[activeIdx];
        const evScale = (activeEv.charScale !== undefined && isFinite(Number(activeEv.charScale)))
            ? Number(activeEv.charScale)
            : 1.0;
        const evSpacing = (activeEv.charSpacing !== undefined && isFinite(Number(activeEv.charSpacing)))
            ? Number(activeEv.charSpacing)
            : 0.0;
        applyCharScaleUI(evScale, { persist: false });
        applyCharSpacingUI(evSpacing, { persist: false });
    }
}

// Update HUD dengan diff-checking (hanya menulis ke DOM jika nilai berubah)
function updateHUDReadout(state) {
    const maxDur = getDuration();
    const fps = TransportState.fps || 60;
    const frameNum = Math.floor(state.t * fps);
    const totalFrames = Math.floor(maxDur * fps);
    const beatIdx = state.beatInfo.beatIndex;
    const barNum = Math.floor(beatIdx / 4) + 1;

    if (typeof _hudCache !== 'undefined') {
        if (_hudCache.maxDur !== maxDur) {
            _hudCache.maxDur = maxDur;
            timelineSlider.max = maxDur.toFixed(4);
        }
        // Jangan timpa posisi slider saat user sedang menariknya secara manual
        if (!timelineSlider.matches(':active')) {
            timelineSlider.value = state.t;
        }

        const clockStr = `${formatMinSec(state.t)} / ${formatMinSec(maxDur)}`;
        if (_hudCache.clock !== clockStr) {
            _hudCache.clock = clockStr;
            clockReadout.textContent = clockStr;
        }

        const timeStr = `${state.t.toFixed(2)}s`;
        if (_hudCache.time !== timeStr) {
            _hudCache.time = timeStr;
            telTime.textContent = timeStr;
        }

        if (_hudCache.frame !== frameNum) {
            _hudCache.frame = frameNum;
            telFrame.textContent = frameNum;
        }

        if (_hudCache.totalFrames !== totalFrames) {
            _hudCache.totalFrames = totalFrames;
            telTotalFrames.textContent = totalFrames;
        }

        if (_hudCache.beat !== beatIdx) {
            _hudCache.beat = beatIdx;
            telBeat.textContent = beatIdx;
        }

        if (_hudCache.bar !== barNum) {
            _hudCache.bar = barNum;
            telBar.textContent = barNum;
        }

        if (_hudCache.scene !== state.sceneName) {
            _hudCache.scene = state.sceneName;
            telScene.textContent = state.sceneName;
        }

        if (_hudCache.cam !== state.camType) {
            _hudCache.cam = state.camType;
            telCam.textContent = state.camType;
        }

        const remStr = state.isEventExpired ? 'Selesai (Idle)' : `${state.remainingEventSec.toFixed(1)}s`;
        if (_hudCache.rem !== remStr) {
            _hudCache.rem = remStr;
            telEventRem.textContent = remStr;
        }
    }

    const activeIdx = state.isEventExpired ? -1 : state.activeIndex;
    highlightActiveEventMark(activeIdx);
}

function renderBeatTicksOnTimeline() {
    lastHighlightedEventIndex = -1;
    const maxDur = getDuration();
    if (maxDur <= 0) {
        beatTicksLayer.innerHTML = '';
        return;
    }

    const frag = document.createDocumentFragment();

    beats.forEach((bTime, i) => {
        if (bTime < 0 || bTime > maxDur) return;
        const tick = document.createElement('div');
        tick.className = (i % 4 === 0) ? 'beat-tick bar-start' : 'beat-tick';
        tick.style.left = `${(bTime / maxDur) * 100}%`;
        frag.appendChild(tick);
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
        bar.title = `#${idx + 1} [${valLabel}] (${ev.action} | Scale: ${(ev.charScale ?? 1).toFixed(2)}x | Jarak: ${(ev.charSpacing ?? 0).toFixed(2)}x) | ${ev.t.toFixed(2)}s - ${endT.toFixed(2)}s`;
        frag.appendChild(bar);
    });

    beatTicksLayer.innerHTML = '';
    beatTicksLayer.appendChild(frag);
}

const eventVisualList = document.getElementById('eventVisualList');
const editEventBanner = document.getElementById('editEventBanner');
const editEventStatusText = document.getElementById('editEventStatusText');
const btnSaveEditedEvent = document.getElementById('btnSaveEditedEvent');
const btnCancelEditEvent = document.getElementById('btnCancelEditEvent');
let editingEventIndex = null;
let editingEventBackup = null;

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

    if (editingEventIndex !== null && editingEventBackup && eventMap[editingEventIndex]) {
        eventMap[editingEventIndex] = editingEventBackup;
    }

    editingEventIndex = idx;
    editingEventBackup = JSON.parse(JSON.stringify(ev));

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

    const evScale = (ev.charScale !== undefined && isFinite(Number(ev.charScale))) ? Number(ev.charScale) : 1.0;
    const evSpacing = (ev.charSpacing !== undefined && isFinite(Number(ev.charSpacing))) ? Number(ev.charSpacing) : 0.0;
    applyCharScaleUI(evScale, { persist: false });
    applyCharSpacingUI(evSpacing, { persist: false });

    editEventBanner.style.display = 'flex';
    editEventStatusText.textContent = `✏️ Mengedit Event #${idx + 1} (${Number(ev.t).toFixed(2)}s)`;
    setMasterTime(Number(ev.t) || 0);
    requestSmoothPreviewRender();
    renderVisualEventList();
}

function cancelEditEvent() {
    if (editingEventIndex !== null && editingEventBackup && eventMap[editingEventIndex]) {
        eventMap[editingEventIndex] = editingEventBackup;
    }
    editingEventIndex = null;
    editingEventBackup = null;
    editEventBanner.style.display = 'none';
    renderVisualEventList();
    requestSmoothPreviewRender();
}

function saveEditedEvent() {
    if (editingEventIndex === null || !eventMap[editingEventIndex]) return;
    if (editingEventBackup) {
        const tempCurrent = JSON.parse(JSON.stringify(eventMap[editingEventIndex]));
        eventMap[editingEventIndex] = editingEventBackup;
        pushEventHistory();
        eventMap[editingEventIndex] = tempCurrent;
    } else {
        pushEventHistory();
    }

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
    ev.charScale = Number(CharScaleState.scale.toFixed(2));
    ev.charSpacing = Number(CharSpacingState.spacing.toFixed(2));
    delete ev.end;

    const keepTime = ev.t;
    eventMap.sort((a, b) => a.t - b.t);
    editingEventIndex = null;
    editingEventBackup = null;
    editEventBanner.style.display = 'none';

    syncEditorsFromData();
    setMasterTime(keepTime);
    requestSmoothPreviewRender();
    audioStatusLabel.textContent = '✅ Perubahan event berhasil disimpan!';
}

btnSaveEditedEvent.addEventListener('click', saveEditedEvent);
btnCancelEditEvent.addEventListener('click', cancelEditEvent);

function renderVisualEventList() {
    lastHighlightedEventIndex = -1;
    if (!eventVisualList) return;
    const maxDur = getDuration();
    const frag = document.createDocumentFragment();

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
        const scVal = (ev.charScale !== undefined && isFinite(Number(ev.charScale))) ? Number(ev.charScale) : 1.0;
        const spVal = (ev.charSpacing !== undefined && isFinite(Number(ev.charSpacing))) ? Number(ev.charSpacing) : 0.0;

        const label = document.createElement('span');
        label.className = 'event-card-title';
        label.style.fontWeight = '700';
        label.style.color = '#38bdf8';
        label.textContent = `#${idx + 1} [${valStr}] ${expStr} • ${ev.action} (Scale: ${scVal.toFixed(2)}x | Jarak: ${spVal.toFixed(2)}x)`;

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
            requestSmoothPreviewRender();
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
            requestSmoothPreviewRender();
        });

        const jumpBtn = document.createElement('button');
        jumpBtn.textContent = '▶';
        jumpBtn.style.padding = '3px 6px';
        jumpBtn.title = 'Lompat ke waktu event ini';
        jumpBtn.addEventListener('click', () => {
            setMasterTime(ev.t);
            requestSmoothPreviewRender();
        });

        const copyBtn = document.createElement('button');
        copyBtn.textContent = '📋 Copy';
        copyBtn.style.padding = '3px 7px';
        copyBtn.title = 'Duplikat / salin Event Mark ini beserta seluruh pengaturannya';
        copyBtn.addEventListener('click', () => {
            if (editingEventIndex !== null) cancelEditEvent();
            pushEventHistory();

            const clonedEv = JSON.parse(JSON.stringify(ev));
            const curPlayhead = Number(getMasterTime().toFixed(3));
            const fallbackOffset = (dVal !== null && dVal > 0) ? dVal : 1.0;
            const targetT = Math.abs(curPlayhead - Number(ev.t)) > 0.15
                ? curPlayhead
                : Number((Number(ev.t) + fallbackOffset).toFixed(3));

            clonedEv.t = Math.min(Math.max(0, targetT), Math.max(0, getDuration() - 0.05));

            if (Array.isArray(clonedEv.textItems)) {
                const oldOffsets = clonedEv.textOffsets || {};
                const newOffsets = {};
                clonedEv.textItems.forEach((ti, tIdx) => {
                    const oldId = String(ti.id);
                    const newId = `txt_${Date.now()}_${tIdx}`;
                    ti.id = newId;
                    if (oldOffsets[oldId]) {
                        newOffsets[newId] = { ...oldOffsets[oldId] };
                    }
                });
                clonedEv.textOffsets = newOffsets;
            }

            eventMap.push(clonedEv);
            eventMap.sort((a, b) => a.t - b.t);
            syncEditorsFromData();
            setMasterTime(clonedEv.t);
            requestSmoothPreviewRender();
            if (typeof audioStatusLabel !== 'undefined' && audioStatusLabel) {
                audioStatusLabel.textContent = `📋 Event #${idx + 1} berhasil di-copy ke ${clonedEv.t.toFixed(2)}s!`;
            }
        });

        const editBtn = document.createElement('button');
        editBtn.textContent = '✏️ Edit';
        editBtn.className = editingEventIndex === idx ? 'btn-accent' : '';
        editBtn.style.padding = '3px 7px';
        editBtn.title = 'Edit ekspresi, angka/huruf, aksi, ukuran, jarak, environment & kamera event ini';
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
            requestSmoothPreviewRender();
        });

        controls.append(startLbl, startInput, durLbl, durInput, jumpBtn, copyBtn, editBtn, delBtn);
        card.append(label, controls);
        frag.appendChild(card);
    });

    eventVisualList.innerHTML = '';
    eventVisualList.appendChild(frag);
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
    renderVisualEventList();
    renderBeatTicksOnTimeline();
    updateLoopRegionUI();

    // Tunda serialisasi JSON berat & localStorage agar UI tetap instan tanpa freeze
    clearTimeout(_syncStorageTimer);
    _syncStorageTimer = setTimeout(() => {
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
    }, 150);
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
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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
            requestSmoothPreviewRender();
            audioStatusLabel.textContent = `✅ Project "${file.name}" dimuat & disimpan!`;
        } catch (err) {
            audioStatusLabel.textContent = '⚠️ File JSON project tidak valid.';
        }
    };
    reader.readAsText(file);
});

btnResetDefaultEvents.addEventListener('click', () => {
    if (editingEventIndex !== null) cancelEditEvent();
    pushEventHistory();
    eventMap = JSON.parse(JSON.stringify(DEFAULT_EVENT_MAP));
    applyCharScaleUI(1.0);
    applyCharSpacingUI(0.0);
    syncEditorsFromData();
    requestSmoothPreviewRender();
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
        renderSceneAtTime(0, true);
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
    if (isRecordingVideo) {
        stopVideoExport();
    }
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
    requestSmoothPreviewRender();
});

btnStepFwd.addEventListener('click', () => {
    pauseAudio();
    const step = 1 / TransportState.fps;
    setMasterTime(getMasterTime() + step);
    requestSmoothPreviewRender();
});

btnMinus1s.addEventListener('click', () => {
    setMasterTime(getMasterTime() - 1.0);
    requestSmoothPreviewRender();
});

btnPlus1s.addEventListener('click', () => {
    setMasterTime(getMasterTime() + 1.0);
    requestSmoothPreviewRender();
});

timelineSlider.addEventListener('input', () => {
    setMasterTime(parseFloat(timelineSlider.value));
    requestSmoothPreviewRender();
});

fpsSelect.addEventListener('change', () => {
    TransportState.fps = parseInt(fpsSelect.value, 10) || 60;
    requestSmoothPreviewRender();
});

bpmSlider.addEventListener('input', () => {
    TransportState.bpm = parseInt(bpmSlider.value, 10) || 126;
    bpmValueLabel.textContent = TransportState.bpm;
});

if (charScaleSlider) {
    charScaleSlider.addEventListener('input', (e) => {
        applyCharScaleUI(e.target.value);
        if (editingEventIndex !== null && eventMap[editingEventIndex]) {
            eventMap[editingEventIndex].charScale = CharScaleState.scale;
        }
        requestSmoothPreviewRender();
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
    requestSmoothPreviewRender();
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
    requestSmoothPreviewRender();
});

btnAutoBpm.addEventListener('click', () => {
    pushBeatHistory();
    beats = generateBeatsFromBpm(TransportState.bpm, getDuration());
    syncEditorsFromData();
    requestSmoothPreviewRender();
});

btnClearBeats.addEventListener('click', () => {
    pushBeatHistory();
    beats = [];
    syncEditorsFromData();
    requestSmoothPreviewRender();
});

btnApplyBeats.addEventListener('click', () => {
    try {
        const parsed = JSON.parse(beatMapInput.value);
        if (Array.isArray(parsed)) {
            pushBeatHistory();
            beats = parsed.map(Number).filter(n => isFinite(n)).sort((a, b) => a - b);
            syncEditorsFromData();
            requestSmoothPreviewRender();
        }
    } catch (err) {
        audioStatusLabel.textContent = '⚠️ Format JSON Beat Map tidak valid.';
    }
});

// Mark Event dengan Multi-Angka & Huruf A-Z, Ekspresi, Paduan Aksi, Ukuran Karakter, Jarak, Environment & Shot Angle
btnMarkEvent.addEventListener('click', () => {
    pushEventHistory();
    const selectedValues = collectCheckedCharacters();
    const rawDur = parseFloat(document.getElementById('markDuration').value);
    const collageList = collectCollageItemsFromUI();

    const newEv = {
        t: Number(getMasterTime().toFixed(3)),
        duration: (!isNaN(rawDur) && rawDur > 0) ? Number(rawDur.toFixed(2)) : null,
        type: "number",
        value: selectedValues,
        expression: document.getElementById('markExpression').value,
        action: document.getElementById('markAction').value,
        action2: document.getElementById('markAction2').value,
        charScale: Number(CharScaleState.scale.toFixed(2)),
        charSpacing: Number(CharSpacingState.spacing.toFixed(2)),
        collageItems: collageList,
        bunny: collageList.some(i => i.id === 'bunny'),
        elephant: collageList.some(i => i.id === 'elephant'),
        tiger: collageList.some(i => i.id === 'tiger'),
        scene: document.getElementById('markScene').value,
        cam: document.getElementById('markCam').value
    };
    eventMap.push(newEv);
    eventMap.sort((a, b) => a.t - b.t);
    syncEditorsFromData();
    requestSmoothPreviewRender();
});

btnUndoEvent.addEventListener('click', () => {
    if (editingEventIndex !== null) cancelEditEvent();
    if (eventHistoryStack.length > 0) {
        eventMap = eventHistoryStack.pop();
    } else if (eventMap.length > 1) {
        eventMap.pop();
    }
    syncEditorsFromData();
    requestSmoothPreviewRender();
});

btnApplyEvents.addEventListener('click', () => {
    try {
        const parsed = JSON.parse(eventMapInput.value);
        if (Array.isArray(parsed)) {
            pushEventHistory();
            eventMap = parsed.sort((a, b) => a.t - b.t);
            syncEditorsFromData();
            requestSmoothPreviewRender();
        }
    } catch (err) {
        audioStatusLabel.textContent = '⚠️ Format JSON Event Map tidak valid.';
    }
});

// Unduh 1 Frame PNG Super HD 1920x1080
btnDownloadHDFrame.addEventListener('click', () => {
    const t = getMasterTime();
    renderSceneAtTime(t, true);
    canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const frameNum = Math.floor(t * TransportState.fps);
        link.download = `Counting_Numbers_SuperHD_1080p_Frame_${frameNum}.png`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png', 1.0);
});

// =========================================================================
// REKAM & UNDUH VIDEO MP4/WEBM SUPER HD MULUS (ANTI PATAH-PATAH)
// =========================================================================
let mediaRecorder = null;
let recordedChunks = [];
let isRecordingVideo = false;
let activeVideoTrack = null;
let exportAudioCtx = null;
let exportAudioDest = null;
let exportMediaSourceConnected = false;

// Dipanggil otomatis dari renderloop.js setiap kali 1 frame selesai digambar
function pushVideoRecordFrame() {
    if (!isRecordingVideo || !activeVideoTrack) return;
    if (typeof activeVideoTrack.requestFrame === 'function') {
        activeVideoTrack.requestFrame();
    }
    // Otomatis berhenti saat mencapai akhir durasi agar file video tersimpan rapi
    const curT = getMasterTime();
    const maxD = getDuration();
    if (maxD > 0 && curT >= maxD - 0.03) {
        stopVideoExport();
        pauseAudio();
    }
}

function stopVideoExport() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        try { mediaRecorder.requestData(); } catch (e) {}
        mediaRecorder.stop();
    }
    isRecordingVideo = false;
    activeVideoTrack = null;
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
        // Batalkan mode edit jika masih terbuka agar UI ringan selama proses rekam
        if (editingEventIndex !== null) cancelEditEvent();

        const captureFps = TransportState.fps || 60;
        // Gunakan captureStream(0) + manual requestFrame() bila didukung browser untuk frame-pacing presisi tanpa jitter
        const supportsManualFrame = ('CanvasCaptureMediaStreamTrack' in window) &&
            typeof CanvasCaptureMediaStreamTrack.prototype.requestFrame === 'function';
        const canvasStream = supportsManualFrame
            ? canvas.captureStream(0)
            : canvas.captureStream(captureFps);

        const videoTracks = canvasStream.getVideoTracks();
        activeVideoTrack = videoTracks[0] || null;
        const tracks = [...videoTracks];

        // Gabungkan SEMUA sumber audio (bgmAudio, Multi-Audio Mixer, 50 SFX, dan elemen <audio> aktif) ke SATU audio track rekaman
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!exportAudioCtx && AudioCtx) {
            exportAudioCtx = new AudioCtx();
            exportAudioDest = exportAudioCtx.createMediaStreamDestination();
        }
        if (exportAudioCtx && exportAudioCtx.state === 'suspended') {
            exportAudioCtx.resume().catch(() => {});
        }

        const hasBgmSrc = typeof bgmAudio !== 'undefined' && bgmAudio && Boolean(bgmAudio.currentSrc || bgmAudio.src);
        if (exportAudioCtx && exportAudioDest && !exportMediaSourceConnected && hasBgmSrc) {
            try {
                const srcNode = exportAudioCtx.createMediaElementSource(bgmAudio);
                srcNode.connect(exportAudioCtx.destination);
                srcNode.connect(exportAudioDest);
                exportMediaSourceConnected = true;
            } catch (errAudio) {}
        }

        // Hubungkan stream Multi-Audio / 50 SFX ke dalam exportAudioCtx agar tercampur dalam 1 audio track tunggal
        let addedAudioTrack = false;
        if (exportAudioCtx && exportAudioDest && window.MultiAudioSfx && typeof window.MultiAudioSfx.getExportStream === 'function') {
            const mStream = window.MultiAudioSfx.getExportStream();
            const mTracks = mStream ? mStream.getAudioTracks() : [];
            if (mTracks.length > 0) {
                try {
                    const multiSrc = exportAudioCtx.createMediaStreamSource(new MediaStream(mTracks));
                    multiSrc.connect(exportAudioDest);
                    tracks.push(...exportAudioDest.stream.getAudioTracks());
                    addedAudioTrack = true;
                } catch (errMulti) {
                    tracks.push(...mTracks);
                    addedAudioTrack = true;
                }
            }
        }

        if (!addedAudioTrack && exportAudioDest && exportAudioDest.stream) {
            const expTracks = exportAudioDest.stream.getAudioTracks();
            if (expTracks.length > 0) {
                tracks.push(expTracks[0]);
            }
        }

        const combinedStream = new MediaStream(tracks);

        // Prioritaskan codec hardware-accelerated H.264 / VP8 / VP9 yang paling ringan & mulus di browser
        const mimeCandidates = [
            'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
            'video/mp4',
            'video/webm;codecs=h264,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm;codecs=vp9,opus',
            'video/webm'
        ];
        const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || 'video/webm';

        recordedChunks = [];
        mediaRecorder = new MediaRecorder(combinedStream, {
            mimeType,
            videoBitsPerSecond: 10000000 // 10 Mbps: tajam 1080p namun tidak membebani CPU encoder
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
            recordedChunks = [];
            setTimeout(() => URL.revokeObjectURL(url), 2000);
            audioStatusLabel.textContent = '✅ Video Super HD 1080p mulus berhasil diunduh!';
        };

        TransportState.loopABEnabled = false;
        btnToggleLoopAB.textContent = '🔁 Loop: OFF';
        btnToggleLoopAB.classList.remove('active-toggle');

        // Reset kecepatan ke 1x saat rekam
        bgmAudio.playbackRate = 1;
        manualPlaybackRate = 1;

        setMasterTime(0);
        isRecordingVideo = true;
        exportStatusBanner.style.display = 'block';
        btnExportVideoHD.textContent = '⏹ Stop & Simpan Video';

        renderSceneAtTime(0, true);
        // Timeslice 1000ms mengurangi overhead memory allocation dibanding 250ms
        mediaRecorder.start(1000);
        playAudio();
    } catch (err) {
        isRecordingVideo = false;
        activeVideoTrack = null;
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
        requestSmoothPreviewRender();
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        pauseAudio();
        setMasterTime(getMasterTime() + (1 / TransportState.fps));
        requestSmoothPreviewRender();
    }
});


/**
 * =========================================================================
 * (I) INTEGRASI POSISI KARAKTER & COLLAGE PER EVENT MARK + ASPECT PREVIEW
 * =========================================================================
 */
(function initCharacterAndAspectIntegration() {
    const stageCanvasEl = document.getElementById('stageCanvas');
    const aspectSelectEl = document.getElementById('aspectRatioSelect');
    const resetPosBtnEl = document.getElementById('resetCharPosBtn');

    function refreshPreviewCanvas() {
        if (typeof markSceneDirty === 'function') {
            markSceneDirty();
        }
        if (typeof requestSmoothPreviewRender === 'function') {
            requestSmoothPreviewRender();
        } else if (typeof renderSceneAtTime === 'function') {
            const curT = typeof getMasterTime === 'function' ? getMasterTime() : 0;
            renderSceneAtTime(curT, true);
        }
    }

    function getTargetEventMark() {
        if (typeof editingEventIndex !== 'undefined' && editingEventIndex !== null && eventMap[editingEventIndex]) {
            return eventMap[editingEventIndex];
        }
        const curT = typeof getMasterTime === 'function' ? getMasterTime() : 0;
        if (typeof stateAt === 'function') {
            const st = stateAt(curT);
            if (st && st.activeEvent && eventMap[st.activeIndex]) {
                return eventMap[st.activeIndex];
            }
        }
        return eventMap[0] || null;
    }

    if (typeof CharacterAndAspect === 'undefined') {
        console.warn('CharacterAndAspect belum dimuat.');
        return;
    }

    if (typeof CharacterAndAspect.setEventOffsetHandlers === 'function') {
        CharacterAndAspect.setEventOffsetHandlers({
            getOffset(charId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.charOffsets) return { x: 0, y: 0 };
                return ev.charOffsets[String(charId)] || { x: 0, y: 0 };
            },
            setOffset(charId, offset) {
                const ev = getTargetEventMark();
                if (!ev) return;
                if (!ev.charOffsets || typeof ev.charOffsets !== 'object') {
                    ev.charOffsets = {};
                }
                ev.charOffsets[String(charId)] = {
                    x: Number(offset.x) || 0,
                    y: Number(offset.y) || 0
                };
            },
            resetOffsets(charId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.charOffsets) return;
                if (charId !== null && charId !== undefined) {
                    delete ev.charOffsets[String(charId)];
                } else {
                    delete ev.charOffsets;
                }
            },
            getCollageOffset(itemId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.collageOffsets) return { x: 0, y: 0 };
                return ev.collageOffsets[String(itemId)] || { x: 0, y: 0 };
            },
            setCollageOffset(itemId, offset) {
                const ev = getTargetEventMark();
                if (!ev) return;
                if (!ev.collageOffsets || typeof ev.collageOffsets !== 'object') {
                    ev.collageOffsets = {};
                }
                ev.collageOffsets[String(itemId)] = {
                    x: Number(offset.x) || 0,
                    y: Number(offset.y) || 0
                };
            },
            resetCollageOffsets(itemId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.collageOffsets) return;
                if (itemId !== null && itemId !== undefined) {
                    delete ev.collageOffsets[String(itemId)];
                } else {
                    delete ev.collageOffsets;
                }
            },
            getTextOffset(textId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.textOffsets) return { x: 0, y: 0 };
                return ev.textOffsets[String(textId)] || { x: 0, y: 0 };
            },
            setTextOffset(textId, offset) {
                const ev = getTargetEventMark();
                if (!ev) return;
                if (!ev.textOffsets || typeof ev.textOffsets !== 'object') {
                    ev.textOffsets = {};
                }
                ev.textOffsets[String(textId)] = {
                    x: Number(offset.x) || 0,
                    y: Number(offset.y) || 0
                };
            },
            resetTextOffsets(textId) {
                const ev = getTargetEventMark();
                if (!ev || !ev.textOffsets) return;
                if (textId !== null && textId !== undefined) {
                    delete ev.textOffsets[String(textId)];
                } else {
                    delete ev.textOffsets;
                }
            }
        });
    }

    if (stageCanvasEl && typeof CharacterAndAspect.bindDrag === 'function') {
        CharacterAndAspect.bindDrag(stageCanvasEl, {
            onDragMove: () => {
                refreshPreviewCanvas();
            },
            onDragEnd: () => {
                if (typeof syncEditorsFromData === 'function') {
                    syncEditorsFromData();
                }
                refreshPreviewCanvas();
            }
        });
    }

    if (aspectSelectEl && typeof CharacterAndAspect.setAspectRatio === 'function') {
        aspectSelectEl.addEventListener('change', (e) => {
            CharacterAndAspect.setAspectRatio(stageCanvasEl, e.target.value, () => {
                if (typeof ctx !== 'undefined' && ctx) {
                    ctx.imageSmoothingEnabled = true;
                    ctx.imageSmoothingQuality = 'high';
                }
                refreshPreviewCanvas();
            });
        });
    }

    if (resetPosBtnEl && typeof CharacterAndAspect.resetCharacterOffset === 'function') {
        resetPosBtnEl.addEventListener('click', () => {
            CharacterAndAspect.resetCharacterOffset();
            if (typeof syncEditorsFromData === 'function') {
                syncEditorsFromData();
            }
            refreshPreviewCanvas();
        });
    }
})();


// === UI & State Teks Kustom per Event Mark (Font Lucu & Terbaca, In/Out, Scale & Posisi) ===
const TEXT_FONT_OPTIONS = [
    { id: 'poppins', label: '🔤 Poppins (Modern & Bersih)' },
    { id: 'gemini',  label: '✨ Gemini (Google Sans Style)' }
];

const TEXT_IN_ANIMS = [
    { id: 'none',         label: '⏹️ Tanpa Animasi Apapun' },
    { id: 'pop_bounce',   label: '✨ Pop Membal' },
    { id: 'slide_top',    label: '⬇️ Turun dari Atas' },
    { id: 'slide_bottom', label: '⬆️ Naik dari Bawah' },
    { id: 'slide_left',   label: '➡️ Masuk dari Kiri' },
    { id: 'slide_right',  label: '⬅️ Masuk dari Kanan' },
    { id: 'zoom_spin',    label: '🌀 Putar & Zoom' },
    { id: 'fade',         label: '🌫️ Fade Halus' }
];

const TEXT_OUT_ANIMS = [
    { id: 'none',         label: '⏹️ Tanpa Animasi Apapun' },
    { id: 'fade_drop',    label: '🍂 Turun & Memudar' },
    { id: 'shrink_pop',   label: '🫧 Mengecil' },
    { id: 'slide_top',    label: '⬆️ Keluar ke Atas' },
    { id: 'slide_left',   label: '⬅️ Keluar ke Kiri' },
    { id: 'slide_right',  label: '➡️ Keluar ke Kanan' },
    { id: 'fade',         label: '🌫️ Fade Halus' }
];

const TEXT_COLOR_PRESETS = [
    { label: 'Kuning / Merah Stroberi', fill: '#FFFDF5', stroke: '#FF4D6D', badge: '' },
    { label: 'Putih / Biru Langit',      fill: '#FFFFFF', stroke: '#0284C7', badge: '' },
    { label: 'Kuning Cerah / Ungu',      fill: '#FDE047', stroke: '#6D28D9', badge: '' },
    { label: 'Putih di Pill Hijau',      fill: '#FFFFFF', stroke: '#15803D', badge: 'rgba(22, 163, 74, 0.88)' },
    { label: 'Kuning di Pill Navy',      fill: '#FACC15', stroke: '#0F172A', badge: 'rgba(15, 23, 42, 0.85)' }
];

const CustomTextUIState = {
    items: [] // [{ id, text, fontStyle, fillColor, strokeColor, badgeColor, scale, inAnim, outAnim }]
};

function ensureCustomTextPanel() {
    if (document.getElementById('customTextItemsList')) return;

    const anchor = document.getElementById('collageItemsPanel')?.closest('.section-card, .panel-box, .control-group, div')
        || document.getElementById('markScene')?.closest('div')
        || document.body;

    const panel = document.createElement('div');
    panel.id = 'customTextPanel';
    panel.style.cssText = 'margin-top:10px;padding:10px;border:1px solid #334155;border-radius:8px;background:rgba(15,23,42,0.55);';

    panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:#f8fafc;">🏷️ Teks Kustom per Event Mark (mis. "Apel")</strong>
            <button type="button" id="btnAddCustomTextItem" style="padding:4px 8px;font-size:11px;cursor:pointer;">+ Tambah Teks</button>
        </div>
        <div id="customTextItemsList" style="display:flex;flex-direction:column;gap:8px;"></div>
        <div style="margin-top:6px;font-size:11px;color:#94a3b8;">
            💡 Tip: Setelah teks muncul di canvas, tarik langsung teksnya untuk mengatur posisi, atau atur Scale & In/Out di bawah ini.
        </div>
    `;

    if (anchor.parentElement) {
        anchor.parentElement.insertBefore(panel, anchor.nextSibling);
    } else {
        document.body.appendChild(panel);
    }

    document.getElementById('btnAddCustomTextItem')?.addEventListener('click', () => {
        const idx = CustomTextUIState.items.length + 1;
        CustomTextUIState.items.push({
            id: `txt_${Date.now()}_${idx}`,
            text: idx === 1 ? 'Apel' : `Teks ${idx}`,
            fontStyle: 'poppins',
            fillColor: '#FFFDF5',
            strokeColor: '#FF4D6D',
            badgeColor: '',
            scale: 1.0,
            inAnim: 'pop_bounce',
            outAnim: 'fade_drop'
        });
        renderCustomTextEditorList();
        syncActiveTextItemsToEvent();
        requestSmoothPreviewRender();
    });
}

function syncActiveTextItemsToEvent() {
    const cleanList = CustomTextUIState.items.map(it => ({
        id: String(it.id),
        text: String(it.text || ''),
        fontStyle: it.fontStyle || 'bubble_candy',
        fillColor: it.fillColor || '#FFFDF5',
        strokeColor: it.strokeColor || '#FF4D6D',
        badgeColor: it.badgeColor || '',
        scale: MathUtil.clamp(Number(it.scale) || 1.0, 0.3, 8),
        inAnim: it.inAnim || 'pop_bounce',
        outAnim: it.outAnim || 'fade_drop'
    }));

    if (typeof editingEventIndex !== 'undefined' && editingEventIndex !== null && eventMap[editingEventIndex]) {
        eventMap[editingEventIndex].textItems = JSON.parse(JSON.stringify(cleanList));
    }
    return cleanList;
}

function renderCustomTextEditorList() {
    ensureCustomTextPanel();
    const listEl = document.getElementById('customTextItemsList');
    if (!listEl) return;

    listEl.innerHTML = '';
    if (CustomTextUIState.items.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:11px;color:#94a3b8;';
        empty.textContent = 'Belum ada teks di Event Mark ini. Klik "+ Tambah Teks" untuk menambahkan label seperti "Apel".';
        listEl.appendChild(empty);
        return;
    }

    CustomTextUIState.items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.style.cssText = 'padding:8px;border:1px solid #475569;border-radius:6px;background:rgba(30,41,59,0.75);display:flex;flex-direction:column;gap:6px;';

        const topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex;gap:6px;align-items:center;';

        const txtInput = document.createElement('input');
        txtInput.type = 'text';
        txtInput.value = item.text;
        txtInput.placeholder = 'Contoh: Apel';
        txtInput.style.cssText = 'flex:1;padding:4px 6px;font-size:12px;';
        txtInput.addEventListener('input', (e) => {
            item.text = e.target.value;
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '✕';
        delBtn.title = 'Hapus teks ini';
        delBtn.style.cssText = 'padding:3px 7px;font-size:11px;cursor:pointer;';
        delBtn.addEventListener('click', () => {
            CustomTextUIState.items.splice(idx, 1);
            renderCustomTextEditorList();
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        topRow.append(txtInput, delBtn);

        const midRow = document.createElement('div');
        midRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:11px;';

        const fontSel = document.createElement('select');
        fontSel.style.cssText = 'padding:3px 5px;font-size:11px;';
        TEXT_FONT_OPTIONS.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt.id;
            o.textContent = opt.label;
            if (item.fontStyle === opt.id) o.selected = true;
            fontSel.appendChild(o);
        });
        fontSel.addEventListener('change', (e) => {
            item.fontStyle = e.target.value;
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        const colorSel = document.createElement('select');
        colorSel.style.cssText = 'padding:3px 5px;font-size:11px;';
        TEXT_COLOR_PRESETS.forEach(cp => {
            const o = document.createElement('option');
            o.value = cp.label;
            o.textContent = cp.label;
            if (item.fillColor === cp.fill && item.strokeColor === cp.stroke && (item.badgeColor || '') === (cp.badge || '')) {
                o.selected = true;
            }
            colorSel.appendChild(o);
        });
        colorSel.addEventListener('change', (e) => {
            const chosen = TEXT_COLOR_PRESETS.find(c => c.label === e.target.value);
            if (chosen) {
                item.fillColor = chosen.fill;
                item.strokeColor = chosen.stroke;
                item.badgeColor = chosen.badge;
                syncActiveTextItemsToEvent();
                requestSmoothPreviewRender();
            }
        });

        midRow.append(fontSel, colorSel);

        const animRow = document.createElement('div');
        animRow.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:11px;';

        const inSel = document.createElement('select');
        inSel.style.cssText = 'padding:3px 5px;font-size:11px;';
        TEXT_IN_ANIMS.forEach(a => {
            const o = document.createElement('option');
            o.value = a.id;
            o.textContent = `IN: ${a.label}`;
            if (item.inAnim === a.id) o.selected = true;
            inSel.appendChild(o);
        });
        inSel.addEventListener('change', (e) => {
            item.inAnim = e.target.value;
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        const outSel = document.createElement('select');
        outSel.style.cssText = 'padding:3px 5px;font-size:11px;';
        TEXT_OUT_ANIMS.forEach(a => {
            const o = document.createElement('option');
            o.value = a.id;
            o.textContent = `OUT: ${a.label}`;
            if (item.outAnim === a.id) o.selected = true;
            outSel.appendChild(o);
        });
        outSel.addEventListener('change', (e) => {
            item.outAnim = e.target.value;
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        animRow.append(inSel, outSel);

        const scaleRow = document.createElement('div');
        scaleRow.style.cssText = 'display:flex;gap:6px;align-items:center;font-size:11px;';
        const scLbl = document.createElement('span');
        scLbl.textContent = 'Scale:';
        const scSlider = document.createElement('input');
        scSlider.type = 'range';
        scSlider.min = '0.3';
        scSlider.max = '5';
        scSlider.step = '0.05';
        scSlider.value = String(item.scale || 1.0);
        scSlider.style.cssText = 'flex:1;';
        const scVal = document.createElement('span');
        scVal.textContent = `${Number(item.scale || 1.0).toFixed(2)}x`;
        scSlider.addEventListener('input', (e) => {
            const v = parseFloat(e.target.value) || 1.0;
            item.scale = v;
            scVal.textContent = `${v.toFixed(2)}x`;
            syncActiveTextItemsToEvent();
            requestSmoothPreviewRender();
        });

        scaleRow.append(scLbl, scSlider, scVal);
        card.append(topRow, midRow, animRow, scaleRow);
        listEl.appendChild(card);
    });
}

function loadCustomTextItemsFromEvent(ev) {
    if (ev && Array.isArray(ev.textItems)) {
        CustomTextUIState.items = JSON.parse(JSON.stringify(ev.textItems));
    } else {
        CustomTextUIState.items = [];
    }
    renderCustomTextEditorList();
}

// Sinkronisasi otomatis saat membuka mode Edit Event atau menambah Event Mark baru
if (typeof startEditEvent === 'function') {
    const _origStartEdit = startEditEvent;
    startEditEvent = function(idx) {
        _origStartEdit(idx);
        loadCustomTextItemsFromEvent(eventMap[idx]);
    };
}

if (typeof saveEditedEvent === 'function') {
    const _origSaveEdit = saveEditedEvent;
    saveEditedEvent = function() {
        if (editingEventIndex !== null && eventMap[editingEventIndex]) {
            eventMap[editingEventIndex].textItems = syncActiveTextItemsToEvent();
        }
        _origSaveEdit();
    };
}

if (btnMarkEvent) {
    btnMarkEvent.addEventListener('click', () => {
        const textList = syncActiveTextItemsToEvent();
        if (Array.isArray(eventMap) && eventMap.length > 0) {
            const curT = typeof getMasterTime === 'function' ? Number(getMasterTime().toFixed(3)) : 0;
            const matched = eventMap.find(e => Math.abs(Number(e.t) - curT) < 0.05) || eventMap[eventMap.length - 1];
            if (matched) {
                matched.textItems = JSON.parse(JSON.stringify(textList));
                if (typeof syncEditorsFromData === 'function') syncEditorsFromData();
                requestSmoothPreviewRender();
            }
        }
    }, true);
}

ensureCustomTextPanel();
renderCustomTextEditorList();
