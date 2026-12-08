/**
         * =========================================================================
         * MAIN REQUESTANIMATIONFRAME LOOP
         * =========================================================================
         */
        let lastRenderedTime = -1;
        let lastRafPerf = performance.now();

        function rafLoop(nowPerf) {
            const dt = Math.min((nowPerf - lastRafPerf) / 1000, 0.1);
            lastRafPerf = nowPerf;

            if (isCurrentlyPlaying()) {
                let curr = getMasterTime();
                if (!TransportState.hasLoadedAudio) {
                    curr += dt * manualPlaybackRate;
                    TransportState.manualTime = curr;
                }

                if (
                    TransportState.loopABEnabled &&
                    TransportState.loopA !== null &&
                    TransportState.loopB !== null &&
                    TransportState.loopB > TransportState.loopA &&
                    curr >= TransportState.loopB
                ) {
                    setMasterTime(TransportState.loopA);
                    curr = TransportState.loopA;
                }

                if (curr >= getDuration()) {
                    setMasterTime(getDuration());
                    pauseAudio();
                    if (isRecordingVideo) stopVideoExport();
                } else {
                    const beatInfo = getBeatInfoAt(curr);
                    if (beatInfo.beatIndex !== lastSynthBeatIdx) {
                        lastSynthBeatIdx = beatInfo.beatIndex;
                        triggerSynthBeat(beatInfo.beatIndex);
                    }

                    if (curr !== lastRenderedTime) {
                        renderSceneAtTime(curr);
                        lastRenderedTime = curr;
                    }

                    if (isRecordingVideo) {
                        const pct = Math.min(100, Math.round((curr / getDuration()) * 100));
                        exportStatusBanner.textContent = `🔴 Merekam Video Super HD 1080p (${pct}%)... Klik tombol merah lagi untuk Stop & Simpan.`;
                    }
                }
            }

            requestAnimationFrame(rafLoop);
        }

        syncEditorsFromData();
        renderSceneAtTime(0);
        requestAnimationFrame(rafLoop);
