const CharacterAndAspect = (() => {
    const PRESETS = {
        '16:9': { label: '16:9 (Landscape)', width: 1920, height: 1080 },
        '1:1':  { label: '1:1 (Square)',    width: 1080, height: 1080 },
        '9:16': { label: '9:16 (Reels)',    width: 1080, height: 1920 }
    };

    const state = {
        ratioKey: '16:9',
        charOffsetsById: {},
        collageOffsetsById: {},
        textOffsetsById: {},
        // Hit-box item: { id, kind: 'char' | 'collage' | 'text', x, y, w, h }
        hitBoxes: [],
        activeDragItem: null, // { id, kind }
        dragging: false,
        dragStart: { x: 0, y: 0 },
        originOffset: { x: 0, y: 0 },
        followCharInReels: true,
        externalOffsetReader: null,
        externalOffsetWriter: null,
        externalOffsetResetter: null,
        externalCollageOffsetReader: null,
        externalCollageOffsetWriter: null,
        externalCollageOffsetResetter: null,
        externalTextOffsetReader: null,
        externalTextOffsetWriter: null,
        externalTextOffsetResetter: null
    };

    function setEventOffsetHandlers(handlers = {}) {
        state.externalOffsetReader = typeof handlers.getOffset === 'function' ? handlers.getOffset : null;
        state.externalOffsetWriter = typeof handlers.setOffset === 'function' ? handlers.setOffset : null;
        state.externalOffsetResetter = typeof handlers.resetOffsets === 'function' ? handlers.resetOffsets : null;

        state.externalCollageOffsetReader = typeof handlers.getCollageOffset === 'function' ? handlers.getCollageOffset : null;
        state.externalCollageOffsetWriter = typeof handlers.setCollageOffset === 'function' ? handlers.setCollageOffset : null;
        state.externalCollageOffsetResetter = typeof handlers.resetCollageOffsets === 'function' ? handlers.resetCollageOffsets : null;

        state.externalTextOffsetReader = typeof handlers.getTextOffset === 'function' ? handlers.getTextOffset : null;
        state.externalTextOffsetWriter = typeof handlers.setTextOffset === 'function' ? handlers.setTextOffset : null;
        state.externalTextOffsetResetter = typeof handlers.resetTextOffsets === 'function' ? handlers.resetTextOffsets : null;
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

        if (preset.height > preset.width) {
            canvas.style.width = 'auto';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'min(72vh, 720px)';
            canvas.style.maxHeight = '72vh';
            canvas.style.margin = '0 auto';
            canvas.style.display = 'block';
        } else if (preset.height === preset.width) {
            canvas.style.width = 'auto';
            canvas.style.maxWidth = '100%';
            canvas.style.height = 'min(66vh, 640px)';
            canvas.style.maxHeight = '66vh';
            canvas.style.margin = '0 auto';
            canvas.style.display = 'block';
        } else {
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

    function getCollageOffset(itemId) {
        const key = String(itemId);
        if (state.externalCollageOffsetReader) {
            const ext = state.externalCollageOffsetReader(key);
            if (ext && typeof ext === 'object') {
                return { x: Number(ext.x) || 0, y: Number(ext.y) || 0 };
            }
        }
        const local = state.collageOffsetsById[key];
        return local ? { x: Number(local.x) || 0, y: Number(local.y) || 0 } : { x: 0, y: 0 };
    }

    function setCollageOffset(itemId, offset) {
        const key = String(itemId);
        const clean = { x: Number(offset.x) || 0, y: Number(offset.y) || 0 };
        if (state.externalCollageOffsetWriter) {
            state.externalCollageOffsetWriter(key, clean);
        } else {
            state.collageOffsetsById[key] = clean;
        }
    }

    function getTextOffset(textId) {
        const key = String(textId);
        if (state.externalTextOffsetReader) {
            const ext = state.externalTextOffsetReader(key);
            if (ext && typeof ext === 'object') {
                return { x: Number(ext.x) || 0, y: Number(ext.y) || 0 };
            }
        }
        const local = state.textOffsetsById[key];
        return local ? { x: Number(local.x) || 0, y: Number(local.y) || 0 } : { x: 0, y: 0 };
    }

    function setTextOffset(textId, offset) {
        const key = String(textId);
        const clean = { x: Number(offset.x) || 0, y: Number(offset.y) || 0 };
        if (state.externalTextOffsetWriter) {
            state.externalTextOffsetWriter(key, clean);
        } else {
            state.textOffsetsById[key] = clean;
        }
    }

    function getItemOffset(item) {
        if (!item) return { x: 0, y: 0 };
        if (item.kind === 'collage') return getCollageOffset(item.id);
        if (item.kind === 'text') return getTextOffset(item.id);
        return getCharacterOffset(item.id);
    }

    function setItemOffset(item, offset) {
        if (!item) return;
        if (item.kind === 'collage') {
            setCollageOffset(item.id, offset);
        } else if (item.kind === 'text') {
            setTextOffset(item.id, offset);
        } else {
            setCharacterOffset(item.id, offset);
        }
    }

    function setHitBoxes(boxes) {
        state.hitBoxes = Array.isArray(boxes) ? boxes : [];
    }

    function setCharacterHitBoxes(boxes) {
        const charBoxes = (Array.isArray(boxes) ? boxes : []).map(b => ({
            id: String(b.id),
            kind: 'char',
            x: b.x,
            y: b.y,
            w: b.w,
            h: b.h
        }));
        const nonCharBoxes = state.hitBoxes.filter(b => b.kind !== 'char');
        state.hitBoxes = [...nonCharBoxes, ...charBoxes];
    }

    function setCollageHitBoxes(boxes) {
        const collageBoxes = (Array.isArray(boxes) ? boxes : []).map(b => ({
            id: String(b.id),
            kind: 'collage',
            x: b.x,
            y: b.y,
            w: b.w,
            h: b.h
        }));
        const nonCollageBoxes = state.hitBoxes.filter(b => b.kind !== 'collage');
        state.hitBoxes = [...nonCollageBoxes, ...collageBoxes];
    }

    function setCharacterBounds(x, y, w, h, charId = 'default') {
        setCharacterHitBoxes([{ id: String(charId), x, y, w, h }]);
    }

    function resetCharacterOffset(charId = null) {
        if (state.externalOffsetResetter) {
            state.externalOffsetResetter(charId);
        }
        if (state.externalCollageOffsetResetter) {
            state.externalCollageOffsetResetter(null);
        }
        if (state.externalTextOffsetResetter) {
            state.externalTextOffsetResetter(null);
        }
        if (charId !== null && charId !== undefined) {
            delete state.charOffsetsById[String(charId)];
        } else {
            state.charOffsetsById = {};
            state.collageOffsetsById = {};
            state.textOffsetsById = {};
        }
    }

    function bindDrag(canvas, options = {}) {
        if (!canvas) return;

        canvas.addEventListener('pointerdown', (e) => {
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);
            let hitBox = null;
            for (let i = state.hitBoxes.length - 1; i >= 0; i--) {
                const b = state.hitBoxes[i];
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
                state.activeDragItem = { id: String(hitBox.id), kind: hitBox.kind || 'char' };
                state.dragStart = pt;
                state.originOffset = getItemOffset(state.activeDragItem);
                canvas.style.cursor = 'grabbing';
                canvas.setPointerCapture?.(e.pointerId);
                if (typeof options.onDragStart === 'function') {
                    options.onDragStart(state.activeDragItem.id, state.activeDragItem.kind);
                }
            }
        });

        canvas.addEventListener('pointermove', (e) => {
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);

            if (!state.dragging || !state.activeDragItem) {
                const isHovering = state.hitBoxes.some(b =>
                    pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h
                );
                canvas.style.cursor = isHovering ? 'grab' : 'default';
                return;
            }

            const dx = pt.x - state.dragStart.x;
            const dy = pt.y - state.dragStart.y;
            const worldScale = Number(canvas.dataset.worldViewScale) || 1;
            const newOffset = {
                x: Number((state.originOffset.x + dx / worldScale).toFixed(1)),
                y: Number((state.originOffset.y + dy / worldScale).toFixed(1))
            };

            setItemOffset(state.activeDragItem, newOffset);

            if (typeof options.onDragMove === 'function') {
                options.onDragMove(state.activeDragItem.id, newOffset, state.activeDragItem.kind);
            }
        });

        const stopDrag = (e) => {
            if (!state.dragging || !state.activeDragItem) return;
            const finished = { ...state.activeDragItem };
            const finalOffset = getItemOffset(finished);
            state.dragging = false;
            state.activeDragItem = null;
            canvas.style.cursor = 'grab';
            canvas.releasePointerCapture?.(e.pointerId);
            if (typeof options.onDragEnd === 'function') {
                options.onDragEnd(finished.id, finalOffset, finished.kind);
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
        setHitBoxes,
        setCharacterHitBoxes,
        setCollageHitBoxes,
        setCharacterBounds,
        getCharacterOffset,
        setCharacterOffset,
        getCollageOffset,
        setCollageOffset,
        getTextOffset,
        setTextOffset,
        resetCharacterOffset
    };
})();
Menganalisis
