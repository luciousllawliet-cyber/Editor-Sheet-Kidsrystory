const stageCanvas = document.getElementById('stageCanvas');
const ctx = stageCanvas.getContext('2d');

let eventMap = loadSavedEvents().sort((a, b) => a.time - b.time);
let beatMap = loadSavedBeats().sort((a, b) => a - b);
let selectedEventIndex = -1;

// DOM References
const btnPlayPause = document.getElementById('btnPlayPause');
const btnQuickPlayPause = document.getElementById('btnQuickPlayPause');
const btnRestart = document.getElementById('btnRestart');
const timelineScrubber = document.getElementById('timelineScrubber');
const timeReadout = document.getElementById('timeReadout');

const teleAudioMode = document.getElementById('teleAudioMode');
const teleScene = document.getElementById('teleScene');
const teleNumber = document.getElementById('teleNumber');
const teleAction = document.getElementById('teleAction');
const teleCollage = document.getElementById('teleCollage');
const teleBeat = document.getElementById('teleBeat');

const selScene = document.getElementById('selScene');
const selAction = document.getElementById('selAction');
const selCollageMotion = document.getElementById('selCollageMotion');
const selCollagePos = document.getElementById('selCollagePos');

const numberCheckboxGrid = document.getElementById('numberCheckboxGrid');
const letterCheckboxGrid = document.getElementById('letterCheckboxGrid');
const collageCheckboxGrid = document.getElementById('collageCheckboxGrid');
const collageSearchInput = document.getElementById('collageSearchInput');
const btnClearCollage = document.getElementById('btnClearCollage');

const btnMarkEvent = document.getElementById('btnMarkEvent');
const btnUpdateSelectedEvent = document.getElementById('btnUpdateSelectedEvent');
const btnUndoEvent = document.getElementById('btnUndoEvent');
const btnDeleteSelectedEvent = document.getElementById('btnDeleteSelectedEvent');
const eventListContainer = document.getElementById('eventListContainer');
const eventCountBadge = document.getElementById('eventCountBadge');

const inputBpm = document.getElementById('inputBpm');
const inputBeatOffset = document.getElementById('inputBeatOffset');
const btnGenerateBeats = document.getElementById('btnGenerateBeats');
const btnTapBeat = document.getElementById('btnTapBeat');
const btnToggleClick = document.getElementById('btnToggleClick');
const beatCountBadge = document.getElementById('beatCountBadge');

const audioFileInput = document.getElementById('audioFileInput');
const btnExportJson = document.getElementById('btnExportJson');
const jsonFileInput = document.getElementById('jsonFileInput');
const btnResetDefault = document.getElementById('btnResetDefault');

function buildEditorCheckboxes() {
    numberCheckboxGrid.innerHTML = '';
    for (let n = 0; n <= 20; n++) {
        const lbl = document.createElement('label');
        lbl.className = 'num-check-item';
        lbl.innerHTML = `<input type="checkbox" value="${n}"><span>${n}</span>`;
        numberCheckboxGrid.appendChild(lbl);
    }

    letterCheckboxGrid.innerHTML = '';
    ALPHABET_CHARS.forEach(ch => {
        const lbl = document.createElement('label');
        lbl.className = 'num-check-item';
        lbl.innerHTML = `<input type="checkbox" value="${ch}"><span>${ch}</span>`;
        letterCheckboxGrid.appendChild(lbl);
    });

    renderCollageCheckboxes('');
}

function renderCollageCheckboxes(filterText = '') {
    const prevChecked = new Set(getCheckedCollages());
    const q = filterText.trim().toLowerCase();
    collageCheckboxGrid.innerHTML = '';

    COLLAGE_CATALOG.forEach(item => {
        if (q && !item.label.toLowerCase().includes(q) && !item.id.includes(q)) return;
        const lbl = document.createElement('label');
        lbl.className = 'collage-check-item';
        const checkedAttr = prevChecked.has(item.id) ? 'checked' : '';
        lbl.innerHTML = `<input type="checkbox" value="${item.id}" ${checkedAttr}><span>${item.label}</span>`;
        const cb = lbl.querySelector('input');
        cb.addEventListener('change', () => {
            const current = getCheckedCollages();
            if (current.length > 6) {
                cb.checked = false;
                alert('Maksimal 6 item collage dalam satu event agar layar tetap rapi.');
            }
        });
        collageCheckboxGrid.appendChild(lbl);
    });
}

