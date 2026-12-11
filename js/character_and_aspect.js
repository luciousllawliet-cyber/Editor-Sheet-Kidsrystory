const CharacterAndAspect = (() => {
    const PRESETS = {
        '16:9': { label: '16:9 (Landscape)', width: 1920, height: 1080 },
        '1:1':  { label: '1:1 (Square)',    width: 1080, height: 1080 },
        '9:16': { label: '9:16 (Reels)',    width: 1080, height: 1920 }
    };

    const state = {
        ratioKey: '16:9',
        // Posisi karakter relatif terhadap posisi aslinya
        charOffset: { x: 0, y: 0 },
        // Bounding box karakter terakhir (di ruang canvas tampil) untuk hit-test drag
        charBounds: { x: 0, y: 0, w: 180, h: 240 },
        dragging: false,
        dragStart: { x: 0, y: 0 },
        originOffset: { x: 0, y: 0 },
        // Opsional: fokus kamera horizontal saat 9:16 agar karakter tetap di tengah frame
        followCharInReels: true
    };

    function getCanvasPoint(canvas, clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / Math.max(1, rect.width);
        const scaleY = canvas.height / Math.max(1, rect.height);
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    function setAspectRatio(canvas, ratioKey, onAfterChange) {
        const preset = PRESETS[ratioKey];
        if (!preset || !canvas) return;

        state.ratioKey = ratioKey;
        canvas.width = preset.width;
        canvas.height = preset.height;

        // Jika punya EnvironmentCache dengan method clear, bersihkan cache yang bergantung ukuran layar
        if (window.EnvironmentCache && typeof window.EnvironmentCache.clear === 'function') {
            window.EnvironmentCache.clear();
        }

        if (typeof onAfterChange === 'function') {
            onAfterChange(preset);
        }
    }

    function bindDrag(canvas, options = {}) {
        if (!canvas) return;

        canvas.addEventListener('pointerdown', (e) => {
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);
            const b = state.charBounds;
            const hit =
                pt.x >= b.x &&
                pt.x <= b.x + b.w &&
                pt.y >= b.y &&
                pt.y <= b.y + b.h;

            if (hit) {
                state.dragging = true;
                state.dragStart = pt;
                state.originOffset = { ...state.charOffset };
                canvas.setPointerCapture?.(e.pointerId);
                if (typeof options.onDragStart === 'function') options.onDragStart();
            }
        });

        canvas.addEventListener('pointermove', (e) => {
            if (!state.dragging) return;
            const pt = getCanvasPoint(canvas, e.clientX, e.clientY);
            const dx = pt.x - state.dragStart.x;
            const dy = pt.y - state.dragStart.y;

            state.charOffset.x = state.originOffset.x + dx;
            state.charOffset.y = state.originOffset.y + dy;

            if (typeof options.onDragMove === 'function') {
                options.onDragMove({ ...state.charOffset });
            }
        });

        const stopDrag = (e) => {
            if (!state.dragging) return;
            state.dragging = false;
            canvas.releasePointerCapture?.(e.pointerId);
            if (typeof options.onDragEnd === 'function') {
                options.onDragEnd({ ...state.charOffset });
            }
        };

        canvas.addEventListener('pointerup', stopDrag);
        canvas.addEventListener('pointercancel', stopDrag);
    }

    function setCharacterBounds(x, y, w, h) {
        state.charBounds = { x, y, w, h };
    }

    function getCharacterOffset() {
        return { ...state.charOffset };
    }

    function resetCharacterOffset() {
        state.charOffset = { x: 0, y: 0 };
    }

    /**
     * Render scene dengan framing aman untuk 16:9, 1:1, dan 9:16 (Reels).
     * worldW & worldH adalah ukuran koordinat dasar scene (misalnya 1920x1080).
     * drawWorldFn(worldCtx) menggambar environment + karakter.
     */
    function renderFramed(ctx, canvas, worldW, worldH, drawWorldFn, charCenterWorldX = worldW * 0.5) {
        const outW = canvas.width;
        const outH = canvas.height;

        ctx.save();
        ctx.clearRect(0, 0, outW, outH);

        // Skala "cover" agar layar 9:16 penuh tanpa letterbox hitam
        const scale = Math.max(outW / worldW, outH / worldH);
        const scaledW = worldW * scale;
        const scaledH = worldH * scale;

        // Fokus horizontal: di 9:16, arahkan kamera ke karakter + offset drag
        const focusX = state.ratioKey === '9:16' && state.followCharInReels
            ? charCenterWorldX + state.charOffset.x
            : worldW * 0.5;

        let offsetX = (outW * 0.5) - (focusX * scale);
        // Batasi agar tidak menyingkap area kosong di kiri/kanan world
        const minOffsetX = Math.min(0, outW - scaledW);
        const maxOffsetX = 0;
        offsetX = Math.max(minOffsetX, Math.min(maxOffsetX, offsetX));

        const offsetY = (outH - scaledH) * 0.5;

        ctx.translate(offsetX, offsetY);
        ctx.scale(scale, scale);

        drawWorldFn(ctx);

        ctx.restore();
    }

    return {
        PRESETS,
        state,
        setAspectRatio,
        bindDrag,
        setCharacterBounds,
        getCharacterOffset,
        resetCharacterOffset,
        renderFramed
    };
})();
