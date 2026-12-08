 /**
         * =========================================================================
         * (A) AUDIO LOADER, CONSTANTS & TRANSPORT STATE
         * =========================================================================
         */
        const CANVAS_W = 1920;
        const CANVAS_H = 1080;

        const MathUtil = {
            clamp(v, min, max) {
                return Math.max(min, Math.min(max, v));
            },
            lerp(a, b, t) {
                return a + (b - a) * t;
            },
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
        const audioFileInput = document.getElementById('audioFileInput');
        const audioStatusLabel = document.getElementById('audioStatusLabel');

        const TransportState = {
            fps: 60,
            bpm: 126,
            fallbackDuration: 158,
            manualTime: 0,
            manualPlaying: false,
            hasLoadedAudio: false,
            synthEnabled: true,
            loopA: null,
            loopB: null,
            loopABEnabled: false,
            isTapMode: false
        };

        function getDuration() {
            if (TransportState.hasLoadedAudio && isFinite(bgmAudio.duration) && bgmAudio.duration > 0) {
                return bgmAudio.duration;
            }
            return TransportState.fallbackDuration;
        }

        function getMasterTime() {
            if (TransportState.hasLoadedAudio) {
                return bgmAudio.currentTime || 0;
            }
            return TransportState.manualTime;
        }

        function setMasterTime(newTime) {
            const clamped = MathUtil.clamp(newTime, 0, getDuration());
            TransportState.manualTime = clamped;
            if (TransportState.hasLoadedAudio) {
                try {
                    bgmAudio.currentTime = clamped;
                } catch (e) {}
            }
        }

        function formatMinSec(sec) {
            const safe = Math.max(0, sec);
            const mins = Math.floor(safe / 60);
            const secs = (safe % 60).toFixed(2).padStart(5, '0');
            return `${String(mins).padStart(2, '0')}:${secs}`;
        }

        // Synthesizer Ketukan Internal (Berbunyi saat playback tanpa audio eksternal)
        let synthAudioCtx = null;
        let lastSynthBeatIdx = -1;
        function triggerSynthBeat(beatIndex) {
            if (!TransportState.synthEnabled || TransportState.hasLoadedAudio || !TransportState.manualPlaying) return;
            try {
                if (!synthAudioCtx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    synthAudioCtx = new AudioCtx();
                }
                if (synthAudioCtx.state === 'suspended') synthAudioCtx.resume();
                const now = synthAudioCtx.currentTime;
                const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00];
                const freq = scale[Math.abs(beatIndex) % scale.length];
                const osc = synthAudioCtx.createOscillator();
                const gain = synthAudioCtx.createGain();
                osc.type = beatIndex % 4 === 0 ? 'triangle' : 'sine';
                osc.frequency.setValueAtTime(freq, now);
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.exponentialRampToValueAtTime(beatIndex % 4 === 0 ? 0.08 : 0.045, now + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
                osc.connect(gain);
                gain.connect(synthAudioCtx.destination);
                osc.start(now);
                osc.stop(now + 0.24);
            } catch (e) {}
        }