function getCheckedCharacters() {
    const nums = Array.from(numberCheckboxGrid.querySelectorAll('input:checked')).map(el => Number(el.value));
    const chars = Array.from(letterCheckboxGrid.querySelectorAll('input:checked')).map(el => el.value);
    return [...nums, ...chars];
}

function setCheckedCharacters(values) {
    const set = new Set((values || []).map(v => String(v)));
    numberCheckboxGrid.querySelectorAll('input').forEach(cb => {
        cb.checked = set.has(String(cb.value));
    });
    letterCheckboxGrid.querySelectorAll('input').forEach(cb => {
        cb.checked = set.has(String(cb.value));
    });
}

function getCheckedCollages() {
    return Array.from(collageCheckboxGrid.querySelectorAll('input:checked')).map(el => el.value);
}

function setCheckedCollages(ids) {
    const set = new Set(ids || []);
    collageCheckboxGrid.querySelectorAll('input').forEach(cb => {
        cb.checked = set.has(cb.value);
    });
}

function readEditorForm() {
    const chars = getCheckedCharacters();
    return {
        scene: selScene.value,
        numbers: chars.length > 0 ? chars : [0],
        action: selAction.value,
        collages: getCheckedCollages(),
        collageMotion: selCollageMotion.value,
        collagePos: selCollagePos.value
    };
}

function populateEditorForm(ev) {
    if (!ev) return;
    selScene.value = ev.scene || 'meadow';
    selAction.value = ev.action || 'idle';
    selCollageMotion.value = ev.collageMotion || 'bounce';
    selCollagePos.value = ev.collagePos || 'auto';
    setCheckedCharacters(resolveCharactersFromEventValue(ev));
    setCheckedCollages(ev.collages || []);
}

function renderEventList(activeEv) {
    eventCountBadge.textContent = `${eventMap.length} Events`;
    beatCountBadge.textContent = `${beatMap.length} Beats`;
    eventListContainer.innerHTML = '';

    eventMap.forEach((ev, idx) => {
        const row = document.createElement('div');
        row.className = 'event-row';
        if (activeEv === ev) row.classList.add('active-event');
        if (idx === selectedEventIndex) row.classList.add('selected-event');

        const charsLabel = resolveCharactersFromEventValue(ev).join(', ');
        const collageCount = (ev.collages || []).length;
        row.innerHTML = `
            <span><strong>${formatMinSec(ev.time)}</strong> • ${ev.scene} • [${charsLabel}] (${ev.action})</span>
            <span class="badge-pill">${collageCount} collage</span>
        `;
        row.addEventListener('click', () => {
            selectedEventIndex = idx;
            setMasterTime(ev.time);
            populateEditorForm(ev);
            btnUpdateSelectedEvent.disabled = false;
            btnDeleteSelectedEvent.disabled = false;
            renderEventList(ev);
        });
        eventListContainer.appendChild(row);
    });
}

function togglePlayPause() {
    TransportState.isPlaying = !TransportState.isPlaying;
    TransportState.lastFramePerf = performance.now();

    if (TransportState.isPlaying) {
        if (TransportState.audioReady && !TransportState.audioFailed) {
            bgmAudio.play().catch(() => {
                TransportState.audioFailed = true;
            });
        }
        btnPlayPause.textContent = '⏸ Pause';
        btnQuickPlayPause.textContent = '⏸ Pause';
    } else {
        if (TransportState.audioReady && !TransportState.audioFailed) {
            bgmAudio.pause();
        }
        btnPlayPause.textContent = '▶ Play';
        btnQuickPlayPause.textContent = '▶ Play';
    }
}

btnPlayPause.addEventListener('click', togglePlayPause);
btnQuickPlayPause.addEventListener('click', togglePlayPause);

btnRestart.addEventListener('click', () => {
    setMasterTime(0);
    TransportState.lastClickedBeatIdx = -1;
});

timelineScrubber.addEventListener('input', (e) => {
    setMasterTime(parseFloat(e.target.value));
    TransportState.lastClickedBeatIdx = -1;
});

