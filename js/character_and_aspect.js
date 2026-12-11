const CharacterAndAspect = (() => {
    const PRESETS = {
        '16:9': { label: '16:9 (Landscape)', width: 1920, height: 1080 },
        '1:1':  { label: '1:1 (Square)',    width: 1080, height: 1080 },
        '9:16': { label: '9:16 (Reels)',    width: 1080, height: 1920 }
    };

    const state = {
        ratioKey: '16:9',
        // Offset global sementara (dipakai jika tidak terikat ke event mark tertentu)
        charOffsetsById: {},
        // Daftar hit-box per karakter: [{ id, x, y, w, h }, ...]
        characterHitBoxes: [],
        activeDragCharId: null,
        dragging: false,
        dragStart: { x: 0, y: 0 },
        originOffset: { x: 0, y: 0 },
        followCharInReels: true,
        // Callback eksternal untuk membaca/menyimpan offset per event mark
        externalOffsetReader: null,
        externalOffsetWriter: null,
        externalOffsetResetter: null
    };

    function setEventOffsetHandlers(handlers = {}) {
        state.externalOffsetReader = typeof handlers.getOffset === 'function' ? handlers.getOffset : null;
        state.externalOffsetWriter = typeof handlers.setOffset === 'function' ? handlers.setOffset : null;
        state.externalOffsetResetter = typeof handlers.resetOffsets === 'function' ? handlers.resetOffsets : null;
    }

    function getCanvasPoint(canvas, clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / Math.max(1, rect.width);
        const scaleY = canvas.height / Math.max(1, rect.height);
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    function syncPreviewContainerAspect(canvas, preset) {
        if (!canvas || !preset) return;
        const aspectCss = `${preset.width} / ${preset.height}`;
        canvas.style.aspectRatio = aspectCss;

        // Sesuaikan tinggi/rasio tampilan preview agar tidak terkunci di 16:9
        if (preset.height > preset.width) {
            // Mode portrait (9:16)
            canvas.style.width = 'auto';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'min(72vh, 720px)';
            canvas.style.maxHeight = '72vh';
            canvas.style.margin = '0 auto';
            canvas.style.display = 'block';
        } else if (preset.height === preset.width) {
            // Mode square (1:1)
            canvas.style.width = 'auto';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'min(66vh, 640px)';
            canvas.style.maxHeight = '66vh';
            canvas.style.margin = '0 auto';
            canvas.style.display = 'block';
        } else {
            // Mode landscape (16:9)
            canvas.style.width = '100%';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'auto';
            canvas.style.maxHeight = 'none';
            canvas.style.margin = '';
        }

        const wrapper = canvas.parentElement;
        if (wrapper && (wrapper.id === 'stageWrapper' || wrapper.classList.contains('stage-wrapper'))) {
            wrapper.style.display = 'flex';
            wrapper.style.justifyContent = 'center';
            wrapper.style.alignItems = 'center';
        }
    }

    function setAspectRatio(canvas, ratioKey, onAfterChange) {
        const preset = PRESETS[ratioKey];
        if (!preset || !canvas) return;

        state.ratioKey = ratioKey;
        canvas.width = preset.width;
        canvas.height = preset.height;
        syncPreviewContainerAspect(canvas, preset);

        if (window.EnvironmentCache && typeof window.EnvironmentCache.clear === 'function') {
            window.EnvironmentCache.clear();
        }

        if (typeof onAfterChange === 'function') {
            onAfterChange(preset);
        }
    }

    function getCharacterOffset(charId) {
        const key = String(charId);
        if (state.externalOffsetReader) {
            const ext = state.externalOffsetReader(key);
            if (ext && typeof ext === 'object') {
                return { x: Number(ext.x) || 0, y: Number(ext.y) || 0 };
            }
        }
        const local = state.charOffsetsById[key];
        return local ? { x: Number(local.x) || 0, y: Number(local.y) || 0 } : { x: 0, y: 0 };
    }

    function setCharacterOffset(charId, offset) {
        const key = String(charId);
        const clean = { x: Number(offset.x) || 0, y: Number(offset.y) || 0 };
        if (state.externalOffsetWriter) {
            state.externalOffsetWriter(key, clean);
        } else {
            state.charOffsetsById[key] = clean;
        }
    }

    function setCharacterHitBoxes(boxes) {
        state.characterHitBoxes = Array.isArray(boxes) ? boxes : [];
    }

    function setCharacterBounds(x, y, w, h, charId = 'default') {
        state.characterHitBoxes = [{ id: String(charId), x, y, w, h }];
    }

    function resetCharacterOffset(charId = null) {
        if (state.externalOffsetResetter) {
            state.externalOffsetResetter(charId);
        }
        if (charId !== null && charId !== undefined) {
            delete state.charOffsetsById[String(charId)];
        } else {
            state.charOffsetsById = {};
        }
    }

    function bindDrag(canvas, options = {}) {
        if (!canvas) return;

        canvas.addEventListener('pointerdown', (e) => {
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);
            // Cek dari karakter paling depan (urutan akhir array) ke belakang
            let hitBox = null;
            for (let i = state.characterHitBoxes.length - 1; i >= 0; i--) {
                const b = state.characterHitBoxes[i];
                if (
                    pt.x >= b.x &&
                    pt.x <= b.x + b.w &&
                    pt.y >= b.y &&
                    pt.y <= b.y + b.h
                ) {
                    hitBox = b;
                    break;
                }
            }

            if (hitBox) {
                state.dragging = true;
                state.activeDragCharId = String(hitBox.id);
                state.dragStart = pt;
                state.originOffset = getCharacterOffset(state.activeDragCharId);
                canvas.style.cursor = 'grabbing';
                canvas.setPointerCapture?.(e.pointerId);
                if (typeof options.onDragStart === 'function') {
                    options.onDragStart(state.activeDragCharId);
                }
            }
        });

        canvas.addEventListener('pointermove', (e) => {
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);

            if (!state.dragging) {
                const isHovering = state.characterHitBoxes.some(b =>
                    pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h
                );
                canvas.style.cursor = isHovering ? 'grab' : 'default';
                return;
            }

            const dx = pt.x - state.dragStart.x;
            const dy = pt.y - state.dragStart.y;

            // Kompensasi skala tampilan agar jarak geser mouse = jarak geser karakter di dunia
            const worldScale = Number(canvas.dataset.worldViewScale) || 1;
            const newOffset = {
                x: Number((state.originOffset.x + dx / worldScale).toFixed(1)),
                y: Number((state.originOffset.y + dy / worldScale).toFixed(1))
            };

            setCharacterOffset(state.activeDragCharId, newOffset);

            if (typeof options.onDragMove === 'function') {
                options.onDragMove(state.activeDragCharId, newOffset);
            }
        });

        const stopDrag = (e) => {
            if (!state.dragging) return;
            const finishedId = state.activeDragCharId;
            const finalOffset = getCharacterOffset(finishedId);
            state.dragging = false;
            state.activeDragCharId = null;
            canvas.style.cursor = 'grab';
            canvas.releasePointerCapture?.(e.pointerId);
            if (typeof options.onDragEnd === 'function') {
                options.onDragEnd(finishedId, finalOffset);
            }
        };

        canvas.addEventListener('pointerup', stopDrag);
        canvas.addEventListener('pointercancel', stopDrag);
    }

    return {
        PRESETS,
        state,
        setEventOffsetHandlers,
        setAspectRatio,
        syncPreviewContainerAspect,
        bindDrag,
        setCharacterHitBoxes,
        setCharacterBounds,
        getCharacterOffset,
        setCharacterOffset,
        resetCharacterOffset
    };
})();
