function generateBeatsFromBpm(bpm, duration = 153.0, offset = 0) {
    const safeBpm = MathUtil.clamp(Number(bpm) || 120, 40, 240);
    const step = 60 / safeBpm;
    const list = [];
    for (let t = Math.max(0, Number(offset) || 0); t <= duration + 0.01; t += step) {
        list.push(Number(t.toFixed(3)));
    }
    return list;
}

function getBeatInfoAt(t, beatArray) {
    if (!beatArray || beatArray.length === 0) {
        const beatFloat = t * 2;
        const beatIndex = Math.floor(beatFloat);
        const phase = beatFloat - beatIndex;
        return {
            beatIndex,
            phase,
            pulse: Math.exp(-phase * 5.5),
            bpm: 120,
            isDownbeat: beatIndex % 4 === 0
        };
    }

    let idx = 0;
    for (let i = 0; i < beatArray.length; i++) {
        if (beatArray[i] <= t) idx = i;
        else break;
    }
    const currBeatT = beatArray[idx] ?? 0;
    const nextBeatT = beatArray[idx + 1] ?? (currBeatT + 0.5);
    const interval = Math.max(0.08, nextBeatT - currBeatT);
    const phase = MathUtil.clamp((t - currBeatT) / interval, 0, 1);
    const bpm = Math.round(60 / interval);
    return {
        beatIndex: idx,
        phase,
        pulse: Math.exp(-phase * 5.5),
        bpm,
        isDownbeat: idx % 4 === 0
    };
}

const STORAGE_KEY_EVENTS = 'kids_ry_story_events_v2';
const STORAGE_KEY_BEATS = 'kids_ry_story_beats_v2';

const DEFAULT_EVENT_MAP = [
    { time: 0.0, scene: 'meadow', numbers: [0], action: 'wave', collages: ['sun', 'cloud', 'butterfly'], collageMotion: 'float', collagePos: 'top_arc' },
    { time: 7.0, scene: 'meadow', numbers: [1], action: 'jump', collages: ['apple', 'flower', 'bee'], collageMotion: 'bounce', collagePos: 'left_right' },
    { time: 14.0, scene: 'meadow', numbers: [2], action: 'dance', collages: ['cherry', 'ladybug', 'balloon'], collageMotion: 'sway', collagePos: 'auto' },
    { time: 21.0, scene: 'number_hills', numbers: [3], action: 'wave', collages: ['strawberry', 'bird', 'rainbow'], collageMotion: 'float', collagePos: 'top_arc' },
    { time: 28.0, scene: 'number_hills', numbers: [4], action: 'jump', collages: ['car', 'star', 'kite'], collageMotion: 'bounce', collagePos: 'left_right' },
    { time: 35.0, scene: 'number_hills', numbers: [5], action: 'celebrate', collages: ['cupcake', 'gift', 'crown'], collageMotion: 'zoom_pulse', collagePos: 'auto' },
    { time: 42.0, scene: 'forest_path', numbers: [6], action: 'dance', collages: ['mushroom', 'leaf', 'owl'], collageMotion: 'sway', collagePos: 'left_right' },
    { time: 49.0, scene: 'forest_path', numbers: [7], action: 'wave', collages: ['squirrel', 'acorn', 'tree'], collageMotion: 'bounce', collagePos: 'auto' },
    { time: 56.0, scene: 'train_station', numbers: [8], action: 'jump', collages: ['train', 'clock', 'flag'], collageMotion: 'bounce', collagePos: 'bottom_row' },
    { time: 63.0, scene: 'train_station', numbers: [9], action: 'dance', collages: ['music_note', 'bell', 'star'], collageMotion: 'spin', collagePos: 'top_arc' },
    { time: 70.0, scene: 'cheerful_city', numbers: [10], action: 'celebrate', collages: ['rocket', 'planet', 'trophy'], collageMotion: 'zoom_pulse', collagePos: 'auto' },
    { time: 77.0, scene: 'cheerful_city', numbers: [1, 2, 3], action: 'dance', collages: ['balloon', 'music_note'], collageMotion: 'bounce', collagePos: 'top_arc' },
    { time: 84.0, scene: 'tropical_island', numbers: [4, 5, 6], action: 'wave', collages: ['palm', 'shell', 'fish'], collageMotion: 'sway', collagePos: 'left_right' },
    { time: 91.0, scene: 'tropical_island', numbers: [7, 8, 9, 10], action: 'jump', collages: ['boat', 'sun', 'ice_cream'], collageMotion: 'float', collagePos: 'top_arc' },
    { time: 98.0, scene: 'bunny_garden', numbers: ['A', 'B', 'C'], action: 'dance', collages: ['carrot', 'flower', 'butterfly'], collageMotion: 'bounce', collagePos: 'auto' },
    { time: 106.0, scene: 'bunny_garden', numbers: [11, 12, 13, 14, 15], action: 'wave', collages: ['heart', 'rainbow', 'bee'], collageMotion: 'float', collagePos: 'top_arc' },
    { time: 115.0, scene: 'meadow', numbers: [16, 17, 18, 19, 20], action: 'celebrate', collages: ['crown', 'star', 'trophy', 'balloon'], collageMotion: 'zoom_pulse', collagePos: 'auto' }
];

function loadSavedEvents() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_EVENTS);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_EVENT_MAP));
}

function saveEventsToStorage(events) {
    try {
        localStorage.setItem(STORAGE_KEY_EVENTS, JSON.stringify(events));
    } catch (e) {}
}

function loadSavedBeats() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_BEATS);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {}
    return generateBeatsFromBpm(120, 153.0, 0);
}

function saveBeatsToStorage(beats) {
    try {
        localStorage.setItem(STORAGE_KEY_BEATS, JSON.stringify(beats));
    } catch (e) {}
}

const ALPHABET_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function resolveCharactersFromEventValue(ev) {
    if (!ev) return ['0'];
    if (Array.isArray(ev.numbers) && ev.numbers.length > 0) {
        return ev.numbers.map(v => String(v));
    }
    if (ev.number !== undefined && ev.number !== null) {
        return [String(ev.number)];
    }
    return ['0'];
}

function getActiveEventAt(t, events) {
    if (!events || events.length === 0) return null;
    let active = events[0];
    for (let i = 0; i < events.length; i++) {
        if (events[i].time <= t + 0.001) {
            active = events[i];
        } else {
            break;
        }
    }
    return active;
}