collageSearchInput.addEventListener('input', (e) => {
    renderCollageCheckboxes(e.target.value);
});

btnClearCollage.addEventListener('click', () => {
    setCheckedCollages([]);
});

btnMarkEvent.addEventListener('click', () => {
    const t = Number(getMasterTime().toFixed(2));
    const form = readEditorForm();
    const newEv = { time: t, ...form };
    eventMap.push(newEv);
    eventMap.sort((a, b) => a.time - b.time);
    selectedEventIndex = eventMap.indexOf(newEv);
    saveEventsToStorage(eventMap);
    btnUpdateSelectedEvent.disabled = false;
    btnDeleteSelectedEvent.disabled = false;
    renderEventList(newEv);
});

btnUpdateSelectedEvent.addEventListener('click', () => {
    if (selectedEventIndex < 0 || selectedEventIndex >= eventMap.length) return;
    const oldTime = eventMap[selectedEventIndex].time;
    const form = readEditorForm();
    eventMap[selectedEventIndex] = { time: oldTime, ...form };
    saveEventsToStorage(eventMap);
    renderEventList(eventMap[selectedEventIndex]);
});

btnUndoEvent.addEventListener('click', () => {
    if (eventMap.length <= 1) return;
    eventMap.pop();
    selectedEventIndex = -1;
    btnUpdateSelectedEvent.disabled = true;
    btnDeleteSelectedEvent.disabled = true;
    saveEventsToStorage(eventMap);
    renderEventList(getActiveEventAt(getMasterTime(), eventMap));
});

btnDeleteSelectedEvent.addEventListener('click', () => {
    if (selectedEventIndex < 0 || selectedEventIndex >= eventMap.length) return;
    eventMap.splice(selectedEventIndex, 1);
    selectedEventIndex = -1;
    btnUpdateSelectedEvent.disabled = true;
    btnDeleteSelectedEvent.disabled = true;
    saveEventsToStorage(eventMap);
    renderEventList(getActiveEventAt(getMasterTime(), eventMap));
});

btnGenerateBeats.addEventListener('click', () => {
    beatMap = generateBeatsFromBpm(inputBpm.value, getDuration(), inputBeatOffset.value);
    saveBeatsToStorage(beatMap);
    renderEventList(getActiveEventAt(getMasterTime(), eventMap));
});

btnTapBeat.addEventListener('click', () => {
    const t = Number(getMasterTime().toFixed(3));
    beatMap.push(t);
    beatMap.sort((a, b) => a - b);
    saveBeatsToStorage(beatMap);
    triggerSynthBeat(true);
    beatCountBadge.textContent = `${beatMap.length} Beats`;
});

btnToggleClick.addEventListener('click', () => {
    TransportState.metronomeEnabled = !TransportState.metronomeEnabled;
    btnToggleClick.textContent = `🔔 Click: ${TransportState.metronomeEnabled ? 'ON' : 'OFF'}`;
});

audioFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    bgmAudio.src = url;
    bgmAudio.load();
    TransportState.audioSourceLabel = `File Lokal: ${file.name}`;
});

btnExportJson.addEventListener('click', () => {
    const payload = {
        exportedAt: new Date().toISOString(),
        events: eventMap,
        beats: beatMap
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'kids_story_timeline.json';
    a.click();
});

jsonFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);
            if (Array.isArray(data.events)) {
                eventMap = data.events.sort((a, b) => a.time - b.time);
                saveEventsToStorage(eventMap);
            }
            if (Array.isArray(data.beats)) {
                beatMap = data.beats.sort((a, b) => a - b);
                saveBeatsToStorage(beatMap);
            }
            renderEventList(getActiveEventAt(getMasterTime(), eventMap));
        } catch (err) {
            alert('File JSON tidak valid.');
        }
    };
    reader.readAsText(file);
});

btnResetDefault.addEventListener('click', () => {
    if (!confirm('Reset seluruh event dan beat ke pengaturan awal?')) return;
    localStorage.removeItem(STORAGE_KEY_EVENTS);
    localStorage.removeItem(STORAGE_KEY_BEATS);
    eventMap = JSON.parse(JSON.stringify(DEFAULT_EVENT_MAP));
    beatMap = generateBeatsFromBpm(120, getDuration(), 0);
    selectedEventIndex = -1;
    btnUpdateSelectedEvent.disabled = true;
    btnDeleteSelectedEvent.disabled = true;
    renderEventList(getActiveEventAt(getMasterTime(), eventMap));
});

