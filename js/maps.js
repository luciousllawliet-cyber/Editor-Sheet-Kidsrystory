/**
         * =========================================================================
         * (B) BEAT MAP & EVENT MAP (DATA + DETERMINISTIC HELPERS)
         * =========================================================================
         */
        function generateBeatsFromBpm(bpm, durationSec) {
            const step = 60 / Math.max(30, bpm);
            const arr = [];
            for (let t = 0; t <= durationSec; t += step) {
                arr.push(Number(t.toFixed(3)));
            }
            return arr;
        }

        let beats = generateBeatsFromBpm(126, 158);

        function getBeatInfoAt(t) {
            if (!beats || beats.length === 0) {
                const beatDur = 60 / TransportState.bpm;
                const rawBeat = t / beatDur;
                const beatIndex = Math.floor(rawBeat);
                const beatPhase = rawBeat - beatIndex;
                return {
                    beatIndex,
                    beatPhase,
                    beatPulse: Math.pow(1 - beatPhase, 3),
                    beatDuration: beatDur
                };
            }

            let idx = 0;
            for (let i = 0; i < beats.length; i++) {
                if (t >= beats[i]) {
                    idx = i;
                } else {
                    break;
                }
            }

            const currBeatTime = beats[idx];
            const nextBeatTime = (idx + 1 < beats.length)
                ? beats[idx + 1]
                : currBeatTime + (60 / TransportState.bpm);
            const beatDuration = Math.max(0.05, nextBeatTime - currBeatTime);
            const beatPhase = MathUtil.clamp((t - currBeatTime) / beatDuration, 0, 0.9999);
            const beatPulse = Math.pow(1 - beatPhase, 3);

            return { beatIndex: idx, beatPhase, beatPulse, beatDuration };
        }

        const STORAGE_KEY_EVENTS = 'counting_numbers_event_map_v3_unified';
        const STORAGE_KEY_BEATS = 'counting_numbers_beat_map_v3_unified';

        // Timeline Default Variatif dengan Multi-Environment & Multi-Shot Angle
        const DEFAULT_EVENT_MAP = [
            // Intro (0.0s - 15.2s)
            { "t": 0.0,   "duration": 5.5, "type": "number", "value": [1, 2, 3], "expression": "happy", "action": "wave", "action2": "swing_foot", "bunny": true, "scene": "meadow_collage", "cam": "wide" },
            { "t": 5.5,   "duration": 5.5, "type": "number", "value": [1, 2, 3, 4, 5], "expression": "love", "action": "dance", "action2": "clap", "bunny": true, "scene": "park", "cam": "orbit_sway" },
            { "t": 11.0,  "duration": 4.2, "type": "number", "value": [1, 2, 3], "expression": "surprised", "action": "pop_in", "action2": "hands_high", "bunny": true, "scene": "meadow_collage", "cam": "zoom_punch" },

            // Bait 1
            { "t": 15.2,  "duration": 3.8, "type": "number", "value": [1, 2], "expression": "happy", "action": "step_march", "action2": "", "bunny": true, "scene": "park", "cam": "medium" },
            { "t": 19.0,  "duration": 3.8, "type": "number", "value": [1, 2], "expression": "laugh", "action": "swing_foot", "action2": "wave", "bunny": true, "scene": "beach", "cam": "low_angle" },
            { "t": 22.8,  "duration": 3.8, "type": "number", "value": [3, 4], "expression": "happy", "action": "clap", "action2": "", "bunny": true, "scene": "classroom", "cam": "medium" },
            { "t": 26.6,  "duration": 3.9, "type": "number", "value": [3, 4], "expression": "laugh", "action": "clap", "action2": "dance", "bunny": true, "scene": "meadow_collage", "cam": "closeup" },

            // Reff 1
            { "t": 30.5,  "duration": 3.7, "type": "number", "value": [1, 2, 3, 4], "expression": "happy", "action": "step_march", "action2": "clap", "bunny": true, "scene": "park", "cam": "wide" },
            { "t": 34.2,  "duration": 3.8, "type": "number", "value": [5, 6, 7, 8], "expression": "laugh", "action": "bunny_hop", "action2": "spin_360", "bunny": true, "scene": "meadow_collage", "cam": "dutch_tilt" },
            { "t": 38.0,  "duration": 3.8, "type": "number", "value": [9, 10], "expression": "love", "action": "hands_high", "action2": "celebrate", "bunny": true, "scene": "space", "cam": "low_angle" },
            { "t": 41.8,  "duration": 4.2, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "laugh", "action": "celebrate", "action2": "dance", "bunny": true, "scene": "disco", "cam": "birds_eye" },

            // Interlude Musik Ceria
            { "t": 46.0,  "duration": 7.5, "type": "number", "value": [1, 3, 5, 7, 9], "expression": "happy", "action": "bunny_hop", "action2": "balloon", "bunny": true, "scene": "balloon", "cam": "tracking" },
            { "t": 53.5,  "duration": 8.0, "type": "number", "value": [2, 4, 6, 8, 10], "expression": "laugh", "action": "dance", "action2": "spin_360", "bunny": true, "scene": "disco", "cam": "whip_pan" },

            // Bait 2
            { "t": 61.5,  "duration": 3.8, "type": "number", "value": [5, 6], "expression": "surprised", "action": "bunny_hop", "action2": "", "bunny": true, "scene": "meadow_collage", "cam": "medium" },
            { "t": 65.3,  "duration": 3.8, "type": "number", "value": [5, 6], "expression": "laugh", "action": "bunny_hop", "action2": "hands_high", "bunny": true, "scene": "beach", "cam": "tracking" },
            { "t": 69.1,  "duration": 3.8, "type": "number", "value": [7, 8], "expression": "happy", "action": "spin_360", "action2": "dance", "bunny": true, "scene": "seesaw", "cam": "high_angle" },
            { "t": 72.9,  "duration": 3.9, "type": "number", "value": [7, 8], "expression": "love", "action": "smile", "action2": "wave", "bunny": true, "scene": "meadow_collage", "cam": "extreme_closeup" },

            // Reff 2
            { "t": 76.8,  "duration": 3.8, "type": "number", "value": [1, 2, 3, 4], "expression": "happy", "action": "clap", "action2": "swing_foot", "bunny": true, "scene": "park", "cam": "wide" },
            { "t": 80.6,  "duration": 3.7, "type": "number", "value": [5, 6, 7, 8], "expression": "laugh", "action": "bunny_hop", "action2": "spin_360", "bunny": true, "scene": "meadow_collage", "cam": "low_angle" },
            { "t": 84.3,  "duration": 3.8, "type": "number", "value": [9, 10], "expression": "love", "action": "hands_high", "action2": "celebrate", "bunny": true, "scene": "balloon", "cam": "medium" },
            { "t": 88.1,  "duration": 4.2, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "laugh", "action": "celebrate", "action2": "clap", "bunny": true, "scene": "meadow_collage", "cam": "orbit_sway" },

            // Interlude Musik 2
            { "t": 92.3,  "duration": 7.7, "type": "number", "value": [1, 2, 3, 4], "expression": "happy", "action": "bike_in", "action2": "wave", "bunny": true, "scene": "road", "cam": "tracking" },
            { "t": 100.0, "duration": 7.8, "type": "number", "value": [5, 6, 7, 8], "expression": "laugh", "action": "slide", "action2": "", "bunny": true, "scene": "slide", "cam": "wide" },

            // Bait 3
            { "t": 107.8, "duration": 3.8, "type": "number", "value": [9, 10], "expression": "happy", "action": "hands_high", "action2": "", "bunny": true, "scene": "classroom", "cam": "low_angle" },
            { "t": 111.6, "duration": 3.8, "type": "number", "value": [9, 10], "expression": "love", "action": "hands_high", "action2": "swing_foot", "bunny": true, "scene": "space", "cam": "closeup" },
            { "t": 115.4, "duration": 3.8, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "happy", "action": "talk", "action2": "step_march", "bunny": true, "scene": "meadow_collage", "cam": "wide" },
            { "t": 119.2, "duration": 3.9, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "laugh", "action": "dance", "action2": "clap", "bunny": true, "scene": "disco", "cam": "dutch_tilt" },

            // Penutup
            { "t": 123.1, "duration": 3.8, "type": "number", "value": [1, 2, 3, 4], "expression": "happy", "action": "step_march", "action2": "clap", "bunny": true, "scene": "beach", "cam": "medium" },
            { "t": 126.9, "duration": 3.8, "type": "number", "value": [5, 6, 7, 8], "expression": "laugh", "action": "bunny_hop", "action2": "spin_360", "bunny": true, "scene": "park", "cam": "low_angle" },
            { "t": 130.7, "duration": 3.8, "type": "number", "value": [9, 10], "expression": "love", "action": "hands_high", "action2": "celebrate", "bunny": true, "scene": "meadow_collage", "cam": "closeup" },
            { "t": 134.5, "duration": 4.5, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "laugh", "action": "celebrate", "action2": "balloon", "bunny": true, "scene": "balloon", "cam": "wide" },
            { "t": 139.0, "duration": 19.0, "type": "number", "value": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "expression": "love", "action": "wave", "action2": "dance", "bunny": true, "scene": "meadow_collage", "cam": "orbit_sway" }
        ];

        function loadSavedEvents() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY_EVENTS);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
                }
            } catch (e) {}
            return JSON.parse(JSON.stringify(DEFAULT_EVENT_MAP));
        }

        function loadSavedBeats() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY_BEATS);
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
                }
            } catch (e) {}
            return generateBeatsFromBpm(126, 158);
        }

        beats = loadSavedBeats();
        let eventMap = loadSavedEvents();

        const ALPHABET_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

        function resolveCharactersFromEventValue(val, sceneName) {
            const rawList = Array.isArray(val)
                ? val
                : (val === 'all'
                    ? [...Array.from({ length: 21 }, (_, k) => k), ...ALPHABET_CHARS]
                    : (sceneName === 'seesaw'
                        ? (() => {
                            const primary = Number(val);
                            if (isFinite(primary)) {
                                return [primary, primary >= 20 ? 19 : primary + 1];
                            }
                            return [val];
                        })()
                        : [val]));

            const resolved = [];
            const seen = new Set();
            rawList.forEach((item) => {
                if (typeof item === 'number' && isFinite(item) && item >= 0 && item <= 20) {
                    const key = `n:${item}`;
                    if (!seen.has(key)) {
                        seen.add(key);
                        resolved.push(item);
                    }
                } else if (typeof item === 'string') {
                    const trimmed = item.trim();
                    if (/^(20|1\d|[0-9])$/.test(trimmed)) {
                        const num = Number(trimmed);
                        const key = `n:${num}`;
                        if (!seen.has(key)) {
                            seen.add(key);
                            resolved.push(num);
                        }
                    } else if (/^[A-Za-z]$/.test(trimmed)) {
                        const up = trimmed.toUpperCase();
                        const key = `c:${up}`;
                        if (!seen.has(key)) {
                            seen.add(key);
                            resolved.push(up);
                        }
                    }
                }
            });

            return resolved.length > 0 ? resolved : [1];
        }
