const CANVAS_W = 1920;
const CANVAS_H = 1080;

const MathUtil = {
    clamp(v, min, max) { return Math.max(min, Math.min(max, v)); },
    lerp(a, b, t) { return a + (b - a) * t; },
    easeOutBack(x) {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    },
    easeOutElastic(x) {
        if (x <= 0) return 0;
        if (x >= 1) return 1;
        const c4 = (2 * Math.PI) / 3;
        return Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
    },
    easeInOutCubic(x) {
        return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }
};

const bgmAudio = document.getElementById('bgm');

const TransportState = {
    isPlaying: false,
    fallbackTime: 0,
    lastFramePerf: performance.now(),
    fallbackDuration: 153.0,
    audioReady: false,
    audioFailed: false,
    audioSourceLabel: 'Memuat lagu.mp3...',
    metronomeEnabled: false,
    audioCtx: null,
    lastClickedBeatIdx: -1
};

bgmAudio.addEventListener('loadedmetadata', () => {
    if (isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
        TransportState.audioReady = true;
        TransportState.audioFailed = false;
        TransportState.audioSourceLabel = 'MP3 Aktif (' + formatMinSec(bgmAudio.duration) + ')';
        const scrubber = document.getElementById('timelineScrubber');
        if (scrubber) scrubber.max = bgmAudio.duration.toFixed(2);
    }
});

bgmAudio.addEventListener('error', () => {
    TransportState.audioReady = false;
    TransportState.audioFailed = true;
    TransportState.audioSourceLabel = 'Fallback Timer (lagu.mp3 tidak ditemukan)';
});

function getDuration() {
    if (TransportState.audioReady && isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
        return bgmAudio.duration;
    }
    return TransportState.fallbackDuration;
}

function getMasterTime() {
    if (TransportState.audioReady && !TransportState.audioFailed) {
        return bgmAudio.currentTime || 0;
    }
    return TransportState.fallbackTime;
}

function setMasterTime(sec) {
    const dur = getDuration();
    const clamped = MathUtil.clamp(sec, 0, dur);
    TransportState.fallbackTime = clamped;
    if (TransportState.audioReady && !TransportState.audioFailed) {
        try {
            bgmAudio.currentTime = clamped;
        } catch (e) {}
    }
}

function formatMinSec(sec) {
    const s = Math.max(0, sec || 0);
    const m = Math.floor(s / 60);
    const rem = (s % 60).toFixed(2).padStart(5, '0');
    return String(m).padStart(2, '0') + ':' + rem;
}

function triggerSynthBeat(isDownbeat = false) {
    if (!TransportState.metronomeEnabled) return;
    try {
        if (!TransportState.audioCtx) {
            TransportState.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        const ctx = TransportState.audioCtx;
        if (ctx.state === 'suspended') ctx.resume();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(isDownbeat ? 880 : 520, ctx.currentTime);
        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.09);
    } catch (e) {}
}