window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
    } else if (e.key.toLowerCase() === 'b') {
        btnTapBeat.click();
    } else if (e.key.toLowerCase() === 'm') {
        btnMarkEvent.click();
    }
});

let lastRenderedEventRef = null;

function renderLoop(now) {
    const dt = (now - TransportState.lastFramePerf) / 1000;
    TransportState.lastFramePerf = now;

    const duration = getDuration();
    if (TransportState.isPlaying) {
        if (!TransportState.audioReady || TransportState.audioFailed) {
            TransportState.fallbackTime += dt;
            if (TransportState.fallbackTime >= duration) {
                TransportState.fallbackTime = 0;
            }
        } else if (bgmAudio.ended) {
            TransportState.isPlaying = false;
            btnPlayPause.textContent = '▶ Play';
            btnQuickPlayPause.textContent = '▶ Play';
        }
    }

    const t = getMasterTime();
    const beatInfo = getBeatInfoAt(t, beatMap);
    const activeEv = getActiveEventAt(t, eventMap);

    if (TransportState.isPlaying && beatInfo.beatIndex !== TransportState.lastClickedBeatIdx) {
        TransportState.lastClickedBeatIdx = beatInfo.beatIndex;
        triggerSynthBeat(beatInfo.isDownbeat);
    }

    // Bersihkan canvas 1920x1080
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    const sceneName = activeEv ? activeEv.scene : 'meadow';
    const action = activeEv ? activeEv.action : 'idle';
    const chars = resolveCharactersFromEventValue(activeEv);
    const collages = activeEv ? (activeEv.collages || []) : [];
    const collageMotion = activeEv ? (activeEv.collageMotion || 'bounce') : 'bounce';
    const collagePos = activeEv ? (activeEv.collagePos || 'auto') : 'auto';

    // 1. Gambar Latar Belakang Scene
    const camState = {
        zoom: 1 + beatInfo.pulse * 0.015,
        panX: Math.sin(t * 0.6) * 8,
        panY: 0
    };
    SceneBuilder.drawBackground(ctx, sceneName, t, beatInfo, camState);

    // 2. Gambar Collage Props
    CollagePropsRenderer.drawCollages(ctx, collages, t, beatInfo, collageMotion, collagePos);

    // 3. Gambar Karakter Angka / Huruf di Tengah Panggung
    const count = chars.length;
    const baseScale = count === 1 ? 1.25 : count <= 3 ? 0.95 : 0.72;
    const spacing = count === 1 ? 0 : Math.min(340, 1450 / count);
    const startX = CANVAS_W / 2 - ((count - 1) * spacing) / 2;

    chars.forEach((ch, idx) => {
        const renderer = getCharacterRenderer(ch);
        renderer.draw(ctx, startX + idx * spacing, 670, baseScale, t + idx * 0.25, beatInfo, action);
    });

    // Update UI & Telemetry
    timelineScrubber.max = duration.toFixed(2);
    timelineScrubber.value = t.toFixed(2);
    timeReadout.textContent = `${formatMinSec(t)} / ${formatMinSec(duration)}`;

    teleAudioMode.textContent = TransportState.audioSourceLabel;
    teleScene.textContent = sceneName;
    teleNumber.textContent = chars.join(', ');
    teleAction.textContent = action;
    teleCollage.textContent = collages.length > 0 ? collages.join(', ') : '—';
    teleBeat.textContent = `${beatInfo.beatIndex} (${beatInfo.bpm} BPM)`;

    if (activeEv !== lastRenderedEventRef) {
        lastRenderedEventRef = activeEv;
        renderEventList(activeEv);
    }

    requestAnimationFrame(renderLoop);
}

// Inisialisasi Awal
buildEditorCheckboxes();
if (eventMap.length > 0) {
    populateEditorForm(eventMap[0]);
}
renderEventList(eventMap[0]);
requestAnimationFrame(renderLoop);
