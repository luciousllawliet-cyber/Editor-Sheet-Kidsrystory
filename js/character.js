/**
         * =========================================================================
         * (D) NUMBER & LETTER CHARACTER CLASS + COLLAGE BUNNY COMPANION
         * =========================================================================
         */
        const DIGIT_COLORS = [
            { fill: '#FF4757', light: '#FF8A95', dark: '#C81E32', cheek: '#FF9FF3' },
            { fill: '#FF7F11', light: '#FFB86C', dark: '#C95400', cheek: '#FF9FF3' },
            { fill: '#FFD000', light: '#FFF078', dark: '#D49B00', cheek: '#FF7675' },
            { fill: '#2ED573', light: '#88F7B5', dark: '#169C4C', cheek: '#FF9FF3' },
            { fill: '#1E90FF', light: '#7CC0FF', dark: '#0B5ED7', cheek: '#FF9FF3' },
            { fill: '#9B51E0', light: '#CFA3FF', dark: '#6A25B0', cheek: '#FF9FF3' },
            { fill: '#FF5E9C', light: '#FFA6CA', dark: '#C92A68', cheek: '#FFEAA7' },
            { fill: '#00C2FF', light: '#85E4FF', dark: '#0087B8', cheek: '#FF9FF3' },
            { fill: '#00D2A8', light: '#7BF7DC', dark: '#009677', cheek: '#FF9FF3' },
            { fill: '#FF4DCA', light: '#FFA3E4', dark: '#C41D92', cheek: '#FFEAA7' },
            { fill: '#FF6B6B', light: '#FFAAAA', dark: '#C92A2A', cheek: '#FFEAA7' }
        ];

        // Karakter Pendamping: Kelinci Lincah Melompat bergaya Paper-Cut Collage
        const CollageBunny = {
            draw(ctx, x, y, t, hopPhase, scale = 1, facing = 1) {
                const arc = Math.abs(Math.sin(hopPhase * Math.PI));
                const by = y - arc * 145;
                const tilt = Math.cos(hopPhase * Math.PI) * 0.28 * facing;
                const stretchY = 1 + arc * 0.14;
                const stretchX = 1 - arc * 0.08;

                ctx.save();
                ctx.translate(x, by);
                ctx.scale(facing * scale * stretchX, scale * stretchY);
                ctx.rotate(tilt);

                // Bayangan lembut di tanah
                ctx.save();
                ctx.translate(0, arc * 145 + 78);
                ctx.fillStyle = 'rgba(30, 41, 59, 0.18)';
                ctx.beginPath();
                ctx.ellipse(0, 0, 78 * (1 - arc * 0.35), 14, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 4;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';

                // Ekor bulat biru pastel
                ctx.fillStyle = '#56B4D3';
                ctx.beginPath();
                ctx.arc(-88, -10, 22, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // Kaki belakang melompat
                ctx.save();
                ctx.translate(-52, 22);
                ctx.rotate(0.45 - arc * 0.65);
                ctx.fillStyle = '#1D7896';
                ctx.beginPath();
                ctx.roundRect(-18, -12, 34, 62, 16);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#F38A2E';
                ctx.beginPath();
                ctx.ellipse(-6, 52, 20, 11, -0.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();

                // Kaki belakang kedua
                ctx.save();
                ctx.translate(-35, 25);
                ctx.rotate(0.65 - arc * 0.8);
                ctx.fillStyle = '#F7C948';
                ctx.beginPath();
                ctx.roundRect(-16, -10, 32, 58, 15);
                ctx.fill();
                ctx.stroke();
                ctx.restore();

                // Badan kelinci patchwork warna-warni
                ctx.fillStyle = '#F7C948';
                ctx.beginPath();
                ctx.ellipse(-12, 4, 72, 46, -0.12, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.save();
                ctx.beginPath();
                ctx.ellipse(-12, 4, 70, 44, -0.12, 0, Math.PI * 2);
                ctx.clip();

                ctx.fillStyle = '#1D7896';
                ctx.beginPath();
                ctx.arc(-20, -34, 34, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#88C438';
                ctx.beginPath();
                ctx.arc(-20, -34, 18, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#F38A2E';
                ctx.beginPath();
                ctx.arc(36, -18, 28, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                // Kaki depan menjulur lincah
                ctx.save();
                ctx.translate(46, 16);
                ctx.rotate(-0.45 - arc * 0.45);
                ctx.fillStyle = '#56B4D3';
                ctx.beginPath();
                ctx.roundRect(-10, -12, 58, 24, 12);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#F7C948';
                ctx.beginPath();
                ctx.ellipse(48, 0, 14, 11, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.restore();

                // Telinga panjang collage
                const earWiggle = Math.sin(t * 10) * 0.12;
                ctx.save();
                ctx.translate(22, -55);
                ctx.rotate(-0.45 + earWiggle);
                ctx.fillStyle = '#56B4D3';
                ctx.beginPath();
                ctx.ellipse(-12, -46, 17, 48, -0.15, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#F7C948';
                ctx.beginPath();
                ctx.ellipse(8, -42, 16, 44, 0.18, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#F38A2E';
                ctx.beginPath();
                ctx.ellipse(8, -38, 8, 28, 0.18, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();

                // Kepala bulat cerah
                ctx.fillStyle = '#FFE58F';
                ctx.beginPath();
                ctx.arc(52, -32, 38, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                // Pipi oranye bulat
                ctx.fillStyle = '#F38A2E';
                ctx.beginPath();
                ctx.arc(58, -18, 12, 0, Math.PI * 2);
                ctx.fill();

                // Mata melengkung senang & senyum kelinci
                ctx.strokeStyle = '#1D7896';
                ctx.lineWidth = 4.5;
                ctx.beginPath();
                ctx.arc(46, -38, 10, Math.PI * 1.15, Math.PI * 1.85);
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(72, -22, 11, Math.PI * 0.1, Math.PI * 0.85);
                ctx.stroke();

                // Hidung segitiga oranye
                ctx.fillStyle = '#EC524B';
                ctx.beginPath();
                ctx.moveTo(86, -28);
                ctx.lineTo(78, -32);
                ctx.lineTo(80, -22);
                ctx.closePath();
                ctx.fill();

                ctx.restore();
            }
            
        };

        // Karakter Pendamping: Gajah Ceria Berjalan Bergaya Paper-Cut Collage
const CollageElephant = {
    draw(ctx, x, y, t, walkPhase, scale = 1, facing = 1) {
        const step = Math.sin(walkPhase * Math.PI * 2);
        const oppStep = Math.sin((walkPhase + 0.5) * Math.PI * 2);
        const bobY = Math.abs(Math.cos(walkPhase * Math.PI * 2)) * 8;
        const trunkSwing = Math.sin(t * 3.2) * 0.09;
        const earFlap = Math.sin(t * 3.4) * 0.07;

        ctx.save();
        ctx.translate(x, y - bobY);
        ctx.scale(facing * scale, scale);

        // Bayangan
        ctx.save();
        ctx.translate(0, bobY + 92);
        ctx.fillStyle = 'rgba(30, 41, 59, 0.18)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 105, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        // Ekor
        ctx.save();
        ctx.translate(-92, -18);
        ctx.rotate(Math.sin(t * 4.5) * 0.12);

        ctx.strokeStyle = '#3B6BA5';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-24, 12, -20, 42);
        ctx.stroke();

        ctx.fillStyle = '#6A4C93';
        ctx.beginPath();
        ctx.ellipse(-20, 48, 8, 14, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Fungsi kaki
        const drawLeg = (lx, ly, angle, baseColor, patchColor) => {
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(angle);

            ctx.fillStyle = baseColor;
            ctx.beginPath();
            ctx.roundRect(-20, 0, 40, 74, [10, 10, 14, 14]);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.beginPath();
            ctx.roundRect(-17, 3, 34, 68, [8, 8, 12, 12]);
            ctx.clip();

            ctx.fillStyle = patchColor;
            ctx.beginPath();
            ctx.arc(-4, 34, 21, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Kuku
            ctx.fillStyle = '#F38A2E';
            ctx.beginPath();
            ctx.arc(-10, 68, 7, 0, Math.PI * 2);
            ctx.arc(4, 70, 6, 0, Math.PI * 2);
            ctx.arc(15, 67, 5, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        };

        // Kaki belakang
        drawLeg(-62, 22, oppStep * 0.2, '#2B4C7E', '#F38A2E');
        drawLeg(-38, 24, step * 0.22, '#3B6BA5', '#6A4C93');

        // Badan besar
        ctx.fillStyle = '#3B6BA5';
        ctx.beginPath();
        ctx.moveTo(-96, 22);
        ctx.bezierCurveTo(-104, -58, -14, -88, 66, -62);
        ctx.bezierCurveTo(112, -46, 118, 16, 76, 32);
        ctx.lineTo(-70, 32);
        ctx.quadraticCurveTo(-94, 32, -96, 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Punggung lebih tinggi
        ctx.fillStyle = '#2B4C7E';
        ctx.beginPath();
        ctx.ellipse(-16, -50, 78, 34, -0.12, 0, Math.PI * 2);
        ctx.fill();

        // Motif collage sederhana
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-94, 20);
        ctx.bezierCurveTo(-102, -56, -14, -86, 64, -60);
        ctx.bezierCurveTo(110, -44, 116, 14, 74, 30);
        ctx.lineTo(-68, 30);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = 'rgba(106, 76, 147, 0.75)';
        ctx.beginPath();
        ctx.arc(-48, -18, 44, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(232, 93, 63, 0.75)';
        ctx.beginPath();
        ctx.arc(-68, -54, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(243, 138, 46, 0.75)';
        ctx.beginPath();
        ctx.arc(28, -8, 17, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Kepala
        ctx.fillStyle = '#3B6BA5';
        ctx.beginPath();
        ctx.ellipse(78, -34, 56, 52, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Telinga besar
        ctx.save();
        ctx.translate(42, -44);
        ctx.rotate(earFlap);

        ctx.fillStyle = '#E85D3F';
        ctx.beginPath();
        ctx.moveTo(8, -30);
        ctx.bezierCurveTo(-48, -44, -68, 22, -34, 58);
        ctx.bezierCurveTo(-8, 78, 22, 48, 16, 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(8, -28);
        ctx.bezierCurveTo(-46, -42, -66, 22, -32, 56);
        ctx.bezierCurveTo(-8, 76, 20, 46, 14, 4);
        ctx.closePath();
        ctx.clip();

        ctx.fillStyle = '#6A4C93';
        ctx.beginPath();
        ctx.arc(-28, 22, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#56B4D3';
        ctx.beginPath();
        ctx.arc(-6, 34, 19, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FCD34D';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-4, -8);
        ctx.lineTo(-36, -14);
        ctx.moveTo(-4, 2);
        ctx.lineTo(-40, 2);
        ctx.moveTo(-4, 12);
        ctx.lineTo(-36, 20);
        ctx.stroke();

        ctx.restore();
        ctx.restore();

        // Belalai: turun lalu melengkung ke depan
        ctx.save();
        ctx.translate(112, -18);
        ctx.rotate(trunkSwing);

        ctx.fillStyle = '#3B6BA5';
        ctx.beginPath();
        ctx.moveTo(-14, -18);
        ctx.bezierCurveTo(28, -20, 44, 18, 34, 58);
        ctx.bezierCurveTo(28, 82, 4, 92, -12, 78);
        ctx.bezierCurveTo(-26, 66, -18, 48, -2, 44);
        ctx.bezierCurveTo(10, 40, 12, 24, 2, 14);
        ctx.bezierCurveTo(-8, 4, -18, 0, -14, -18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Garis belalai
        ctx.strokeStyle = '#F38A2E';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(4, -4);
        ctx.lineTo(18, -2);
        ctx.moveTo(8, 12);
        ctx.lineTo(24, 14);
        ctx.moveTo(8, 30);
        ctx.lineTo(24, 34);
        ctx.moveTo(4, 48);
        ctx.lineTo(18, 56);
        ctx.stroke();

        ctx.restore();

        // Gading pendek
        ctx.fillStyle = '#FFFDF7';
        ctx.beginPath();
        ctx.moveTo(74, 2);
        ctx.quadraticCurveTo(104, 10, 114, -8);
        ctx.quadraticCurveTo(98, 20, 70, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Kaki depan
        drawLeg(34, 26, step * 0.24, '#3B6BA5', '#F38A2E');
        drawLeg(62, 24, oppStep * 0.22, '#2B4C7E', '#8C52FF');

        // Mata
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(94, -44, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(97, -44, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(99, -47, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Pipi
        ctx.fillStyle = 'rgba(244, 114, 182, 0.45)';
        ctx.beginPath();
        ctx.arc(92, -18, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
};


        const CollageTiger = {
    OUTLINE:      '#3A1608', // Cokelat tua hampir hitam
    ORANGE:       '#FF9226', // Oranye utama
    ORANGE_DARK:  '#E06F12', // Oranye bayangan (punggung, kaki jauh)
    ORANGE_LIGHT: '#FFB85C', // Oranye terang (sisi bawah badan)
    CREAM:        '#FFF3DA', // Perut, moncong, pipi, telapak
    STRIPE:       '#5A220E', // Loreng cokelat tua
    PINK:         '#EE7A6E', // Telinga bagian dalam
    NOSE:         '#D95D52', // Hidung
    TONGUE:       '#F0707A', // Lidah
    EYE_AMBER:    '#F5A82E', // Iris mata ala harimau asli
    WHITE:        '#FFFFFF',
    FOOT_OFFSET:  82,        // Jarak y ke telapak kaki saat berdiri di tanah

    // ------------------------------------------------------------------
    // Helper dasar
    // ------------------------------------------------------------------

    // Gambar bentuk dengan fill + outline (stroke hanya jika lw > 0)
    _draw(ctx, pathFn, fill, lw = 3.5, strokeCol = null) {
        const T = CollageTiger;
        ctx.beginPath();
        pathFn();
        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
        }
        if (lw > 0) {
            ctx.lineWidth = lw;
            ctx.strokeStyle = strokeCol || T.OUTLINE;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    },

    // Gabungan beberapa bentuk dengan satu outline luar (tanpa garis di dalam)
    _union(ctx, pathFns, fill, lw = 2.8) {
        const T = CollageTiger;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = T.OUTLINE;
        ctx.lineWidth = lw * 2;
        for (const fn of pathFns) { ctx.beginPath(); fn(); ctx.stroke(); }
        ctx.fillStyle = fill;
        for (const fn of pathFns) { ctx.beginPath(); fn(); ctx.fill(); }
    },

    // Loreng meruncing: lebar w di (x1,y1), lancip di (x2,y2). Pakai ctx.fillStyle saat ini.
    _taper(ctx, x1, y1, x2, y2, w) {
        const dx = x2 - x1, dy = y2 - y1;
        const L = Math.hypot(dx, dy) || 1;
        const nx = -dy / L, ny = dx / L;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        ctx.beginPath();
        ctx.moveTo(x1 + nx * w / 2, y1 + ny * w / 2);
        ctx.quadraticCurveTo(mx + nx * w * 0.6, my + ny * w * 0.6, x2, y2);
        ctx.quadraticCurveTo(mx - nx * w * 0.6, my - ny * w * 0.6, x1 - nx * w / 2, y1 - ny * w / 2);
        ctx.closePath();
        ctx.fill();
    },

    // ------------------------------------------------------------------
    // Fungsi utama
    // ------------------------------------------------------------------
    draw(ctx, x, y, t = 0, hopPhase = 0, scale = 1, facing = 1) {
        const T = CollageTiger;
        const S = scale;
        // Dibalik (flip): facing >= 0 menghadap kiri (-1), facing < 0 menghadap kanan (+1)
        const dir = facing >= 0 ? -1 : 1;

        // --- Fisika lompatan, gait langkah & animasi ---
        const p = hopPhase - Math.floor(hopPhase);
        const arc = Math.abs(Math.sin(hopPhase * Math.PI));   // 0 di tanah, 1 di puncak
        const lift = arc * 42;
        const footY = y + T.FOOT_OFFSET * S;
        const stridePhase = hopPhase * Math.PI * 2;          // fase langkah 4 kaki
        const walkBob = Math.abs(Math.sin(stridePhase * 0.5)) * 2.2;
        const breathe = Math.sin(t * 2.5) * 1.4;
        const bodyTilt = -Math.cos(p * Math.PI) * 0.12 * Math.min(1, arc / 0.25) + Math.cos(stridePhase) * 0.03;

        const tailWag = Math.sin(t * 3.2 + stridePhase * 0.4) * 0.16;
        const earTwitch = Math.sin(t * 4.0) * 0.06;
        const headNod = Math.sin(t * 2.5 + 0.5) * 0.04 - arc * 0.06 + Math.sin(stridePhase - 0.5) * 0.035;
        const blink = (t % 3.5) < 0.15;

        // Bayangan di tanah
        ctx.save();
        ctx.fillStyle = `rgba(62, 26, 11, ${(0.18 * (1 - arc * 0.45)).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(x, footY + 3 * S, 58 * S * (1 - arc * 0.25), 8.5 * S * (1 - arc * 0.25), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Transformasi utama
        ctx.save();
        ctx.translate(x, footY - lift * S);
        ctx.scale(dir * S, S);
        ctx.translate(0, -T.FOOT_OFFSET);

        const by = breathe * 0.4 + walkBob * 0.35;

        // 1. Ekor
        T._drawTail(ctx, 50, -8 + breathe * 0.5, tailWag);

        // 2. Kaki jauh (lebih gelap, di belakang badan) - fase bergantian
        T._drawLeg(ctx, 14, 22 + by, true, true, arc, stridePhase);
        T._drawLeg(ctx, -14, 24 + by, false, true, arc, stridePhase + Math.PI);

        // 3. Badan
        ctx.save();
        ctx.translate(0, breathe + walkBob * 0.4);
        ctx.rotate(bodyTilt);
        T._drawBody(ctx);
        ctx.restore();

        // 4. Kaki dekat (di depan badan) - fase offset agar langkah 4 kaki terasa hidup
        T._drawLeg(ctx, 36, 22 + by, true, false, arc, stridePhase + Math.PI * 0.5);
        T._drawLeg(ctx, -32, 24 + by, false, false, arc, stridePhase + Math.PI * 1.5);

        // 5. Kepala
        T._drawHead(ctx, -26, -42 + breathe * 0.8 + walkBob * 0.35 - arc * 3, blink, earTwitch, headNod, arc);

        ctx.restore();
    },

    // ------------------------------------------------------------------
    // Badan
    // ------------------------------------------------------------------
    _bodyPath(ctx) {
        ctx.moveTo(-30, -32);
        ctx.bezierCurveTo(-12, -46, 30, -46, 48, -30);   // punggung
        ctx.bezierCurveTo(64, -18, 66, 14, 54, 32);      // pantat
        ctx.bezierCurveTo(48, 46, 26, 48, 8, 46);        // perut belakang
        ctx.bezierCurveTo(-14, 46, -34, 46, -44, 28);    // perut depan
        ctx.bezierCurveTo(-52, 12, -48, -12, -40, -24);  // dada
        ctx.bezierCurveTo(-38, -28, -34, -30, -30, -32);
        ctx.closePath();
    },

    _drawBody(ctx) {
        const T = CollageTiger;

        const g = ctx.createLinearGradient(0, -46, 0, 48);
        g.addColorStop(0, T.ORANGE_DARK);
        g.addColorStop(0.35, T.ORANGE);
        g.addColorStop(1, T.ORANGE_LIGHT);
        ctx.beginPath();
        T._bodyPath(ctx);
        ctx.fillStyle = g;
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        T._bodyPath(ctx);
        ctx.clip();

        ctx.fillStyle = T.CREAM;
        ctx.beginPath();
        ctx.ellipse(4, 48, 54, 17, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = T.STRIPE;
        T._taper(ctx, -24, -46, -28, -16, 9);
        T._taper(ctx, -12, -46, -15, -8, 10);
        T._taper(ctx, 0, -46, -2, -4, 11);
        T._taper(ctx, 12, -46, 12, -2, 11);
        T._taper(ctx, 24, -46, 27, -4, 11);
        T._taper(ctx, 36, -44, 42, -6, 11);
        T._taper(ctx, 47, -38, 55, -2, 10);
        T._taper(ctx, 58, -24, 60, 4, 8);
        T._taper(ctx, -8, 40, -6, 22, 7);
        T._taper(ctx, 8, 42, 10, 24, 7);
        T._taper(ctx, 24, 42, 28, 24, 7);
        T._taper(ctx, 40, 38, 46, 22, 7);
        T._taper(ctx, -40, -14, -26, -6, 7);
        T._taper(ctx, -42, 4, -28, 8, 6);
        ctx.restore();

        ctx.beginPath();
        T._bodyPath(ctx);
        ctx.lineWidth = 3.8;
        ctx.strokeStyle = T.OUTLINE;
        ctx.lineJoin = 'round';
        ctx.stroke();
    },

    // ------------------------------------------------------------------
    // Kaki: 2 segmen (paha/lengan atas + betis/lengan bawah) + telapak
    // Mengayun & menekuk mengikuti fase langkah (phase) dan lompatan (arc)
    // ------------------------------------------------------------------
    _drawLeg(ctx, hx, hy, isBack, isFar, arc, phase) {
        const T = CollageTiger;
        const total = T.FOOT_OFFSET - hy;
        const L1 = isBack ? 27 : 25;
        const L2 = total - L1;
        const k = isFar ? 0.88 : 1.0;

        const swing = Math.sin(phase);
        const liftCycle = Math.max(0, Math.cos(phase));
        const strideAmp = (0.48 + 0.35 * arc) * k;

        const upRot = (isBack ? -swing : swing) * strideAmp + (isBack ? -0.25 : 0.35) * arc * k;
        const kneeFlex = liftCycle * 0.42 * k + arc * (isBack ? 0.55 : 0.65) * k;
        const loRot = isBack ? (kneeFlex - swing * 0.15) : (-kneeFlex - swing * 0.15);

        const col = isFar ? T.ORANGE_DARK : T.ORANGE;

        const upperPath = isBack
            ? () => {
                ctx.moveTo(-15, -14);
                ctx.bezierCurveTo(-28, -2, -22, L1 - 8, -9.5, L1 + 2);
                ctx.lineTo(9.5, L1 + 2);
                ctx.bezierCurveTo(22, L1 - 8, 26, -2, 15, -14);
                ctx.bezierCurveTo(6, -22, -6, -22, -15, -14);
                ctx.closePath();
            }
            : () => {
                ctx.moveTo(-13, -10);
                ctx.bezierCurveTo(-15, 4, -11, L1 - 10, -9.5, L1 + 2);
                ctx.lineTo(9.5, L1 + 2);
                ctx.bezierCurveTo(11, L1 - 10, 15, 4, 13, -10);
                ctx.bezierCurveTo(6, -16, -6, -16, -13, -10);
                ctx.closePath();
            };

        const lowerPath = () => {
            ctx.moveTo(-8, -4);
            ctx.bezierCurveTo(-8.5, 8, -9.5, L2 - 20, -10.5, L2 - 10);
            ctx.lineTo(10.5, L2 - 10);
            ctx.bezierCurveTo(9.5, L2 - 20, 8.5, 8, 8, -4);
            ctx.closePath();
        };

        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(upRot);

        T._draw(ctx, upperPath, col, 3.6);
        ctx.save();
        ctx.beginPath(); upperPath(); ctx.clip();
        ctx.fillStyle = T.STRIPE;
        if (isBack) {
            T._taper(ctx, -26, -6, -9, -1, 8);
            T._taper(ctx, -24, 8, -9, 11, 7);
            T._taper(ctx, 26, -4, 10, 1, 8);
            T._taper(ctx, 24, 10, 10, 13, 7);
        } else {
            T._taper(ctx, -15, 0, -3, 3, 6);
            T._taper(ctx, -13, 11, -3, 13, 5);
            T._taper(ctx, 15, 6, 4, 9, 6);
        }
        ctx.restore();

        ctx.save();
        ctx.translate(0, L1);
        ctx.rotate(loRot);

        T._draw(ctx, lowerPath, col, 3.6);
        ctx.save();
        ctx.beginPath(); lowerPath(); ctx.clip();
        ctx.fillStyle = T.STRIPE;
        T._taper(ctx, -11, 6, -2, 8, 5);
        T._taper(ctx, 11, 14, 2, 16, 5);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(0, 0, 7.6, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();

        const pawY = L2 - 7;
        T._draw(ctx, () => { ctx.ellipse(-1.5, pawY, 12.5, 7, 0, 0, Math.PI * 2); }, T.CREAM, 3.4);
        ctx.lineWidth = 1.9;
        ctx.strokeStyle = T.OUTLINE;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-6.5, pawY + 6); ctx.lineTo(-6.5, pawY + 0.5);
        ctx.moveTo(-1.5, pawY + 6.8); ctx.lineTo(-1.5, pawY + 1);
        ctx.moveTo(3.5, pawY + 6); ctx.lineTo(3.5, pawY + 0.5);
        ctx.stroke();

        ctx.restore(); // segmen bawah
        ctx.restore(); // pangkal kaki
    },

    // ------------------------------------------------------------------
    // Ekor: tebal, melengkung, bercincin loreng, ujung gelap
    // ------------------------------------------------------------------
    _drawTail(ctx, x, y, wag) {
        const T = CollageTiger;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(wag);

        const P0 = [0, 0], P1 = [26, 4], P2 = [52, -26], P3 = [38, -60];
        const pt = (t) => {
            const u = 1 - t;
            return [
                u*u*u*P0[0] + 3*u*u*t*P1[0] + 3*u*t*t*P2[0] + t*t*t*P3[0],
                u*u*u*P0[1] + 3*u*u*t*P1[1] + 3*u*t*t*P2[1] + t*t*t*P3[1]
            ];
        };
        const tan = (t) => {
            const u = 1 - t;
            return [
                3*u*u*(P1[0]-P0[0]) + 6*u*t*(P2[0]-P1[0]) + 3*t*t*(P3[0]-P2[0]),
                3*u*u*(P1[1]-P0[1]) + 6*u*t*(P2[1]-P1[1]) + 3*t*t*(P3[1]-P2[1])
            ];
        };
        const curve = () => {
            ctx.beginPath();
            ctx.moveTo(P0[0], P0[1]);
            ctx.bezierCurveTo(P1[0], P1[1], P2[0], P2[1], P3[0], P3[1]);
        };

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        curve(); ctx.strokeStyle = T.OUTLINE; ctx.lineWidth = 19; ctx.stroke();
        curve(); ctx.strokeStyle = T.ORANGE;  ctx.lineWidth = 13; ctx.stroke();

        const a = pt(0.86), b = pt(1);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle = T.STRIPE; ctx.lineWidth = 13; ctx.stroke();

        ctx.strokeStyle = T.STRIPE;
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'butt';
        for (const tt of [0.2, 0.35, 0.5, 0.65, 0.78]) {
            const c = pt(tt), d = tan(tt);
            const L = Math.hypot(d[0], d[1]) || 1;
            const nx = -d[1] / L * 6.4, ny = d[0] / L * 6.4;
            ctx.beginPath();
            ctx.moveTo(c[0] - nx, c[1] - ny);
            ctx.lineTo(c[0] + nx, c[1] + ny);
            ctx.stroke();
        }

        ctx.restore();
    },

    // ------------------------------------------------------------------
    // Kepala
    // ------------------------------------------------------------------
    _drawHead(ctx, cx, cy, blink, earTwitch, headNod, arc) {
        const T = CollageTiger;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(headNod);

        T._drawEar(ctx, -33, -26, -0.5 + earTwitch);
        T._drawEar(ctx, 33, -26, 0.5 - earTwitch);

        const headPath = () => { ctx.ellipse(0, 0, 47, 41, 0, 0, Math.PI * 2); };
        const hg = ctx.createRadialGradient(0, -10, 6, 0, 0, 52);
        hg.addColorStop(0, T.ORANGE_LIGHT);
        hg.addColorStop(0.6, T.ORANGE);
        hg.addColorStop(1, T.ORANGE_DARK);
        T._draw(ctx, headPath, hg, 3.8);

        ctx.save();
        ctx.beginPath(); headPath(); ctx.clip();
        ctx.fillStyle = T.STRIPE;
        T._taper(ctx, 0, -44, 0, -18, 7);
        T._taper(ctx, -12, -43, -9, -22, 6);
        T._taper(ctx, 12, -43, 9, -22, 6);
        T._taper(ctx, -24, -38, -19, -20, 5.5);
        T._taper(ctx, 24, -38, 19, -20, 5.5);
        T._taper(ctx, -47, -16, -34, -10, 6);
        T._taper(ctx, 47, -16, 34, -10, 6);
        ctx.restore();

        T._draw(ctx, () => {
            ctx.moveTo(-36, -6);
            ctx.lineTo(-56, -2); ctx.lineTo(-45, 6);
            ctx.lineTo(-58, 15); ctx.lineTo(-42, 19);
            ctx.lineTo(-47, 31); ctx.lineTo(-30, 28);
            ctx.lineTo(-22, 20); ctx.lineTo(-30, 0);
            ctx.closePath();
        }, T.CREAM, 3.0);
        T._draw(ctx, () => {
            ctx.moveTo(36, -6);
            ctx.lineTo(56, -2); ctx.lineTo(45, 6);
            ctx.lineTo(58, 15); ctx.lineTo(42, 19);
            ctx.lineTo(47, 31); ctx.lineTo(30, 28);
            ctx.lineTo(22, 20); ctx.lineTo(30, 0);
            ctx.closePath();
        }, T.CREAM, 3.0);

        ctx.fillStyle = T.STRIPE;
        T._taper(ctx, -56, 3, -40, 7, 5);
        T._taper(ctx, -55, 15, -40, 15, 4.5);
        T._taper(ctx, 56, 3, 40, 7, 5);
        T._taper(ctx, 55, 15, 40, 15, 4.5);

        ctx.fillStyle = 'rgba(240, 109, 95, 0.35)';
        ctx.beginPath(); ctx.ellipse(-31, 10, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(31, 10, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();

        T._union(ctx, [
            () => { ctx.ellipse(-12, 15, 14, 11, 0, 0, Math.PI * 2); },
            () => { ctx.ellipse(12, 15, 14, 11, 0, 0, Math.PI * 2); },
            () => { ctx.ellipse(0, 10, 10, 9, 0, 0, Math.PI * 2); },
            () => { ctx.ellipse(0, 28, 13, 8.5, 0, 0, Math.PI * 2); }
        ], T.CREAM, 2.8);

        T._draw(ctx, () => {
            ctx.moveTo(-7, 5);
            ctx.quadraticCurveTo(0, 1, 7, 5);
            ctx.quadraticCurveTo(4.5, 12, 0, 13);
            ctx.quadraticCurveTo(-4.5, 12, -7, 5);
            ctx.closePath();
        }, T.NOSE, 2.4);
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.ellipse(-2, 5.8, 2.6, 1.3, -0.2, 0, Math.PI * 2); ctx.fill();

        const depth = 6 + arc * 6;
        const mouthPath = () => {
            ctx.moveTo(-10, 19);
            ctx.quadraticCurveTo(-5, 22.5, 0, 18.5);
            ctx.quadraticCurveTo(5, 22.5, 10, 19);
            ctx.quadraticCurveTo(8, 19 + depth, 0, 19 + depth);
            ctx.quadraticCurveTo(-8, 19 + depth, -10, 19);
            ctx.closePath();
        };
        T._draw(ctx, mouthPath, T.OUTLINE, 2.2);
        ctx.save();
        ctx.beginPath(); mouthPath(); ctx.clip();
        ctx.fillStyle = T.TONGUE;
        ctx.beginPath(); ctx.ellipse(0, 19 + depth, 5.8, 4.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.lineWidth = 2;
        ctx.strokeStyle = T.OUTLINE;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 13); ctx.lineTo(0, 18.5); ctx.stroke();

        ctx.fillStyle = T.OUTLINE;
        for (const [dx, dy] of [[16, 9], [21, 13], [15, 15]]) {
            ctx.beginPath(); ctx.arc(-dx, dy, 1.1, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(dx, dy, 1.1, 0, Math.PI * 2); ctx.fill();
        }

        ctx.fillStyle = T.CREAM;
        ctx.beginPath(); ctx.ellipse(-17.5, -17, 7.5, 4.2, -0.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(17.5, -17, 7.5, 4.2, 0.2, 0, Math.PI * 2); ctx.fill();

        T._drawEye(ctx, -17.5, -3, blink, -1);
        T._drawEye(ctx, 17.5, -3, blink, 1);

        ctx.lineWidth = 1.6;
        ctx.strokeStyle = T.OUTLINE;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-22, 16); ctx.quadraticCurveTo(-34, 11, -48, 13);
        ctx.moveTo(-22, 20); ctx.quadraticCurveTo(-34, 21, -48, 23);
        ctx.moveTo(22, 16);  ctx.quadraticCurveTo(34, 11, 48, 13);
        ctx.moveTo(22, 20);  ctx.quadraticCurveTo(34, 21, 48, 23);
        ctx.stroke();

        ctx.restore();
    },

    _drawEar(ctx, x, y, rot) {
        const T = CollageTiger;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);

        T._draw(ctx, () => { ctx.arc(0, 0, 14.5, 0, Math.PI * 2); }, T.ORANGE, 3.4);

        ctx.fillStyle = T.CREAM;
        ctx.beginPath(); ctx.ellipse(0, 2, 9, 9.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = T.PINK;
        ctx.beginPath(); ctx.ellipse(0, 3.5, 5.2, 5.8, 0, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = T.STRIPE;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, 0, 11, -2.5, -0.65); ctx.stroke();

        ctx.restore();
    },

    _drawEye(ctx, x, y, blink, side) {
        const T = CollageTiger;
        ctx.save();
        ctx.translate(x, y);

        ctx.strokeStyle = T.OUTLINE;
        ctx.lineCap = 'round';

        if (blink) {
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(-9, 0);
            ctx.quadraticCurveTo(0, 5, 9, 0);
            ctx.stroke();
        } else {
            ctx.fillStyle = T.OUTLINE;
            ctx.beginPath(); ctx.ellipse(0, 0, 9.5, 11, 0, 0, Math.PI * 2); ctx.fill();

            const ig = ctx.createRadialGradient(0.5, -1, 1, 0.5, 1, 9);
            ig.addColorStop(0, '#FFD866');
            ig.addColorStop(1, '#D98312');
            ctx.fillStyle = ig;
            ctx.beginPath(); ctx.ellipse(0.5, 1, 7.6, 9, 0, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = '#1B0A04';
            ctx.beginPath(); ctx.ellipse(0.5, 1, 4, 6, 0, 0, Math.PI * 2); ctx.fill();

            ctx.fillStyle = T.WHITE;
            ctx.beginPath(); ctx.arc(-2.4, -3.4, 3, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(3.2, 4.2, 1.4, 0, Math.PI * 2); ctx.fill();

            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-10, -2);
            ctx.quadraticCurveTo(0, -14, 10, -2);
            ctx.stroke();
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(side * 9, -3);
            ctx.lineTo(side * 15, -5.5);
            ctx.stroke();
        }

        ctx.restore();
    }

};


        // =========================================================================
        // KATALOG 28 KARAKTER & OBJEK COLLAGE + GERAKAN & SCALE INDIVIDUAL
        // =========================================================================
        const COLLAGE_MOTIONS = [
            { id: 'auto', label: '✨ Otomatis / Bawaan' },
            { id: 'idle', label: '🧍 Diam Bernapas' },
            { id: 'eat', label: '🍽️ Sedang Makan' },
            { id: 'sit', label: '🪑 Duduk Santai' },
            { id: 'sleep', label: '💤 Tidur (Zzz)' },
            { id: 'walk', label: '🚶 Berjalan Santai' },
            { id: 'hop', label: '🦘 Melompat Lincah' },
            { id: 'float', label: '🎈 Melayang Lembut' },
            { id: 'fly', label: '🦅 Terbang Mengepak' },
            { id: 'glow', label: '💡 Menyala / Bercahaya' },
            { id: 'sway', label: '🌿 Bergoyang / Berayun' },
            { id: 'spin', label: '🌀 Berputar Ceria' },
            { id: 'bounce', label: '🏀 Memantul Ritmis' },
            { id: 'wave_flow', label: '🌊 Mengalun / Berombak' },
            { id: 'drive', label: '🚗 Melaju Maju' },
            { id: 'crawl', label: '🦎 Merayap Lincah' },
            { id: 'yoyo_play', label: '🪀 Naik-Turun Yoyo' },
            { id: 'music_play', label: '🎶 Bermain Nada' }
        ];

        const COLLAGE_CATALOG = [
            { id: 'bunny', label: 'Kelinci', emoji: '🐰', defaultChecked: true, defaultScale: 1.15, defaultMotion: 'hop', baseX: 420, baseY: 745 },
            { id: 'elephant', label: 'Gajah', emoji: '🐘', defaultChecked: true, defaultScale: 1.05, defaultMotion: 'walk', baseX: 1480, baseY: 735 },
            { id: 'tiger', label: 'Harimau', emoji: '🐯', defaultChecked: true, defaultScale: 1.08, defaultMotion: 'hop', baseX: 960, baseY: 742 },
            { id: 'apel', label: 'Apel', emoji: '🍎', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'bounce', baseX: 260, baseY: 755 },
            { id: 'bola', label: 'Bola', emoji: '⚽', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'bounce', baseX: 380, baseY: 755 },
            { id: 'cicak', label: 'Cicak', emoji: '🦎', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'crawl', baseX: 500, baseY: 540 },
            { id: 'domba', label: 'Domba', emoji: '🐑', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'eat', baseX: 620, baseY: 750 },
            { id: 'elang', label: 'Elang', emoji: '🦅', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'fly', baseX: 740, baseY: 250 },
            { id: 'bingkai_foto', label: 'Bingkai Foto', emoji: '🖼️', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'sway', baseX: 860, baseY: 340 },
            { id: 'ikan', label: 'Ikan', emoji: '🐟', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'float', baseX: 980, baseY: 460 },
            { id: 'jeruk', label: 'Jeruk', emoji: '🍊', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'bounce', baseX: 1100, baseY: 755 },
            { id: 'kucing', label: 'Kucing', emoji: '🐱', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'sit', baseX: 1220, baseY: 750 },
            { id: 'lampu', label: 'Lampu', emoji: '💡', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'glow', baseX: 1340, baseY: 230 },
            { id: 'mobil', label: 'Mobil', emoji: '🚗', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'drive', baseX: 1460, baseY: 755 },
            { id: 'nanas', label: 'Nanas', emoji: '🍍', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'sway', baseX: 1580, baseY: 745 },
            { id: 'ombak_laut', label: 'Ombak Laut', emoji: '🌊', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'wave_flow', baseX: 960, baseY: 790 },
            { id: 'pelangi', label: 'Pelangi', emoji: '🌈', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'float', baseX: 960, baseY: 360 },
            { id: 'alquran', label: 'Al-Quran', emoji: '📖', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'glow', baseX: 320, baseY: 660 },
            { id: 'rusa', label: 'Rusa', emoji: '🦌', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'walk', baseX: 460, baseY: 745 },
            { id: 'sapi', label: 'Sapi', emoji: '🐄', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'eat', baseX: 600, baseY: 745 },
            { id: 'topi', label: 'Topi', emoji: '🎩', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'float', baseX: 740, baseY: 420 },
            { id: 'ular', label: 'Ular', emoji: '🐍', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'crawl', baseX: 880, baseY: 775 },
            { id: 'vas', label: 'Vas', emoji: '🏺', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'sway', baseX: 1020, baseY: 745 },
            { id: 'wortel', label: 'Wortel', emoji: '🥕', defaultChecked: false, defaultMotion: 'bounce', defaultScale: 1.0, baseX: 1160, baseY: 755 },
            { id: 'xilofon', label: 'Xilofon', emoji: '🎶', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'music_play', baseX: 1300, baseY: 755 },
            { id: 'yoyo', label: 'Yoyo', emoji: '🪀', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'yoyo_play', baseX: 1440, baseY: 520 },
            { id: 'zebra', label: 'Zebra', emoji: '🦓', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'walk', baseX: 1580, baseY: 745 },
            { id: 'jerapah', label: 'Jerapah', emoji: '🦒', defaultChecked: false, defaultScale: 1.0, defaultMotion: 'eat', baseX: 1700, baseY: 735 }
        ];

        const CollagePropsRenderer = {
            computeTransform(itemDef, t, motion, baseX, baseY, userScale) {
                let x = baseX;
                let y = baseY;
                let rot = 0;
                let sx = userScale;
                let sy = userScale;
                let facing = 1;
                const m = (!motion || motion === 'auto') ? itemDef.defaultMotion : motion;

                if (m === 'idle') {
                    sy *= 1 + Math.sin(t * 3.2) * 0.03;
                    sx *= 1 - Math.sin(t * 3.2) * 0.02;
                } else if (m === 'eat') {
                    const chew = Math.sin(t * 9);
                    rot = 0.28 + chew * 0.08;
                    y += 14 + Math.abs(chew) * 4;
                    sy *= 1 + chew * 0.04;
                } else if (m === 'sit') {
                    y += 28;
                    sy *= 0.88;
                    sx *= 1.08;
                    rot = Math.sin(t * 2.2) * 0.04;
                } else if (m === 'sleep') {
                    y += 38;
                    rot = Math.PI / 2;
                    sx *= 1 + Math.sin(t * 2.4) * 0.04;
                    sy *= 1 - Math.sin(t * 2.4) * 0.03;
                } else if (m === 'walk') {
                    const cyc = ((t * 0.09) + (baseX % 500) / 500) % 1;
                    facing = cyc < 0.5 ? 1 : -1;
                    x = cyc < 0.5 ? (220 + cyc * 2 * 1480) : (1700 - (cyc - 0.5) * 2 * 1480);
                    y -= Math.abs(Math.sin(t * 7)) * 14;
                    rot = Math.sin(t * 7) * 0.05;
                } else if (m === 'hop') {
                    const cyc = ((t * 0.13) + (baseX % 400) / 400) % 1;
                    facing = cyc < 0.5 ? 1 : -1;
                    x = cyc < 0.5 ? (240 + cyc * 2 * 1440) : (1680 - (cyc - 0.5) * 2 * 1440);
                    const arc = Math.abs(Math.sin(t * Math.PI * 2.2));
                    y -= arc * 115;
                    sy *= 1 + arc * 0.12;
                    sx *= 1 - arc * 0.07;
                } else if (m === 'float') {
                    y = Math.min(y, 440) + Math.sin(t * 2.2 + baseX * 0.01) * 34;
                    x += Math.cos(t * 1.3 + baseX * 0.01) * 45;
                    rot = Math.sin(t * 1.8) * 0.12;
                } else if (m === 'fly') {
                    const cyc = ((t * 0.14) + (baseX % 300) / 300) % 1;
                    facing = cyc < 0.5 ? 1 : -1;
                    x = cyc < 0.5 ? (200 + cyc * 2 * 1520) : (1720 - (cyc - 0.5) * 2 * 1520);
                    y = 240 + Math.sin(t * 3.5) * 45;
                    rot = Math.cos(t * 3.5) * 0.14 * facing;
                } else if (m === 'glow') {
                    const pulse = 1 + Math.sin(t * 5) * 0.07;
                    sx *= pulse;
                    sy *= pulse;
                    rot = Math.sin(t * 2) * 0.06;
                } else if (m === 'sway') {
                    rot = Math.sin(t * 3.2 + baseX * 0.02) * 0.16;
                } else if (m === 'spin') {
                    rot = t * 3.2;
                } else if (m === 'bounce') {
                    const b = Math.abs(Math.sin(t * 4.5 + baseX * 0.01));
                    y -= b * 95;
                    sy *= 1 + b * 0.12;
                    sx *= 1 - b * 0.08;
                } else if (m === 'wave_flow') {
                    x += Math.sin(t * 2.4) * 55;
                    y += Math.cos(t * 3.2) * 14;
                } else if (m === 'drive') {
                    const cyc = ((t * 0.18) + (baseX % 350) / 350) % 1;
                    facing = cyc < 0.5 ? 1 : -1;
                    x = cyc < 0.5 ? (180 + cyc * 2 * 1560) : (1740 - (cyc - 0.5) * 2 * 1560);
                    y -= Math.abs(Math.sin(t * 18)) * 4;
                } else if (m === 'crawl') {
                    const cyc = ((t * 0.11) + (baseX % 250) / 250) % 1;
                    facing = cyc < 0.5 ? 1 : -1;
                    x = cyc < 0.5 ? (260 + cyc * 2 * 1400) : (1660 - (cyc - 0.5) * 2 * 1400);
                    y += Math.sin(t * 8) * 10;
                    rot = Math.sin(t * 8) * 0.08;
                } else if (m === 'yoyo_play') {
                    y = 430 + Math.abs(Math.sin(t * 3.6)) * 270;
                    rot = t * 8;
                } else if (m === 'music_play') {
                    const beat = Math.abs(Math.sin(t * 6));
                    y -= beat * 24;
                    rot = Math.sin(t * 6) * 0.12;
                }
                return { x, y, rot, sx, sy, facing, activeMotion: m };
            },

            drawSleepZ(ctx, t) {
                for (let z = 0; z < 3; z++) {
                    const zp = ((t * 0.65) + z * 0.33) % 1;
                    const zx = 35 + zp * 45;
                    const zy = -45 - zp * 55;
                    ctx.save();
                    ctx.globalAlpha = 1 - zp;
                    ctx.fillStyle = '#38BDF8';
                    ctx.font = `900 ${Math.round(18 + zp * 12)}px sans-serif`;
                    ctx.fillText('Z', zx, zy);
                    ctx.restore();
                }
            },

            drawEatCrumbs(ctx, t) {
                for (let c = 0; c < 4; c++) {
                    const p = ((t * 2.5) + c * 0.25) % 1;
                    const cx = 42 + Math.cos(c * 1.4) * p * 34;
                    const cy = -8 - Math.sin(p * Math.PI) * 22 + p * 28;
                    ctx.fillStyle = c % 2 === 0 ? '#FACC15' : '#84CC16';
                    ctx.beginPath();
                    ctx.arc(cx, cy, 4 * (1 - p * 0.5), 0, Math.PI * 2);
                    ctx.fill();
                }
            },

            drawItem(ctx, id, t, motion, customScale, customX, customY) {
                const def = COLLAGE_CATALOG.find(item => item.id === id);
                if (!def) return;
                const scale = (customScale !== undefined && customScale !== null && isFinite(Number(customScale)))
                    ? Number(customScale)
                    : def.defaultScale;
                const bx = customX !== undefined ? customX : def.baseX;
                const by = customY !== undefined ? customY : def.baseY;
                const tr = this.computeTransform(def, t, motion, bx, by, scale);

                // Karakter hewan utama yang sudah punya renderer khusus
                if (id === 'bunny') {
                    const hopPhase = tr.activeMotion === 'sleep' || tr.activeMotion === 'sit' || tr.activeMotion === 'idle'
                        ? 0 : (t * 1.8) % 1;
                    ctx.save();
                    if (tr.activeMotion === 'sleep') {
                        ctx.translate(tr.x, tr.y + 32);
                        ctx.rotate(Math.PI / 2);
                        CollageBunny.draw(ctx, 0, 0, t, 0, scale, 1);
                        this.drawSleepZ(ctx, t);
                    } else {
                        CollageBunny.draw(ctx, tr.x, tr.y, t, hopPhase, scale, tr.facing);
                    }
                    ctx.restore();
                    return;
                }
                if (id === 'elephant') {
                    const walkPhase = (tr.activeMotion === 'sleep' || tr.activeMotion === 'sit' || tr.activeMotion === 'idle')
                        ? 0 : (t * 0.75) % 1;
                    ctx.save();
                    if (tr.activeMotion === 'sleep') {
                        ctx.translate(tr.x, tr.y + 36);
                        ctx.rotate(Math.PI / 2);
                        CollageElephant.draw(ctx, 0, 0, t, 0, scale, 1);
                        this.drawSleepZ(ctx, t);
                    } else {
                        CollageElephant.draw(ctx, tr.x, tr.y, t, walkPhase, scale, tr.facing);
                    }
                    ctx.restore();
                    return;
                }
                if (id === 'tiger') {
                    const hopPhase = (tr.activeMotion === 'sleep' || tr.activeMotion === 'sit' || tr.activeMotion === 'idle')
                        ? 0 : (t * 1.25) % 1;
                    ctx.save();
                    if (tr.activeMotion === 'sleep') {
                        ctx.translate(tr.x, tr.y + 34);
                        ctx.rotate(Math.PI / 2);
                        CollageTiger.draw(ctx, 0, 0, t, 0, scale, 1);
                        this.drawSleepZ(ctx, t);
                    } else {
                        CollageTiger.draw(ctx, tr.x, tr.y, t, hopPhase, scale, tr.facing);
                    }
                    ctx.restore();
                    return;
                }

                // 25 Objek & Karakter Paper-Cut Collage Baru
                ctx.save();
                ctx.translate(tr.x, tr.y);
                ctx.scale(tr.facing * tr.sx, tr.sy);
                ctx.rotate(tr.rot);
                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 4;
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';

                if (id === 'apel') {
                    // Apel lucu bergaya referensi (tangkai, daun hijau zaitun, kilau & wajah imut)
                    const time = (typeof t === 'number') ? t : (performance.now() / 1000);
                    const sway = Math.sin(time * 2.2) * 0.04;
                    const leafFlutter = Math.sin(time * 3.4 + 0.6) * 0.06;
                    const bobY = Math.sin(time * 2.2) * 1.5;
                    const blink = (time % 3.8) < 0.14;

                    const OUTLINE = '#2E1607';
                    const RED_MAIN = '#F23518';
                    const RED_LIGHT = '#FF5633';
                    const RED_DARK = '#C81E0A';
                    const CREAM_SHINE = '#FFE2C2';
                    const WHITE = '#FFFFFF';
                    const CHEEK = '#FF8D6B';
                    const STEM_MAIN = '#8B3A0E';
                    const STEM_TOP = '#B0531A';
                    const LEAF_MAIN = '#92AA16';
                    const LEAF_LIGHT = '#B5CD29';
                    const LEAF_VEIN = '#6F840B';

                    ctx.save();
                    ctx.translate(0, bobY);
                    ctx.rotate(sway);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Tangkai
                    ctx.save();
                    ctx.translate(0, -48);
                    ctx.rotate(-0.14);

                    ctx.beginPath();
                    ctx.moveTo(-5.5, 8);
                    ctx.bezierCurveTo(-6, -10, -14, -22, -16, -34);
                    ctx.lineTo(-2, -36);
                    ctx.bezierCurveTo(1, -22, 6, -10, 6.5, 8);
                    ctx.closePath();
                    ctx.fillStyle = STEM_MAIN;
                    ctx.fill();
                    ctx.lineWidth = 4.2;
                    ctx.strokeStyle = OUTLINE;
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.ellipse(-9, -35, 7.5, 3.6, -0.18, 0, Math.PI * 2);
                    ctx.fillStyle = STEM_TOP;
                    ctx.fill();
                    ctx.lineWidth = 3.2;
                    ctx.strokeStyle = OUTLINE;
                    ctx.stroke();
                    ctx.restore();

                    // 2. Daun hijau zaitun di kanan atas
                    ctx.save();
                    ctx.translate(4, -56);
                    ctx.rotate(-0.24 + leafFlutter);

                    const leafPath = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, 2);
                        ctx.bezierCurveTo(14, -18, 44, -24, 58, -10);
                        ctx.bezierCurveTo(46, 10, 20, 14, 0, 2);
                        ctx.closePath();
                    };

                    ctx.save();
                    leafPath();
                    ctx.fillStyle = LEAF_MAIN;
                    ctx.fill();
                    ctx.clip();

                    ctx.fillStyle = LEAF_LIGHT;
                    ctx.beginPath();
                    ctx.ellipse(28, -11, 22, 8, -0.22, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.strokeStyle = LEAF_VEIN;
                    ctx.lineWidth = 2.6;
                    ctx.beginPath();
                    ctx.moveTo(2, 2);
                    ctx.quadraticCurveTo(28, -6, 53, -10);
                    ctx.stroke();

                    ctx.lineWidth = 2.0;
                    [
                        [14, -1, 18, -9],
                        [25, -4, 30, -13],
                        [36, -6, 41, -14],
                        [18, 1, 23, 7],
                        [30, -2, 35, 4]
                    ].forEach(([x1, y1, x2, y2]) => {
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.stroke();
                    });
                    ctx.restore();

                    leafPath();
                    ctx.lineWidth = 4.2;
                    ctx.strokeStyle = OUTLINE;
                    ctx.stroke();
                    ctx.restore();

                    // 3. Tubuh apel
                    const bodyPath = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, -47);
                        ctx.bezierCurveTo(-18, -56, -46, -50, -56, -24);
                        ctx.bezierCurveTo(-65, -1, -56, 30, -37, 49);
                        ctx.bezierCurveTo(-24, 62, -8, 63, 0, 58);
                        ctx.bezierCurveTo(8, 63, 24, 62, 37, 49);
                        ctx.bezierCurveTo(56, 30, 65, -1, 56, -24);
                        ctx.bezierCurveTo(46, -50, 18, -56, 0, -47);
                        ctx.closePath();
                    };

                    ctx.save();
                    bodyPath();

                    const grad = ctx.createRadialGradient(-18, -18, 10, 4, 8, 76);
                    grad.addColorStop(0, RED_LIGHT);
                    grad.addColorStop(0.55, RED_MAIN);
                    grad.addColorStop(1, RED_DARK);
                    ctx.fillStyle = grad;
                    ctx.fill();
                    ctx.clip();

                    // Lekukan bayangan di pangkal tangkai
                    ctx.fillStyle = OUTLINE;
                    ctx.beginPath();
                    ctx.moveTo(-14, -47);
                    ctx.quadraticCurveTo(0, -41, 14, -47);
                    ctx.quadraticCurveTo(0, -44, -14, -47);
                    ctx.closePath();
                    ctx.fill();

                    // Garis kilau melengkung di sisi kiri dan bawah
                    ctx.strokeStyle = 'rgba(255, 195, 145, 0.45)';
                    ctx.lineWidth = 3.2;
                    ctx.beginPath();
                    ctx.arc(0, 6, 53, Math.PI * 0.88, Math.PI * 1.24);
                    ctx.stroke();

                    ctx.strokeStyle = 'rgba(155, 18, 5, 0.35)';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(0, 6, 53, Math.PI * 0.25, Math.PI * 0.72);
                    ctx.stroke();

                    // Sorotan putih/krem khas di kiri atas
                    ctx.save();
                    ctx.translate(-35, -24);
                    ctx.rotate(-0.62);
                    ctx.fillStyle = CREAM_SHINE;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 15, 6.2, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    ctx.save();
                    ctx.translate(-44, -8);
                    ctx.rotate(-0.88);
                    ctx.fillStyle = WHITE;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 9.5, 4.4, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    ctx.fillStyle = WHITE;
                    ctx.beginPath();
                    ctx.ellipse(-22, -26, 3.2, 2.2, -0.4, 0, Math.PI * 2);
                    ctx.fill();

                    // 4. Wajah imut
                    ctx.fillStyle = CHEEK;
                    ctx.beginPath();
                    ctx.ellipse(-30, 17, 8.2, 5.2, -0.1, 0, Math.PI * 2);
                    ctx.ellipse(30, 17, 8.2, 5.2, 0.1, 0, Math.PI * 2);
                    ctx.fill();

                    const drawEye = (ex, ey) => {
                        if (blink) {
                            ctx.strokeStyle = OUTLINE;
                            ctx.lineWidth = 4.2;
                            ctx.beginPath();
                            ctx.moveTo(ex - 7.5, ey + 1);
                            ctx.quadraticCurveTo(ex, ey + 5, ex + 7.5, ey + 1);
                            ctx.stroke();
                            return;
                        }
                        ctx.fillStyle = OUTLINE;
                        ctx.beginPath();
                        ctx.arc(ex, ey, 8.6, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = WHITE;
                        ctx.beginPath();
                        ctx.arc(ex - 3.0, ey - 3.0, 2.7, 0, Math.PI * 2);
                        ctx.fill();
                    };
                    drawEye(-20, 5);
                    drawEye(20, 5);

                    ctx.strokeStyle = OUTLINE;
                    ctx.lineWidth = 4.2;
                    ctx.beginPath();
                    ctx.arc(0, 10, 9.5, 0.16 * Math.PI, 0.84 * Math.PI);
                    ctx.stroke();

                    ctx.restore(); // clip tubuh apel

                    bodyPath();
                    ctx.lineWidth = 4.8;
                    ctx.strokeStyle = OUTLINE;
                    ctx.stroke();

                    ctx.restore();
                
                

            } else if (id === 'bola') {
    // Bola sepak imut bergaya referensi (panel gelap lembut, kilau, mata berbinar, blush & mulut 'w')
    const time = (typeof t === 'number') ? t : (performance.now() / 1000);
    const ballRadius = 48;
    const S = ballRadius / 58;
    const bobY = Math.sin(time * 2.8) * 1.8;
    const tilt = Math.sin(time * 2.0) * 0.03;
    const blink = (time % 4.0) < 0.14;
    const rollAngle = (typeof tr !== 'undefined' && tr && typeof tr.angle === 'number') ? tr.angle : 0;

    const OUTLINE = '#1B1A1E';
    const PANEL_DARK = '#3E3C42';
    const PANEL_MID = '#54515A';
    const WHITE_MAIN = '#FFFFFF';
    const SHADE_SOFT = '#D9DDE3';
    const SHADE_DEEP = '#B7BEC8';
    const BLUSH_BASE = 'rgba(255, 118, 92, 0.45)';
    const BLUSH_LINE = 'rgba(235, 78, 58, 0.72)';
    const R = 58;

    ctx.save();
    ctx.translate(0, bobY);
    ctx.scale(S, S);
    ctx.rotate(tilt);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Dasar bola & bayangan halus di dalam lingkaran
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fillStyle = WHITE_MAIN;
    ctx.fill();
    ctx.clip();

    const sphereGrad = ctx.createRadialGradient(-16, -20, 8, 2, 6, R * 1.18);
    sphereGrad.addColorStop(0, WHITE_MAIN);
    sphereGrad.addColorStop(0.62, '#F7F8FA');
    sphereGrad.addColorStop(0.88, SHADE_SOFT);
    sphereGrad.addColorStop(1, SHADE_DEEP);
    ctx.fillStyle = sphereGrad;
    ctx.fillRect(-R - 4, -R - 4, (R + 4) * 2, (R + 4) * 2);

    // 2. Panel bola sepak
    ctx.save();
    ctx.rotate(rollAngle);

    const drawPanel = (pts, fill, lw = 2.8) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.lineWidth = lw;
        ctx.strokeStyle = OUTLINE;
        ctx.stroke();
    };

    // Panel gelap di sekitar tepi bola
    drawPanel([[-17, -62], [17, -62], [12, -39], [0, -33], [-12, -39]], PANEL_DARK, 2.8);
    drawPanel([[-63, -24], [-42, -28], [-33, -12], [-39, 10], [-62, 12]], PANEL_DARK, 2.8);
    drawPanel([[63, -24], [42, -28], [33, -12], [39, 10], [62, 12]], PANEL_DARK, 2.8);
    drawPanel([[-52, 26], [-32, 22], [-22, 39], [-36, 58], [-58, 42]], PANEL_MID, 2.8);
    drawPanel([[52, 26], [32, 22], [22, 39], [36, 58], [58, 42]], PANEL_MID, 2.8);
    drawPanel([[-18, 46], [18, 46], [14, 64], [-14, 64]], SHADE_SOFT, 2.6);

    // Garis jahitan antar panel
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 2.6;
    const seams = [
        [[0, -18], [0, -33]],
        [[18, -6], [33, -12]],
        [[12, 17], [22, 39]],
        [[-12, 17], [-22, 39]],
        [[-18, -6], [-33, -12]],
        [[-12, -39], [-34, -52]],
        [[12, -39], [34, -52]],
        [[-39, 10], [-52, 26]],
        [[39, 10], [52, 26]],
        [[-22, 39], [-18, 46]],
        [[22, 39], [18, 46]]
    ];
    for (const [p1, p2] of seams) {
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
    }

    // Panel segi lima di tengah wajah
    drawPanel([
        [0, -18],
        [18, -6],
        [12, 17],
        [-12, 17],
        [-18, -6]
    ], PANEL_DARK, 3.0);

    ctx.restore(); // rollAngle

    // 3. Kilau putih di bagian atas & kiri
    ctx.save();
    ctx.translate(6, -47);
    ctx.rotate(0.28);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.5, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(-44, -14);
    ctx.rotate(-0.95);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-14, -7, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Blush pipi kiri & kanan
    const drawBlush = (bx, by, tiltAngle) => {
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(tiltAngle);

        ctx.fillStyle = BLUSH_BASE;
        ctx.beginPath();
        ctx.ellipse(0, 0, 10.5, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = BLUSH_LINE;
        ctx.lineWidth = 1.6;
        for (let i = -2; i <= 2; i++) {
            const lx = i * 3.1;
            ctx.beginPath();
            ctx.moveTo(lx - 1.5, 3.5);
            ctx.lineTo(lx + 1.5, -3.5);
            ctx.stroke();
        }
        ctx.restore();
    };
    drawBlush(-28, 12, -0.18);
    drawBlush(28, 12, 0.18);

    // 5. Mata bulat berbinar
    const drawCuteEye = (ex, ey) => {
        if (blink) {
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = 3.6;
            ctx.beginPath();
            ctx.moveTo(ex - 8, ey + 1);
            ctx.quadraticCurveTo(ex, ey + 5, ex + 8, ey + 1);
            ctx.stroke();
            return;
        }

        ctx.fillStyle = OUTLINE;
        ctx.beginPath();
        ctx.arc(ex, ey, 9.2, 0, Math.PI * 2);
        ctx.fill();

        // Kilau utama kiri-atas & kilau kecil kanan-bawah
        ctx.fillStyle = WHITE_MAIN;
        ctx.beginPath();
        ctx.arc(ex - 3.3, ey - 3.2, 3.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ex + 3.2, ey + 2.8, 1.45, 0, Math.PI * 2);
        ctx.fill();
    };
    drawCuteEye(-19, 2);
    drawCuteEye(19, 2);

    // 6. Mulut imut berbentuk 'w'
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-9.5, 6.5);
    ctx.quadraticCurveTo(-5.2, 13.5, 0, 8.2);
    ctx.quadraticCurveTo(5.2, 13.5, 9.5, 6.5);
    ctx.stroke();

    ctx.restore(); // clip lingkaran bola

    // 7. Outline luar bola
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = OUTLINE;
    ctx.stroke();

    ctx.restore();

                } else if (id === 'cicak') {
                    // Cicak Merayap Krem/Tan (tampak atas, badan-leher-ekor menyatu)
                    const step = Math.sin(t * 7.5);
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#2B2118';
                    const bodyMain = '#E8C39E';
                    const bodyLight = '#F7E1C6';
                    const bodyShade = '#C69C72';

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // Kaki: pangkal (di dalam badan) -> siku -> telapak
                    const drawLeg = (hip, knee, foot, angle, move) => {
                        const fx = foot[0] + move * 3;
                        const fy = foot[1] + move * 6;
                        const kx = knee[0] + move * 1.5;
                        const ky = knee[1] + move * 3;

                        // Lengan & jari: lapisan garis luar dulu, lalu warna isi
                        [[outline, 8], [bodyMain, 0]].forEach(([color, extra]) => {
                            ctx.strokeStyle = color;
                            ctx.fillStyle = color;

                            ctx.lineWidth = 10 + extra;
                            ctx.beginPath();
                            ctx.moveTo(hip[0], hip[1]);
                            ctx.lineTo(kx, ky);
                            ctx.lineTo(fx, fy);
                            ctx.stroke();

                            for (let i = -2; i <= 2; i++) {
                                const a = angle + i * 0.58;
                                const tx = fx + Math.cos(a) * 15;
                                const ty = fy + Math.sin(a) * 15;
                                ctx.lineWidth = 3.5 + extra;
                                ctx.beginPath();
                                ctx.moveTo(fx, fy);
                                ctx.lineTo(tx, ty);
                                ctx.stroke();
                                ctx.beginPath();
                                ctx.arc(tx, ty, 3.2 + extra / 2, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            ctx.beginPath();
                            ctx.arc(fx, fy, 6.5 + extra / 2, 0, Math.PI * 2);
                            ctx.fill();
                        });
                    };

                    // 1. Empat kaki (digambar sebelum badan), pasangan diagonal bergerak bersama
                    drawLeg([-6, -20], [18, -36], [24, -60], -1.35, step);   // depan kanan
                    drawLeg([0, -8], [-30, 8], [-54, -4], -2.85, -step);   // depan kiri
                    drawLeg([12, 30], [42, 30], [54, 50], 0.55, -step);      // belakang kanan
                    drawLeg([10, 32], [-18, 42], [-32, 64], 2.2, step);      // belakang kiri

                    // 2. Badan + ekor jadi satu bentuk, mengikuti tulang punggung
                    // [x, y, setengah-lebar]
                    const spine = [
                        [-30, -38, 13], [-16, -27, 14], [1, -11, 20], [14, 10, 22],
                        [11, 31, 16], [5, 49, 11], [11, 70, 8], [31, 83, 6],
                        [55, 82, 4], [73, 70, 2.5], [76, 55, 1]
                    ];
                    // Ekor bergoyang makin ke ujung makin besar, pangkal tetap menempel
                    const pts = spine.map((p, i) => {
                        const k = Math.max(0, i - 4) / 6;
                        const s = Math.sin(t * 5.5 - k * 2) * 9 * k;
                        return [p[0] + s * 0.5, p[1] - s, p[2]];
                    });

                    // Haluskan (Catmull-Rom) lalu hitung sisi kiri & kanan
                    const smooth = [];
                    for (let i = 0; i < pts.length - 1; i++) {
                        const p0 = pts[Math.max(0, i - 1)], p1 = pts[i];
                        const p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
                        for (let j = 0; j < 8; j++) {
                            const u = j / 8;
                            smooth.push([0, 1, 2].map(n => 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * u +
                                (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * u * u +
                                (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * u * u * u)));
                        }
                    }
                    smooth.push(pts[pts.length - 1]);

                    const side = (i, ratio) => {
                        const a = smooth[Math.max(0, i - 1)];
                        const b = smooth[Math.min(smooth.length - 1, i + 1)];
                        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
                        const [x, y, w] = smooth[i];
                        return [x + (b[1] - a[1]) / len * w * ratio, y - (b[0] - a[0]) / len * w * ratio];
                    };

                    const bodyPath = () => {
                        ctx.beginPath();
                        smooth.forEach((_, i) => ctx.lineTo(...side(i, 1)));
                        for (let i = smooth.length - 1; i >= 0; i--) ctx.lineTo(...side(i, -1));
                        ctx.closePath();
                    };

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 8;
                    bodyPath();
                    ctx.stroke();
                    ctx.fillStyle = bodyMain;
                    ctx.fill();

                    // Highlight punggung & bercak
                    ctx.strokeStyle = bodyLight;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    for (let i = 10; i <= 62; i++) ctx.lineTo(...side(i, 0.55));
                    ctx.stroke();

                    ctx.fillStyle = bodyShade;
                    [[10, -0.2, 4], [20, -0.45, 3], [29, -0.1, 4.2], [39, -0.4, 2.8], [50, -0.1, 2.5], [60, -0.1, 2]]
                        .forEach(([i, ratio, r]) => {
                            ctx.beginPath();
                            ctx.arc(...side(i, ratio), r, 0, Math.PI * 2);
                            ctx.fill();
                        });

                    // 3. Kepala, moncong mengarah ke kiri-atas
                    ctx.save();
                    ctx.translate(-30, -39);
                    ctx.scale(1.12, 1.12);
                    ctx.rotate(-0.85 + Math.sin(t * 4) * 0.05);

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.fillStyle = bodyMain;
                    ctx.beginPath();
                    ctx.moveTo(-13, 8);
                    ctx.bezierCurveTo(-30, -4, -22, -22, -13, -31);
                    ctx.bezierCurveTo(-7, -42, 7, -42, 13, -31);
                    ctx.bezierCurveTo(22, -22, 30, -4, 13, 8);
                    ctx.fill();
                    ctx.stroke(); // sisi leher dibiarkan terbuka agar menyatu dengan badan

                    // Lubang hidung & senyum
                    ctx.fillStyle = outline;
                    [-4.5, 4.5].forEach(x => {
                        ctx.beginPath();
                        ctx.arc(x, -25, 1.6, 0, Math.PI * 2);
                        ctx.fill();
                    });
                    
                    // Mata menonjol di kiri & kanan kepala
                    [-14, 14].forEach(ex => {
                        ctx.lineWidth = 3.5;
                        ctx.fillStyle = bodyMain;
                        ctx.beginPath();
                        ctx.arc(ex, -8, 9.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        if (blink) {
                            ctx.beginPath();
                            ctx.moveTo(ex - 6, -9);
                            ctx.quadraticCurveTo(ex, -5, ex + 6, -9);
                            ctx.stroke();
                        } else {
                            ctx.fillStyle = outline;
                            ctx.beginPath();
                            ctx.arc(ex, -8, 6.8, 0, Math.PI * 2);
                            ctx.fill();

                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.arc(ex - 2.5, -11.5, 2.8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.beginPath();
                            ctx.arc(ex + 2.5, -6.5, 1.2, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    });

                    ctx.restore(); // kepala
                    ctx.restore(); // cicak

                    } else if (id === 'domba') {
                    // Domba Lucu Berbulu Awan Sesuai Referensi Gambar
                    const bob = Math.sin(t * 4.5) * 3;
                    const earWag = Math.sin(t * 5.2) * 0.08;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#4A2C1D';
                    const woolFill = '#FFFFFF';
                    const woolShade = '#E8EEF5';
                    const faceFill = '#F9DEC0';
                    const cheekFill = '#FF9EBB';
                    const hoofFill = '#4A2C1D';

                    // Helper gumpalan awan: garis tebal dulu, lalu isi menutupi garis bagian dalam
                    const drawCloud = (puffs) => {
                        const trace = ([x, y, r]) => {
                            ctx.beginPath();
                            ctx.arc(x, y, r, 0, Math.PI * 2);
                        };
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 8;
                        puffs.forEach(p => { trace(p); ctx.stroke(); });
                        ctx.fillStyle = woolFill;
                        puffs.forEach(p => { trace(p); ctx.fill(); });
                    };

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Kaki belakang & depan (4 kaki + kuku cokelat tua)
                    const drawSheepLeg = (lx, ly, legTilt, hoofColor = hoofFill) => {
                        ctx.save();
                        ctx.translate(lx, ly);
                        ctx.rotate(legTilt);

                        ctx.fillStyle = woolFill;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.roundRect(-11, -6, 22, 34, 8);
                        ctx.fill();
                        ctx.stroke();

                        // Kuku bawah
                        ctx.fillStyle = hoofColor;
                        ctx.beginPath();
                        ctx.roundRect(-12, 22, 24, 14, [3, 3, 8, 8]);
                        ctx.fill();
                        ctx.stroke();

                        ctx.restore();
                    };

                    const stepA = Math.sin(t * 5.5) * 0.06;
                    const stepB = -stepA;

                    // Kaki belakang (kiri & kanan belakang)
                    drawSheepLeg(-34, 34, stepA, '#3A2116');
                    drawSheepLeg(-10, 36, stepB, hoofFill);

                    // Kaki depan (kiri & kanan depan)
                    drawSheepLeg(24, 36, stepB, '#3A2116');
                    drawSheepLeg(46, 35, stepA, hoofFill);

                    ctx.translate(0, bob); // hanya badan & kepala yang naik-turun, kaki tetap menapak

                    // 2. Badan bulu domba
                    const bodyPuffs = [
                        [-38, 12, 22], [-22, 22, 22], [-2, 24, 23], [18, 22, 22], [36, 14, 21],
                        [-44, -6, 20], [-26, -14, 22], [-6, -16, 23], [16, -14, 22], [36, -6, 20],
                        [-10, 4, 34], [12, 4, 32]
                    ];
                    drawCloud(bodyPuffs);

                    // Aksen ikal wol kecil
                    ctx.strokeStyle = '#CBD5E1';
                    ctx.lineWidth = 2.2;
                    [[-24, 2], [4, -4], [24, 4], [-10, 14]].forEach(([wx, wy]) => {
                        ctx.beginPath();
                        ctx.arc(wx, wy, 7, 0.2 * Math.PI, 1.1 * Math.PI);
                        ctx.stroke();
                    });

                    // 3. Telinga kiri & kanan menyembul
                    // Telinga kiri
                    ctx.save();
                    ctx.translate(-12, -24);
                    ctx.rotate(-0.28 + earWag);
                    ctx.fillStyle = faceFill;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.ellipse(-16, 0, 18, 9.5, -0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = cheekFill;
                    ctx.beginPath();
                    ctx.ellipse(-16, 0.5, 11, 4.5, -0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    // Telinga kanan
                    ctx.save();
                    ctx.translate(46, -24);
                    ctx.rotate(0.28 - earWag);
                    ctx.fillStyle = faceFill;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.ellipse(16, 0, 18, 9.5, 0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = cheekFill;
                    ctx.beginPath();
                    ctx.ellipse(16, 0.5, 11, 4.5, 0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    // 4. Kepala domba (wajah krem + mahkota bulu keriting)
                    const headX = 17;
                    const headY = -28;

                    // Mahkota bulu di atas dan sekitar kepala
                    const crownPuffs = [
                        [headX - 24, headY - 8, 13],
                        [headX - 22, headY - 22, 14],
                        [headX - 10, headY - 32, 15],
                        [headX + 6,  headY - 34, 15],
                        [headX + 22, headY - 28, 14],
                        [headX + 28, headY - 12, 12],
                        [headX - 18, headY + 14, 10],
                        [headX - 6,  headY + 19, 10],
                        [headX + 8,  headY + 19, 10],
                        [headX + 20, headY + 15, 10]
                    ];
                    drawCloud(crownPuffs);

                    // Wajah krem bulat
                    ctx.fillStyle = faceFill;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.roundRect(headX - 22, headY - 22, 46, 40, 18);
                    ctx.fill();
                    ctx.stroke();

                    // Poni wol di dahi
                    drawCloud([
                        [headX - 13, headY - 21, 9],
                        [headX + 1,  headY - 25, 11],
                        [headX + 15, headY - 21, 9]
                    ]);

                    // Pipi merona pink
                    ctx.fillStyle = cheekFill;
                    ctx.beginPath();
                    ctx.arc(headX - 12, headY + 6, 6, 0, Math.PI * 2);
                    ctx.arc(headX + 18, headY + 6, 5.5, 0, Math.PI * 2);
                    ctx.fill();

                    // Mata kiri & kanan
                    const drawSheepEye = (ex, ey, r) => {
                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(ex - r * 0.75, ey);
                            ctx.lineTo(ex + r * 0.75, ey);
                            ctx.stroke();
                            return;
                        }
                        ctx.fillStyle = outline;
                        ctx.beginPath();
                        ctx.arc(ex, ey, r, 0, Math.PI * 2);
                        ctx.fill();

                        // Highlight besar & kecil
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(ex - r * 0.3, ey - r * 0.3, r * 0.34, 0, Math.PI * 2);
                        ctx.arc(ex + r * 0.28, ey + r * 0.3, r * 0.15, 0, Math.PI * 2);
                        ctx.fill();
                    };

                    drawSheepEye(headX - 5, headY - 3, 7.2);
                    drawSheepEye(headX + 14, headY - 3, 6.6);

                    // Hidung mungil & senyum manis
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.6;
                    ctx.beginPath();
                    ctx.moveTo(headX + 2, headY + 2);
                    ctx.lineTo(headX + 5, headY + 5);
                    ctx.lineTo(headX + 8, headY + 2);
                    ctx.moveTo(headX + 5, headY + 5);
                    ctx.lineTo(headX + 5, headY + 8);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.arc(headX + 5, headY + 6, 5.5, 0.15 * Math.PI, 0.85 * Math.PI);
                    ctx.stroke();

                    ctx.restore();


                
                } else if (id === 'elang') {
                    // Elang Perkasa Mengepak Sesuai Referensi Gambar
                    const flap = Math.sin(t * 6.5) * 0.14;
                    const bodyBob = Math.sin(t * 6.5) * 4;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#241B16';
                    const featherDark = '#4A2812';
                    const featherMid = '#63381B';
                    const featherLight = '#7C4724';
                    const headWhite = '#EFECE6';
                    const headShade = '#D8D2C7';
                    const talonYellow = '#FACC15';
                    const talonShade = '#EAB308';

                    ctx.save();
                    ctx.translate(0, bodyBob);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;

                    // Helper menggambar satu helai bulu sayap runcing
                    const drawWingFeather = (baseX, baseY, angle, length, width, fillCol, shadeCol) => {
                        ctx.save();
                        ctx.translate(baseX, baseY);
                        ctx.rotate(angle);

                        ctx.fillStyle = fillCol;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.6;
                        ctx.beginPath();
                        ctx.moveTo(-width * 0.55, 4);
                        ctx.quadraticCurveTo(-width * 0.75, -length * 0.55, 0, -length);
                        ctx.quadraticCurveTo(width * 0.75, -length * 0.55, width * 0.55, 4);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Aksen bayangan sisi dalam bulu
                        ctx.fillStyle = shadeCol;
                        ctx.beginPath();
                        ctx.moveTo(-width * 0.25, 0);
                        ctx.quadraticCurveTo(-width * 0.35, -length * 0.45, -1, -length * 0.82);
                        ctx.lineTo(width * 0.18, 0);
                        ctx.closePath();
                        ctx.fill();

                        ctx.restore();
                    };

                    // 1. Dua sayap (di belakang badan), bulu menempel di sepanjang lengan sayap
                    const drawWing = (x, y, mirror, size) => {
                        ctx.save();
                        ctx.translate(x, y);
                        ctx.scale(mirror * size, size);
                        ctx.rotate(-flap * 1.3); // nilai sama untuk kiri & kanan karena sudah dicerminkan

                        // Bulu terbang: dari ujung (atas) ke pangkal (samping)
                        const lengths = [46, 56, 66, 74, 80, 82, 76, 62];
                        for (let i = lengths.length - 1; i >= 0; i--) {
                            const k = i / (lengths.length - 1);
                            drawWingFeather(10 + 20 * k, 2 - 48 * k, 1.75 - 1.4 * k, lengths[i], 19,
                                i % 2 ? featherMid : featherDark, featherDark);
                        }

                        // Lengan sayap menutupi pangkal bulu
                        ctx.fillStyle = featherLight;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.moveTo(-14, 0);
                        ctx.quadraticCurveTo(0, -40, 28, -58);
                        ctx.quadraticCurveTo(46, -52, 36, -32);
                        ctx.quadraticCurveTo(30, -2, 6, 18);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        ctx.strokeStyle = '#9A5B32';
                        ctx.lineWidth = 2.5;
                        ctx.beginPath();
                        ctx.moveTo(0, -4);
                        ctx.quadraticCurveTo(10, -32, 30, -48);
                        ctx.stroke();
                        ctx.restore();
                    };

                    drawWing(-18, -8, -1, 0.9); // kiri
                    drawWing(14, -8, 1, 1);     // kanan

                    // 2. Ekor putih krem di bagian belakang-bawah
                    ctx.save();
                    ctx.translate(22, 22);
                    ctx.rotate(Math.sin(t * 6.5) * 0.05);

                    const tailFeathers = [
                        { a: -1.20, l: 44, w: 17 },
                        { a: -0.98, l: 52, w: 18 },
                        { a: -0.76, l: 52, w: 18 },
                        { a: -0.54, l: 44, w: 16 }
                    ];
                    tailFeathers.forEach(tf => {
                        ctx.save();
                        ctx.rotate(tf.a);
                        ctx.fillStyle = headShade;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.roundRect(-tf.w * 0.5, 0, tf.w, tf.l, [4, 4, 10, 10]);
                        ctx.fill();
                        ctx.stroke();
                        ctx.restore();
                    });
                    ctx.restore();

                    // 3. Cakar & kaki kuning cerah
                    const drawEagleTalon = (tx, ty, strideAngle) => {
                        ctx.save();
                        ctx.translate(tx, ty);
                        ctx.rotate(strideAngle);

                        // Paha / tungkai berbulu cokelat
                        ctx.fillStyle = featherDark;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.8;
                        ctx.beginPath();
                        ctx.ellipse(0, -6, 16, 14, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Batang kaki kuning
                        ctx.fillStyle = talonYellow;
                        ctx.beginPath();
                        ctx.roundRect(-7, 2, 14, 22, 6);
                        ctx.fill();
                        ctx.stroke();

                        // Tiga jari menyebar: semua garis luar dulu, lalu warna kuning, lalu kuku
                        const toes = [[-11, 26], [0, 29], [11, 26]];
                        [[outline, 13], [talonYellow, 6]].forEach(([color, width]) => {
                            ctx.strokeStyle = color;
                            ctx.lineWidth = width;
                            toes.forEach(([fx, fy]) => {
                                ctx.beginPath();
                                ctx.moveTo(0, 21);
                                ctx.lineTo(fx, fy);
                                ctx.stroke();
                            });
                        });
                        ctx.fillStyle = outline;
                        toes.forEach(([fx, fy]) => {
                            ctx.beginPath();
                            ctx.moveTo(fx - 4, fy + 3);
                            ctx.quadraticCurveTo(fx - 1, fy + 12, fx - 7, fy + 13);
                            ctx.quadraticCurveTo(fx + 5, fy + 15, fx + 4, fy + 3);
                            ctx.fill();
                        });

                        ctx.restore();
                    };

                    const legSwing = Math.sin(t * 6.5) * 0.08;
                    drawEagleTalon(-17, 34, -legSwing);
                    drawEagleTalon(17, 35, legSwing);

                    // 4. Badan cokelat tua
                    ctx.fillStyle = featherMid;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-36, -8);
                    ctx.bezierCurveTo(-42, 18, -22, 42, 12, 38);
                    ctx.bezierCurveTo(36, 34, 44, 10, 28, -14);
                    ctx.bezierCurveTo(14, -30, -22, -26, -36, -8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Bayangan sisi kanan-bawah badan & tekstur bulu tipis
                    ctx.fillStyle = featherDark;
                    ctx.beginPath();
                    ctx.moveTo(14, -18);
                    ctx.bezierCurveTo(38, -2, 36, 26, 12, 36);
                    ctx.quadraticCurveTo(22, 12, 14, -18);
                    ctx.closePath();
                    ctx.fill();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(-6, 16); ctx.lineTo(0, 21); ctx.lineTo(6, 16);
                    ctx.moveTo(8, 22);  ctx.lineTo(14, 27); ctx.lineTo(20, 22);
                    ctx.stroke();

                    // 5. Kepala & leher putih krem berbulu meruncing
                    ctx.save();
                    ctx.translate(-28, -14);
                    ctx.rotate(Math.sin(t * 6.5) * 0.04);

                    // Bulu leher bagian belakang & bawah (gerigi runcing khas gambar)
                    ctx.fillStyle = headWhite;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-24, -14);
                    ctx.bezierCurveTo(-24, -36, 4, -42, 22, -26);
                    ctx.lineTo(36, -28);
                    ctx.lineTo(28, -18);
                    ctx.lineTo(40, -14);
                    ctx.lineTo(28, -4);
                    ctx.lineTo(36, 6);
                    ctx.lineTo(22, 10);
                    ctx.lineTo(26, 22);
                    ctx.lineTo(12, 22);
                    ctx.lineTo(10, 34);
                    ctx.lineTo(-4, 26);
                    ctx.quadraticCurveTo(-24, 14, -24, -14);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Bayangan lembut di leher bawah
                    ctx.fillStyle = headShade;
                    ctx.beginPath();
                    ctx.moveTo(-16, 12);
                    ctx.quadraticCurveTo(2, 24, 18, 18);
                    ctx.lineTo(10, 32);
                    ctx.quadraticCurveTo(-8, 24, -16, 12);
                    ctx.closePath();
                    ctx.fill();

                    // Paruh kuning melengkung tajam + mulut terbuka
                    // Rahang bawah & lidah
                    ctx.fillStyle = '#E15B64';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.2;
                    ctx.beginPath();
                    ctx.moveTo(-22, 4);
                    ctx.quadraticCurveTo(-14, 16, -6, 6);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = talonShade;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.moveTo(-22, 2);
                    ctx.quadraticCurveTo(-34, 12, -44, 10);
                    ctx.quadraticCurveTo(-26, 18, -14, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Paruh atas kuning cerah besar
                    ctx.fillStyle = talonYellow;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-16, -14);
                    ctx.bezierCurveTo(-34, -18, -48, -8, -48, 4);
                    ctx.quadraticCurveTo(-48, 12, -42, 12);
                    ctx.quadraticCurveTo(-42, 2, -32, 0);
                    ctx.quadraticCurveTo(-22, -2, -16, 4);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Lubang hidung pada pangkal paruh
                    ctx.fillStyle = outline;
                    ctx.beginPath();
                    ctx.ellipse(-28, -8, 2.6, 1.8, -0.35, 0, Math.PI * 2);
                    ctx.fill();

                    // Alis tebal tegas & mata berkarakter
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4.6;
                    ctx.beginPath();
                    ctx.moveTo(-17, -24);
                    ctx.quadraticCurveTo(-6, -27, 3, -19);
                    ctx.stroke();

                    if (blink) {
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;
                        ctx.beginPath();
                        ctx.moveTo(-11, -13);
                        ctx.lineTo(-1, -13);
                        ctx.stroke();
                    } else {
                        ctx.fillStyle = outline;
                        ctx.beginPath();
                        ctx.arc(-6, -13, 6.8, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(-8, -15, 2.4, 0, Math.PI * 2);
                        ctx.arc(-3.5, -10.5, 1.1, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    ctx.restore(); // kepala
                    ctx.restore(); // elang

                } else if (id === 'bingkai_foto') {
                    // Bingkai Foto Collage Lengkap dengan Foto Pemandangan di Dalamnya
                    const shine = 0.25 + Math.sin(t * 3.5) * 0.12;
                    const frameW = 148;
                    const frameH = 124;
                    const fx = -frameW / 2;
                    const fy = -frameH / 2;

                    const px = -54;
                    const py = -42;
                    const pw = 108;
                    const ph = 84;

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // Bayangan bingkai foto
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
                    ctx.beginPath();
                    ctx.roundRect(fx + 6, fy + 8, frameW, frameH, 16);
                    ctx.fill();

                    // Gantungan kecil di bagian atas bingkai
                    ctx.strokeStyle = '#64748B';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-18, fy);
                    ctx.lineTo(0, fy - 18);
                    ctx.lineTo(18, fy);
                    ctx.stroke();

                    ctx.fillStyle = '#F59E0B';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(0, fy - 18, 6, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Badan bingkai kayu/collage warna-warni
                    const frameGrad = ctx.createLinearGradient(0, fy, 0, fy + frameH);
                    frameGrad.addColorStop(0, '#FBBF24');
                    frameGrad.addColorStop(0.5, '#F59E0B');
                    frameGrad.addColorStop(1, '#D97706');

                    ctx.fillStyle = frameGrad;
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.roundRect(fx, fy, frameW, frameH, 16);
                    ctx.fill();
                    ctx.stroke();

                    // Motif titik & aksen sudut pada bingkai luar
                    ctx.fillStyle = '#FEF3C7';
                    [
                        [fx + 14, fy + 14], [fx + frameW - 14, fy + 14],
                        [fx + 14, fy + frameH - 14], [fx + frameW - 14, fy + frameH - 14]
                    ].forEach(([dx, dy]) => {
                        ctx.beginPath();
                        ctx.arc(dx, dy, 4.2, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    // Mat board / tepi dalam foto
                    ctx.fillStyle = '#FFFBEB';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.roundRect(px - 6, py - 6, pw + 12, ph + 12, 8);
                    ctx.fill();
                    ctx.stroke();

                    // Area foto bergambar di dalam bingkai (di-clip agar rapi)
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(px, py, pw, ph);
                    ctx.clip();

                    // Langit gradasi pada foto
                    const skyGrad = ctx.createLinearGradient(0, py, 0, py + ph);
                    skyGrad.addColorStop(0, '#38BDF8');
                    skyGrad.addColorStop(0.68, '#E0F2FE');
                    skyGrad.addColorStop(0.68, '#86EFAC');
                    skyGrad.addColorStop(1, '#22C55E');
                    ctx.fillStyle = skyGrad;
                    ctx.fillRect(px, py, pw, ph);

                    // Matahari cerah dalam foto
                    ctx.fillStyle = '#FACC15';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.arc(px + 24, py + 22, 11, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Awan kecil dalam foto
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(px + 72, py + 20, 8, 0, Math.PI * 2);
                    ctx.arc(px + 80, py + 18, 10, 0, Math.PI * 2);
                    ctx.arc(px + 89, py + 21, 7.5, 0, Math.PI * 2);
                    ctx.fill();

                    // Gunung belakang (biru-hijau)
                    ctx.fillStyle = '#34D399';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(px + 26, py + ph);
                    ctx.lineTo(px + 62, py + 34);
                    ctx.lineTo(px + 98, py + ph);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Gunung depan (hijau cerah)
                    ctx.fillStyle = '#16A34A';
                    ctx.beginPath();
                    ctx.moveTo(px - 8, py + ph);
                    ctx.lineTo(px + 28, py + 42);
                    ctx.lineTo(px + 68, py + ph);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Bunga merah muda kecil di padang foto
                    ctx.fillStyle = '#FB7185';
                    ctx.beginPath();
                    ctx.arc(px + 82, py + ph - 12, 4.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#FDE047';
                    ctx.beginPath();
                    ctx.arc(px + 82, py + ph - 12, 2, 0, Math.PI * 2);
                    ctx.fill();

                    // Kilau kaca foto yang melintas halus
                    ctx.fillStyle = `rgba(255, 255, 255, ${shine})`;
                    ctx.beginPath();
                    ctx.moveTo(px - 10, py + ph);
                    ctx.lineTo(px + 24, py - 10);
                    ctx.lineTo(px + 44, py - 10);
                    ctx.lineTo(px + 10, py + ph);
                    ctx.closePath();
                    ctx.fill();

                    ctx.restore();

                    // Border tegas di sekeliling foto
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3.2;
                    ctx.strokeRect(px, py, pw, ph);

                    // 4 sudut penahan foto (photo corners) khas album/bingkai
                    ctx.fillStyle = '#F43F5E';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 2.5;
                    [
                        [px, py, 1, 1],
                        [px + pw, py, -1, 1],
                        [px, py + ph, 1, -1],
                        [px + pw, py + ph, -1, -1]
                    ].forEach(([cx, cy, sxCorner, syCorner]) => {
                        ctx.beginPath();
                        ctx.moveTo(cx, cy);
                        ctx.lineTo(cx + sxCorner * 14, cy);
                        ctx.lineTo(cx, cy + syCorner * 14);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                    });

                    ctx.restore();

                } else if (id === 'ikan') {
                    // Ikan Oranye & Krem: bentuk lebih nyata, wajah tetap lucu
                    const swimBob = Math.sin(t * 3.2) * 4;
                    const tailWag = Math.sin(t * 6) * 0.14;
                    const finWave = Math.sin(t * 7) * 0.12;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#5A230C';
                    const finCol = '#FF8A2A';
                    const finEdge = '#FFC46B';

                    ctx.save();
                    ctx.translate(0, swimBob);
                    ctx.rotate(Math.sin(t * 3.2 + 1) * 0.03);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // Helper sirip: bentuk + jari-jari halus yang memancar dari pangkal
                    const drawFin = (shape, root, tips) => {
                        const grad = ctx.createRadialGradient(root[0], root[1], 4, root[0], root[1], 48);
                        grad.addColorStop(0, '#E8590C');
                        grad.addColorStop(0.65, finCol);
                        grad.addColorStop(1, finEdge);

                        ctx.beginPath();
                        shape();
                        ctx.closePath();
                        ctx.fillStyle = grad;
                        ctx.fill();

                        ctx.strokeStyle = 'rgba(120, 45, 10, 0.55)';
                        ctx.lineWidth = 1.4;
                        tips.forEach(([x, y]) => {
                            ctx.beginPath();
                            ctx.moveTo(root[0], root[1]);
                            ctx.quadraticCurveTo((root[0] + x) / 2 - 3, (root[1] + y) / 2, x, y);
                            ctx.stroke();
                        });

                        ctx.beginPath();
                        shape();
                        ctx.closePath();
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.8;
                        ctx.stroke();
                    };

                    // 1. Ekor (mengibas dari pangkal ekor)
                    ctx.save();
                    ctx.translate(-42, 2);
                    ctx.rotate(tailWag);
                    drawFin(() => {
                        ctx.moveTo(4, -9);
                        ctx.bezierCurveTo(-14, -14, -24, -36, -46, -36);
                        ctx.bezierCurveTo(-36, -18, -30, -8, -29, 0);
                        ctx.bezierCurveTo(-30, 8, -36, 18, -46, 36);
                        ctx.bezierCurveTo(-24, 36, -14, 14, 4, 9);
                    }, [8, 0], [[-39, -32], [-32, -23], [-28, -12], [-26, 0], [-28, 12], [-32, 23], [-39, 32]]);
                    ctx.restore();

                    // 2. Sirip punggung, sirip perut & sirip anal
                    drawFin(() => {
                        ctx.moveTo(-28, -20);
                        ctx.bezierCurveTo(-26, -42, -6, -58 + finWave * 12, 20, -52 + finWave * 12);
                        ctx.quadraticCurveTo(14, -40, 26, -26);
                    }, [0, -22], [[-22, -37], [-11, -47], [2, -51], [14, -50]]);

                    drawFin(() => {
                        ctx.moveTo(8, 28);
                        ctx.quadraticCurveTo(8, 48, -8 + finWave * 14, 52);
                        ctx.quadraticCurveTo(-8, 40, -6, 28);
                    }, [4, 28], [[-4, 48], [-6, 42]]);

                    drawFin(() => {
                        ctx.moveTo(-14, 25);
                        ctx.quadraticCurveTo(-20, 40, -36 + finWave * 10, 40);
                        ctx.quadraticCurveTo(-30, 28, -34, 14);
                    }, [-22, 20], [[-24, 37], [-31, 38], [-31, 29]]);

                    // 3. Badan ramping: moncong di kanan, mengecil ke pangkal ekor
                    const bodyPath = () => {
                        ctx.beginPath();
                        ctx.moveTo(-44, -8);
                        ctx.bezierCurveTo(-24, -14, -8, -34, 20, -32);
                        ctx.bezierCurveTo(44, -30, 60, -12, 66, 3);
                        ctx.quadraticCurveTo(69, 9, 63, 13);
                        ctx.bezierCurveTo(52, 28, 36, 35, 14, 34);
                        ctx.bezierCurveTo(-12, 33, -24, 16, -44, 12); // tanpa closePath: sisi ekor menyatu
                    };

                    ctx.save();
                    bodyPath();
                    ctx.clip();

                    // Warna punggung gelap -> perut terang
                    const skin = ctx.createLinearGradient(0, -33, 0, 35);
                    skin.addColorStop(0, '#C93F06');
                    skin.addColorStop(0.35, '#F45D14');
                    skin.addColorStop(0.68, '#FF9A3C');
                    skin.addColorStop(1, '#FFF0C7');
                    ctx.fillStyle = skin;
                    ctx.fillRect(-48, -40, 120, 80);

                    // Sisik
                    ctx.strokeStyle = 'rgba(122, 40, 4, 0.35)';
                    ctx.lineWidth = 1.3;
                    for (let col = 0; col < 8; col++) {
                        for (let row = -3; row <= 3; row++) {
                            const x = -38 + col * 8;
                            const y = row * 9 + (col % 2) * 4.5;
                            ctx.beginPath();
                            ctx.arc(x, y, 5.5, Math.PI * 0.6, Math.PI * 1.4);
                            ctx.stroke();
                        }
                    }

                    // Kepala krem, dibatasi tutup insang
                    const gill = () => {
                        ctx.moveTo(26, -36);
                        ctx.bezierCurveTo(14, -16, 14, 18, 28, 38);
                    };
                    const headSkin = ctx.createLinearGradient(0, -32, 0, 34);
                    headSkin.addColorStop(0, '#F2B66B');
                    headSkin.addColorStop(0.4, '#FBE3AE');
                    headSkin.addColorStop(1, '#FFF8E4');
                    ctx.fillStyle = headSkin;
                    ctx.beginPath();
                    gill();
                    ctx.lineTo(74, 38);
                    ctx.lineTo(74, -36);
                    ctx.closePath();
                    ctx.fill();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    gill();
                    ctx.stroke();

                    // Kilap punggung
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-20, -14);
                    ctx.quadraticCurveTo(8, -33, 42, -20);
                    ctx.stroke();
                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.2;
                    bodyPath();
                    ctx.stroke();

                    // 4. Sirip dada di belakang insang
                    ctx.save();
                    ctx.translate(18, 13);
                    ctx.rotate(finWave * 1.6);
                    drawFin(() => {
                        ctx.moveTo(0, -4);
                        ctx.bezierCurveTo(-12, -10, -28, -4, -27, 8);
                        ctx.bezierCurveTo(-22, 17, -8, 12, 0, 4);
                    }, [0, 0], [[-23, -1], [-24, 6], [-19, 11], [-11, 11]]);
                    ctx.restore();

                    // 5. Mata besar & mengilap
                    if (blink) {
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.moveTo(34, -6);
                        ctx.quadraticCurveTo(43, 1, 52, -6);
                        ctx.stroke();
                    } else {
                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.6;
                        ctx.beginPath();
                        ctx.arc(43, -7, 11.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#1E1B18';
                        ctx.beginPath();
                        ctx.arc(45, -6.5, 7.8, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(42, -10, 3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.beginPath();
                        ctx.arc(48, -3.5, 1.3, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    // Pipi, lubang hidung & senyum
                    ctx.fillStyle = 'rgba(255, 110, 110, 0.4)';
                    ctx.beginPath();
                    ctx.ellipse(42, 14, 7, 4.5, 0, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = outline;
                    ctx.beginPath();
                    ctx.arc(59, -1, 1.4, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.8;
                    ctx.beginPath();
                    ctx.moveTo(66, 9);
                    ctx.quadraticCurveTo(58, 18, 50, 13);
                    ctx.stroke();

                    ctx.restore();

               } else if (id === 'jeruk') {
                    // Jeruk Utuh & Irisan Segar: tekstur nyata, wajah lucu
                    const sway = Math.sin(t * 3.4) * 0.04;
                    const leafFlutter = Math.sin(t * 5.2) * 0.07;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#6B2A08';
                    const TAU = Math.PI * 2;

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    const dot = (x, y, r, fill) => {
                        ctx.fillStyle = fill;
                        ctx.beginPath();
                        ctx.arc(x, y, r, 0, TAU);
                        ctx.fill();
                    };

                    // Bayangan lembut di lantai
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
                    ctx.beginPath();
                    ctx.ellipse(8, 59, 66, 9, 0, 0, TAU);
                    ctx.fill();

                    // 1. Buah jeruk utuh (bergoyang bertumpu di bagian bawah)
                    ctx.save();
                    ctx.translate(-20, 56);
                    ctx.rotate(sway);
                    ctx.translate(0, -50);

                    const fruitPath = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, -44);
                        ctx.bezierCurveTo(10, -52, 50, -42, 50, 2);
                        ctx.bezierCurveTo(50, 34, 26, 50, 0, 50);
                        ctx.bezierCurveTo(-26, 50, -50, 34, -50, 2);
                        ctx.bezierCurveTo(-50, -42, -10, -52, 0, -44);
                        ctx.closePath();
                    };

                    const skin = ctx.createRadialGradient(-18, -20, 4, 0, 2, 60);
                    skin.addColorStop(0, '#FFD07A');
                    skin.addColorStop(0.35, '#FF9A1F');
                    skin.addColorStop(0.75, '#F57208');
                    skin.addColorStop(1, '#C74A05');
                    ctx.fillStyle = skin;
                    fruitPath();
                    ctx.fill();

                    // Pori-pori kulit: tersebar merata, mengecil & merapat di tepi
                    ctx.save();
                    fruitPath();
                    ctx.clip();
                    for (let i = 1; i < 190; i++) {
                        const d = Math.sqrt(i / 190);
                        const a = i * 2.39996; // sudut emas
                        const x = Math.cos(a) * d * 48;
                        const y = Math.sin(a) * d * 47 + 2;
                        const r = 1.25 - d * 0.5;
                        dot(x, y, r, 'rgba(150, 55, 0, 0.3)');
                        dot(x + 0.8, y + 0.9, r * 0.7, 'rgba(255, 220, 160, 0.35)');
                    }
                    // Kilap lembut
                    const shine = ctx.createRadialGradient(-22, -22, 0, -22, -22, 18);
                    shine.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
                    shine.addColorStop(1, 'rgba(255, 255, 255, 0)');
                    ctx.fillStyle = shine;
                    ctx.fillRect(-44, -44, 44, 44);
                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3;
                    fruitPath();
                    ctx.stroke();

                    // Daun
                    ctx.save();
                    ctx.translate(1, -48);
                    ctx.rotate(-0.3 + leafFlutter);
                    const leaf = ctx.createLinearGradient(0, -16, 12, 14);
                    leaf.addColorStop(0, '#7ED957');
                    leaf.addColorStop(0.5, '#2FA33A');
                    leaf.addColorStop(1, '#17692A');
                    ctx.fillStyle = leaf;
                    ctx.strokeStyle = '#14451C';
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(10, -20, 34, -22, 52, -8);
                    ctx.bezierCurveTo(38, 12, 16, 16, 0, 0);
                    ctx.fill();
                    ctx.stroke();

                    ctx.strokeStyle = 'rgba(220, 252, 200, 0.8)';
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.moveTo(2, 0);
                    ctx.quadraticCurveTo(24, -3, 47, -8);
                    [[12, -1], [22, -3], [32, -5]].forEach(([x, y]) => {
                        ctx.moveTo(x, y);
                        ctx.quadraticCurveTo(x + 5, y - 5, x + 10, y - 8);
                        ctx.moveTo(x, y);
                        ctx.quadraticCurveTo(x + 5, y + 3, x + 9, y + 7);
                    });
                    ctx.stroke();
                    ctx.restore();

                    // Tangkai & kelopak kecil
                    ctx.strokeStyle = '#3F2A0E';
                    ctx.lineWidth = 7;
                    ctx.beginPath();
                    ctx.moveTo(0, -43);
                    ctx.quadraticCurveTo(0, -53, -6, -60);
                    ctx.stroke();
                    ctx.strokeStyle = '#8A6526';
                    ctx.lineWidth = 3.5;
                    ctx.stroke();
                    ctx.fillStyle = '#4F7A24';
                    ctx.beginPath();
                    ctx.ellipse(0, -43, 8, 3.5, 0, 0, TAU);
                    ctx.fill();

                    // Wajah lucu
                    [-20, 10].forEach(x => {
                        if (blink) {
                            ctx.strokeStyle = '#2A1405';
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(x - 6, -2);
                            ctx.quadraticCurveTo(x, 4, x + 6, -2);
                            ctx.stroke();
                        } else {
                            dot(x, -2, 7, '#2A1405');
                            dot(x - 2.2, -4.5, 2.6, '#FFFFFF');
                            dot(x + 2.4, 0.8, 1.2, '#FFFFFF');
                        }
                    });
                    ctx.fillStyle = 'rgba(230, 40, 40, 0.3)';
                    [-31, 20].forEach(x => {
                        ctx.beginPath();
                        ctx.ellipse(x, 10, 7, 4.5, 0, 0, TAU);
                        ctx.fill();
                    });
                    ctx.strokeStyle = '#2A1405';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-12, 9);
                    ctx.quadraticCurveTo(-5, 18, 2, 9);
                    ctx.stroke();
                    ctx.restore();

                    // 2. Irisan jeruk setengah lingkaran di depan kanan
                    ctx.save();
                    ctx.translate(35, 23);
                    ctx.rotate(-0.1);

                    const half = (r) => {
                        ctx.beginPath();
                        ctx.arc(0, 0, r, 0, Math.PI);
                        ctx.closePath();
                    };

                    // Kulit oranye, lapisan putih (pith), lalu dasar daging
                    ctx.fillStyle = '#F7780A';
                    half(37);
                    ctx.fill();
                    ctx.fillStyle = '#FFF3D6';
                    half(32.5);
                    ctx.fill();

                    const pulp = ctx.createRadialGradient(0, 0, 3, 0, 0, 29);
                    pulp.addColorStop(0, '#FFD45C');
                    pulp.addColorStop(0.6, '#FFAA1D');
                    pulp.addColorStop(1, '#F58207');

                    // Juring daging, dipisahkan selaput putih
                    const seg = Math.PI / 5;
                    for (let i = 0; i < 5; i++) {
                        const a1 = i * seg + 0.06;
                        const a2 = (i + 1) * seg - 0.06;
                        const mid = (a1 + a2) / 2;

                        ctx.fillStyle = pulp;
                        ctx.beginPath();
                        ctx.moveTo(Math.cos(mid) * 5, Math.sin(mid) * 5 + 0.5);
                        ctx.lineTo(Math.cos(a1) * 24, Math.sin(a1) * 24 + 1);
                        ctx.quadraticCurveTo(Math.cos(a1) * 30, Math.sin(a1) * 30 + 1,
                            Math.cos(mid) * 29.5, Math.sin(mid) * 29.5);
                        ctx.quadraticCurveTo(Math.cos(a2) * 30, Math.sin(a2) * 30 + 1,
                            Math.cos(a2) * 24, Math.sin(a2) * 24 + 1);
                        ctx.closePath();
                        ctx.fill();

                        // Bulir-bulir air memanjang
                        ctx.strokeStyle = 'rgba(255, 245, 200, 0.75)';
                        ctx.lineWidth = 1.8;
                        [[-0.12, 12, 18], [0.1, 15, 23], [-0.02, 21, 26]].forEach(([da, r1, r2]) => {
                            ctx.beginPath();
                            ctx.moveTo(Math.cos(mid + da) * r1, Math.sin(mid + da) * r1);
                            ctx.lineTo(Math.cos(mid + da * 1.3) * r2, Math.sin(mid + da * 1.3) * r2);
                            ctx.stroke();
                        });
                    }

                    // Kilau air di permukaan potongan
                    dot(-17, 9, 2.2, 'rgba(255, 255, 255, 0.85)');
                    dot(9, 19, 1.5, 'rgba(255, 255, 255, 0.85)');

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3;
                    half(37);
                    ctx.stroke();
                    ctx.restore();

                    ctx.restore();

                } else if (id === 'kucing') {
                    // Anak Kucing Oranye: berjalan 4 kaki, lalu melompat (berulang)

                    // ===== Pengaturan =====
                    const JELAJAH = 30;     // jarak mondar-mandir kiri/kanan (0 = jalan di tempat)
                    const TINGGI = 46;      // tinggi lompatan
                    const T_JALAN = 3.4;    // detik berjalan
                    const T_SIKLUS = 5.0;   // detik satu putaran (jalan + lompat)
                    const GROUND = 58;
                    const TAU = Math.PI * 2;

                    const outline = '#43200F';
                    const coat = '#F7942E';
                    const coatFar = '#D9731A';
                    const stripe = '#D4650F';
                    const cream = '#FDEBD3';
                    const dark = '#241008';

                    // ===== Waktu & gerak =====
                    const cyc = t % T_SIKLUS;
                    const smooth = (a, b, x) => {
                        const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
                        return u * u * (3 - 2 * u);
                    };
                    const walking = smooth(0, 0.25, cyc) * (1 - smooth(T_JALAN - 0.25, T_JALAN, cyc));

                    // fase lompat: ancang-ancang -> melayang -> mendarat
                    const j = cyc - T_JALAN;
                    const air = (j > 0.35 && j < 1.15) ? (j - 0.35) / 0.8 : 0; // 0..1 saat di udara
                    const flying = Math.sin(air * Math.PI);                     // 0..1..0
                    const crouch = smooth(0, 0.25, j) * (1 - smooth(0.28, 0.4, j))
                                 + smooth(1.1, 1.2, j) * (1 - smooth(1.25, 1.55, j));
                    const lift = flying * TINGGI;

                    // posisi mondar-mandir (hanya maju saat berjalan)
                    const walked = Math.floor(t / T_SIKLUS) * T_JALAN + Math.min(cyc, T_JALAN);
                    let posX = 0;
                    let facing = 1; // 1 = menghadap kiri, -1 = menghadap kanan
                    if (JELAJAH > 0) {
                        const p = (walked * 20) % (JELAJAH * 4);
                        if (p < JELAJAH) posX = -p;
                        else if (p < JELAJAH * 3) { posX = p - JELAJAH * 2; facing = -1; }
                        else posX = JELAJAH * 4 - p;
                    }

                    const step = (walked * 1.5) % 1;
                    const bodyY = Math.sin(step * TAU * 2) * 1.6 * walking + crouch * 9 - lift;
                    const tilt = air ? Math.cos(air * Math.PI) * 0.2 : 0; // moncong naik lalu turun
                    const blink = (t * 0.6) % 1 > 0.95;

                    // titik badan -> posisi setelah badan naik/turun/miring
                    const toWorld = ([x, y]) => {
                        const c = Math.cos(tilt), s = Math.sin(tilt);
                        return [x * c - (y - 22) * s, x * s + (y - 22) * c + 22 + bodyY];
                    };

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    ctx.translate(posX, 0);

                    // Bayangan mengecil saat melompat
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
                    ctx.beginPath();
                    ctx.ellipse(4, GROUND + 2, 56 - lift * 0.45, 7 - lift * 0.05, 0, 0, TAU);
                    ctx.fill();

                    ctx.scale(facing, 1);

                    const oval = (x, y, rx, ry, fill, rot = 0) => {
                        ctx.fillStyle = fill;
                        ctx.beginPath();
                        ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
                        ctx.fill();
                    };
                    const paint = (fill, width = 2.8) => {
                        ctx.fillStyle = fill;
                        ctx.fill();
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = width;
                        ctx.stroke();
                    };
                    const tabby = (x1, y1, cx, cy, x2, y2) => {
                        ctx.fillStyle = stripe;
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.quadraticCurveTo(cx, cy, x2, y2);
                        ctx.quadraticCurveTo(cx - 5, cy + 6, x1 - 3, y1 + 7);
                        ctx.fill();
                    };

                    // ===== Kaki =====
                    // offset: urutan langkah, back: kaki belakang, far: kaki sisi jauh
                    const drawLeg = (hipX, footX, offset, back, far) => {
                        const hip = toWorld([hipX, 22]);
                        const u = (step + offset) % 1;
                        // 65% menapak (geser ke belakang), 35% diangkat ke depan
                        const swing = u < 0.65 ? 0 : (u - 0.65) / 0.35;
                        const dx = u < 0.65 ? -10 + 20 * (u / 0.65) : 10 - 20 * smooth(0, 1, swing);
                        let fx = footX + dx * walking;
                        let fy = GROUND - 5 - Math.sin(swing * Math.PI) * 9 * walking;

                        // saat melayang: kaki depan menjulur ke depan, belakang ke belakang
                        if (air) {
                            const stretch = Math.cos(air * Math.PI); // awal: dorong, akhir: siap mendarat
                            const ax = back ? hipX + 24 + 10 * Math.max(0, stretch)
                                            : hipX - 28 - 8 * Math.max(0, stretch);
                            const ay = back ? 45 : 38 + 12 * Math.max(0, -stretch);
                            const target = toWorld([ax, ay]);
                            const k = Math.min(1, flying * 1.8);
                            fx += (target[0] - fx) * k;
                            fy += (target[1] - fy) * k;
                        }

                        const kneeX = (hip[0] + fx) / 2 + (back ? 9 : -2) + crouch * (back ? 6 : -5);
                        const kneeY = (hip[1] + fy) / 2 + 1;

                        [[outline, 5.4], [far ? coatFar : coat, 0]].forEach(([color, extra]) => {
                            ctx.strokeStyle = color;
                            ctx.lineWidth = (back ? 16 : 13) + extra;
                            ctx.beginPath();
                            ctx.moveTo(hip[0], hip[1]);
                            ctx.quadraticCurveTo(hip[0], hip[1] + 4, kneeX, kneeY);
                            ctx.stroke();
                            ctx.lineWidth = 11.5 + extra;
                            ctx.beginPath();
                            ctx.moveTo(kneeX, kneeY);
                            ctx.lineTo(fx, fy);
                            ctx.stroke();
                        });

                        // Telapak putih krem + garis jari
                        ctx.beginPath();
                        ctx.ellipse(fx - 3, fy + 1, 10, 6.2, 0, 0, TAU);
                        paint(far ? '#EBCFAE' : cream, 2.6);
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        [-8, -3].forEach(x => {
                            ctx.moveTo(fx + x, fy + 2);
                            ctx.lineTo(fx + x, fy + 6);
                        });
                        ctx.stroke();
                    };

                    // Kaki sisi jauh (di belakang badan)
                    drawLeg(-4, -8, 0.75, false, true);
                    drawLeg(40, 44, 0.25, true, true);

                    // ===== Ekor & badan =====
                    ctx.save();
                    ctx.translate(0, bodyY);
                    ctx.translate(0, 22);
                    ctx.rotate(tilt);
                    ctx.translate(0, -22);

                    ctx.save();
                    ctx.translate(40, 14);
                    ctx.rotate(Math.sin(t * 4) * 0.12 - flying * 0.2);
                    const tail = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, 2);
                        ctx.bezierCurveTo(32, 8, 34, -12, 24, -26);
                        ctx.bezierCurveTo(14, -40, 22, -56, 42, -48);
                    };
                    [[outline, 17], [coat, 11.5]].forEach(([c, w]) => {
                        ctx.strokeStyle = c;
                        ctx.lineWidth = w;
                        tail();
                        ctx.stroke();
                    });
                    ctx.strokeStyle = stripe;
                    ctx.lineCap = 'butt';
                    ctx.setLineDash([6, 10]);
                    tail();
                    ctx.stroke();
                    // ujung ekor krem
                    ctx.strokeStyle = cream;
                    ctx.lineCap = 'round';
                    ctx.setLineDash([]);
                    ctx.beginPath();
                    ctx.moveTo(27, -49);
                    ctx.quadraticCurveTo(34, -52, 42, -48);
                    ctx.stroke();
                    ctx.restore();

                    const body = () => {
                        ctx.beginPath();
                        ctx.moveTo(-34, 0);
                        ctx.bezierCurveTo(-14, -2, 4, 8, 24, 5);
                        ctx.bezierCurveTo(48, 2, 56, 18, 48, 32);
                        ctx.bezierCurveTo(40, 44, 20, 38, 4, 38);
                        ctx.bezierCurveTo(-16, 44, -36, 36, -38, 20);
                        ctx.closePath();
                    };
                    body();
                    ctx.fillStyle = coat;
                    ctx.fill();
                    ctx.save();
                    ctx.clip();
                    oval(6, 42, 44, 10, '#E57E1C');
                    tabby(14, 3, 14, 14, 10, 22);
                    tabby(28, 3, 29, 13, 25, 21);
                    tabby(42, 7, 41, 15, 37, 20);
                    ctx.restore();
                    body();
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.8;
                    ctx.stroke();
                    ctx.restore();

                    // Kaki sisi dekat (di depan badan)
                    drawLeg(-22, -28, 0.25, false, false);
                    drawLeg(28, 27, 0.75, true, false);

                    // ===== Dada berbulu & kepala =====
                    ctx.save();
                    ctx.translate(0, bodyY);
                    ctx.translate(0, 22);
                    ctx.rotate(tilt);
                    ctx.translate(0, -22);

                    // Jumbai dada krem
                    ctx.beginPath();
                    ctx.moveTo(-46, -2);
                    ctx.quadraticCurveTo(-42, 14, -39, 18);
                    ctx.lineTo(-34, 17);
                    ctx.quadraticCurveTo(-34, 26, -26, 31);
                    ctx.lineTo(-24, 24);
                    ctx.quadraticCurveTo(-19, 29, -13, 29);
                    ctx.quadraticCurveTo(-15, 24, -13, 20);
                    ctx.quadraticCurveTo(-4, 14, -4, -2);
                    paint(cream);

                    ctx.translate(-24, -22);
                    ctx.rotate(Math.sin(step * TAU * 2) * 0.025 * walking);

                    // Telinga
                    [-1, 1].forEach(s => {
                        ctx.save();
                        ctx.scale(s, 1);
                        ctx.beginPath();
                        ctx.moveTo(12, -26);
                        ctx.quadraticCurveTo(26, -44, 40, -48);
                        ctx.quadraticCurveTo(44, -28, 36, -6);
                        paint(coat);
                        ctx.fillStyle = '#F9879A';
                        ctx.beginPath();
                        ctx.moveTo(19, -26);
                        ctx.quadraticCurveTo(28, -39, 36, -42);
                        ctx.quadraticCurveTo(38, -28, 33, -15);
                        ctx.fill();
                        ctx.fillStyle = cream;
                        ctx.beginPath();
                        ctx.moveTo(33, -14);
                        ctx.lineTo(27, -27);
                        ctx.lineTo(30, -22);
                        ctx.lineTo(20, -25);
                        ctx.lineTo(28, -15);
                        ctx.fill();
                        ctx.restore();
                    });

                    // Bentuk kepala: lebar, dengan jumbai pipi
                    const head = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, -32);
                        ctx.bezierCurveTo(26, -32, 38, -16, 38, 0);
                        ctx.quadraticCurveTo(40, 9, 48, 13);
                        ctx.lineTo(39, 15);
                        ctx.quadraticCurveTo(40, 18, 43, 21);
                        ctx.quadraticCurveTo(24, 31, 0, 31);
                        ctx.quadraticCurveTo(-24, 31, -43, 21);
                        ctx.quadraticCurveTo(-40, 18, -39, 15);
                        ctx.lineTo(-48, 13);
                        ctx.quadraticCurveTo(-40, 9, -38, 0);
                        ctx.bezierCurveTo(-38, -16, -26, -32, 0, -32);
                        ctx.closePath();
                    };
                    head();
                    ctx.fillStyle = coat;
                    ctx.fill();

                    ctx.save();
                    ctx.clip();
                    // Loreng dahi & samping
                    [[-14, -3], [0, 0], [14, 3]].forEach(([x, lean]) => {
                        ctx.fillStyle = stripe;
                        ctx.beginPath();
                        ctx.moveTo(x + lean - 4.5, -34);
                        ctx.lineTo(x + lean + 4.5, -34);
                        ctx.quadraticCurveTo(x + 2, -24, x, -17);
                        ctx.quadraticCurveTo(x - 2, -24, x + lean - 4.5, -34);
                        ctx.fill();
                    });
                    [-1, 1].forEach(s => {
                        ctx.save();
                        ctx.scale(s, 1);
                        tabby(42, -4, 34, -2, 28, 3);
                        ctx.restore();
                    });
                    // Moncong & dagu krem
                    ctx.fillStyle = cream;
                    ctx.beginPath();
                    ctx.moveTo(-46, 14);
                    ctx.quadraticCurveTo(-18, 18, -8, 9);
                    ctx.quadraticCurveTo(0, 4, 8, 9);
                    ctx.quadraticCurveTo(18, 18, 46, 14);
                    ctx.lineTo(46, 36);
                    ctx.lineTo(-46, 36);
                    ctx.fill();
                    ctx.restore();

                    head();
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.8;
                    ctx.stroke();

                    // Alis titik
                    oval(-15, -17, 3.6, 2, '#C4570A', -0.35);
                    oval(15, -17, 3.6, 2, '#C4570A', 0.35);

                    // Mata hijau besar
                    [-17, 17].forEach(ex => {
                        if (blink) {
                            ctx.strokeStyle = dark;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(ex - 10, -1);
                            ctx.quadraticCurveTo(ex, 6, ex + 10, -1);
                            ctx.stroke();
                            return;
                        }
                        ctx.beginPath();
                        ctx.ellipse(ex, -1, 12, 12, 0, 0, TAU);
                        paint('#FFFFFF', 3);
                        const iris = ctx.createLinearGradient(ex, -11, ex, 9);
                        iris.addColorStop(0, '#1F6B22');
                        iris.addColorStop(0.55, '#4CB031');
                        iris.addColorStop(1, '#B9E86A');
                        oval(ex, -0.5, 10, 10.5, iris);
                        oval(ex, -1, 5.5, 6.5, dark);
                        oval(ex + 3.5, -5, 3.2, 3.2, '#FFFFFF');
                        oval(ex - 3.5, 4, 1.4, 1.4, '#FFFFFF');
                    });

                    // Hidung & mulut
                    ctx.beginPath();
                    ctx.moveTo(-5.5, 10);
                    ctx.quadraticCurveTo(0, 7, 5.5, 10);
                    ctx.quadraticCurveTo(4, 15, 0, 16.5);
                    ctx.quadraticCurveTo(-4, 15, -5.5, 10);
                    paint('#C0392B', 2);
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(0, 16.5);
                    ctx.lineTo(0, 19);
                    ctx.moveTo(-8, 19);
                    ctx.quadraticCurveTo(-4, 24, 0, 19);
                    ctx.quadraticCurveTo(4, 24, 8, 19);
                    ctx.stroke();

                    // Kumis
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    [-1, 1].forEach(s => {
                        ctx.moveTo(s * 22, 13);
                        ctx.quadraticCurveTo(s * 38, 9, s * 54, 7);
                        ctx.moveTo(s * 22, 18);
                        ctx.quadraticCurveTo(s * 38, 18, s * 53, 21);
                    });
                    ctx.stroke();

                    ctx.restore(); // kepala
                    ctx.restore(); // kucing

               } else if (id === 'lampu') {
                    // Lampu Bohlam Lucu dengan Efek Menyala
                    const isLit = tr.activeMotion === 'glow' || motion === 'glow' || !motion || motion === 'auto';
                    const bob = Math.sin(t * 4.2) * 2.5;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#2B1E19';
                    const bulbLitGrad = ctx.createRadialGradient(-12, -24, 8, 0, -12, 64);
                    bulbLitGrad.addColorStop(0, '#FFFBEB');
                    bulbLitGrad.addColorStop(0.55, '#FEF08A');
                    bulbLitGrad.addColorStop(1, '#FDE047');

                    const bulbOffGrad = ctx.createRadialGradient(-12, -24, 8, 0, -12, 64);
                    bulbOffGrad.addColorStop(0, '#F1F5F9');
                    bulbOffGrad.addColorStop(1, '#CBD5E1');

                    ctx.save();
                    ctx.translate(0, bob);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Cahaya latar & sinar garis di sekeliling lampu saat menyala
                    if (isLit) {
                        const glowAlpha = 0.42 + Math.sin(t * 6) * 0.16;
                        const rad = ctx.createRadialGradient(0, -14, 12, 0, -14, 125);
                        rad.addColorStop(0, `rgba(254, 240, 138, ${glowAlpha + 0.35})`);
                        rad.addColorStop(0.6, `rgba(253, 224, 71, ${glowAlpha * 0.45})`);
                        rad.addColorStop(1, 'rgba(254, 240, 138, 0)');
                        ctx.fillStyle = rad;
                        ctx.beginPath();
                        ctx.arc(0, -14, 125, 0, Math.PI * 2);
                        ctx.fill();

                        const rayAngles = [
                            -2.65, -2.2, -1.72, -1.42, -0.95, -0.5,
                            0.28, 0.62, 2.52, 2.86
                        ];
                        ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
                        ctx.lineWidth = 3.2;
                        rayAngles.forEach((ang, idx) => {
                            const pulse = Math.sin(t * 7 + idx) * 3;
                            const rIn = 58;
                            const rOut = 72 + pulse;
                            ctx.beginPath();
                            ctx.moveTo(Math.cos(ang) * rIn, -16 + Math.sin(ang) * rIn);
                            ctx.lineTo(Math.cos(ang) * rOut, -16 + Math.sin(ang) * rOut);
                            ctx.stroke();
                        });
                    }

                    // 2. Ulir fitting logam di bagian bawah bohlam
                    const baseTop = 26;
                    const baseW = 34;

                    ctx.fillStyle = '#94A3B8';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.roundRect(-baseW / 2, baseTop, baseW, 24, [4, 4, 8, 8]);
                    ctx.fill();
                    ctx.stroke();

                    // Garis ulir fitting & bayangan
                    ctx.fillStyle = '#64748B';
                    [baseTop + 6, baseTop + 14].forEach(ry => {
                        ctx.beginPath();
                        ctx.roundRect(-baseW / 2 + 1, ry, baseW - 2, 4.5, 2);
                        ctx.fill();
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.4;
                        ctx.stroke();
                    });

                    // Ujung kontak bawah fitting
                    ctx.fillStyle = '#3F2E26';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.moveTo(-11, baseTop + 24);
                    ctx.lineTo(11, baseTop + 24);
                    ctx.quadraticCurveTo(9, baseTop + 33, 0, baseTop + 33);
                    ctx.quadraticCurveTo(-9, baseTop + 33, -11, baseTop + 24);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // 3. Badan kaca bohlam berbentuk tetes/bulb bulat
                    ctx.fillStyle = isLit ? bulbLitGrad : bulbOffGrad;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4.2;
                    ctx.beginPath();
                    ctx.moveTo(-18, baseTop);
                    ctx.bezierCurveTo(-18, 10, -44, 0, -44, -22);
                    ctx.arc(0, -22, 44, Math.PI, 0, false);
                    ctx.bezierCurveTo(44, 0, 18, 10, 18, baseTop);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Clip ke dalam kaca bohlam untuk filamen & kilau
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-18, baseTop);
                    ctx.bezierCurveTo(-18, 10, -44, 0, -44, -22);
                    ctx.arc(0, -22, 44, Math.PI, 0, false);
                    ctx.bezierCurveTo(44, 0, 18, 10, 18, baseTop);
                    ctx.closePath();
                    ctx.clip();

                    // Kilau / highlight kaca di sisi kiri & kanan
                    ctx.fillStyle = isLit ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.45)';
                    ctx.beginPath();
                    ctx.ellipse(-34, -22, 5.5, 18, -0.18, 0, Math.PI * 2);
                    ctx.ellipse(34, -22, 4.5, 15, 0.18, 0, Math.PI * 2);
                    ctx.fill();

                    // Batang filamen tengah & kawat melingkar lucu
                    ctx.fillStyle = isLit ? '#FBBF24' : '#94A3B8';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.6;
                    ctx.beginPath();
                    ctx.roundRect(-7, 6, 14, 22, 4);
                    ctx.fill();
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.roundRect(-3, -6, 6, 14, 2.5);
                    ctx.fill();
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.arc(0, 4, 5.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Kawat spiral tipis kiri & kanan
                    ctx.strokeStyle = isLit ? '#D97706' : '#475569';
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.moveTo(-3, -3);
                    ctx.bezierCurveTo(-12, -12, -18, 4, -8, 4);
                    ctx.bezierCurveTo(-3, 4, -4, -3, -3, -3);
                    ctx.moveTo(3, -3);
                    ctx.bezierCurveTo(12, -12, 18, 4, 8, 4);
                    ctx.bezierCurveTo(3, 4, 4, -3, 3, -3);
                    ctx.stroke();

                    ctx.restore();

                    // 4. Wajah imut di bagian atas-tengah bohlam
                    const faceY = -18;

                    // Pipi merona merah muda lembut
                    ctx.fillStyle = '#F9A8D4';
                    ctx.beginPath();
                    ctx.ellipse(-24, faceY + 7, 6.2, 3.8, -0.1, 0, Math.PI * 2);
                    ctx.ellipse(24, faceY + 7, 6.2, 3.8, 0.1, 0, Math.PI * 2);
                    ctx.fill();

                    // Mata kiri & kanan
                    const drawBulbEye = (ex, ey) => {
                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3.2;
                            ctx.beginPath();
                            ctx.moveTo(ex - 6, ey);
                            ctx.lineTo(ex + 6, ey);
                            ctx.stroke();
                            return;
                        }
                        ctx.fillStyle = outline;
                        ctx.beginPath();
                        ctx.ellipse(ex, ey, 6.4, 7.6, 0, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(ex - 2.2, ey - 2.6, 2.4, 0, Math.PI * 2);
                        ctx.arc(ex + 2.2, ey + 2.4, 1.1, 0, Math.PI * 2);
                        ctx.fill();
                    };

                    drawBulbEye(-14, faceY);
                    drawBulbEye(14, faceY);

                    // Senyum manis di antara mata
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.4;
                    ctx.beginPath();
                    ctx.arc(0, faceY + 2, 6.2, 0.18 * Math.PI, 0.82 * Math.PI);
                    ctx.stroke();

                    ctx.restore();

                } else if (id === 'mobil lucu') {
                    // Mobil Realistis Lucu Perspektif 3/4 Sesuai Referensi Gambar
                    const engineBounce = Math.sin(t * 14) * 1.1;
                    const driveBob = Math.sin(t * 5.2) * 2.2;
                    const wheelSpin = t * 6.5;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#1E1B18';
                    const bodyMain = '#EA580C';
                    const bodyHighlight = '#FB923C';
                    const bodyShade = '#C2410C';
                    const glassFill = '#8CC5C8';
                    const glassLight = '#BCE3E5';
                    const bumperGray = '#78848C';
                    const tireDark = '#374151';
                    const rimSilver = '#9CA3AF';

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan elips di bawah mobil
                    ctx.fillStyle = 'rgba(30, 41, 59, 0.28)';
                    ctx.beginPath();
                    ctx.ellipse(2, 48, 72, 13, -0.05, 0, Math.PI * 2);
                    ctx.fill();

                    // Terapkan getaran mesin halus pada badan mobil
                    ctx.save();
                    ctx.translate(0, engineBounce + driveBob);

                    // 2. Roda depan-kiri (terlihat sebagian di bawah bumper kiri)
                    ctx.fillStyle = '#1F2937';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.ellipse(-44, 34, 15, 11, 0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // 3. Spion kiri (di belakang pilar kaca depan)
                    ctx.fillStyle = tireDark;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.ellipse(-42, -14, 7.5, 9.5, -0.2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // 4. Bodi utama mobil (atap melengkung + kap depan + buritan)
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-64, 22);
                    ctx.bezierCurveTo(-68, 4, -56, -8, -40, -14);
                    ctx.bezierCurveTo(-32, -38, -18, -50, 8, -50);
                    ctx.bezierCurveTo(38, -50, 54, -34, 60, -8);
                    ctx.bezierCurveTo(72, -2, 74, 14, 68, 26);
                    ctx.bezierCurveTo(46, 36, -12, 42, -64, 22);
                    ctx.closePath();

                    const bodyGrad = ctx.createLinearGradient(-30, -50, 40, 38);
                    bodyGrad.addColorStop(0, bodyHighlight);
                    bodyGrad.addColorStop(0.45, bodyMain);
                    bodyGrad.addColorStop(1, bodyShade);
                    ctx.fillStyle = bodyGrad;
                    ctx.fill();
                    ctx.clip();

                    // Highlight kilau pada atap & kap mesin
                    ctx.fillStyle = 'rgba(255, 237, 213, 0.36)';
                    ctx.beginPath();
                    ctx.ellipse(4, -44, 26, 4.5, 0.04, 0, Math.PI * 2);
                    ctx.ellipse(-26, -7, 16, 4.5, -0.15, 0, Math.PI * 2);
                    ctx.fill();

                    // Bayangan sisi kanan & bawah bodi
                    ctx.fillStyle = 'rgba(124, 45, 18, 0.25)';
                    ctx.beginPath();
                    ctx.moveTo(14, -48);
                    ctx.bezierCurveTo(48, -42, 66, -16, 70, 26);
                    ctx.lineTo(14, 38);
                    ctx.closePath();
                    ctx.fill();

                    ctx.restore();

                    // Garis luar bodi utama mobil
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4.2;
                    ctx.beginPath();
                    ctx.moveTo(-64, 22);
                    ctx.bezierCurveTo(-68, 4, -56, -8, -40, -14);
                    ctx.bezierCurveTo(-32, -38, -18, -50, 8, -50);
                    ctx.bezierCurveTo(38, -50, 54, -34, 60, -8);
                    ctx.bezierCurveTo(72, -2, 74, 14, 68, 26);
                    ctx.bezierCurveTo(46, 36, -12, 42, -64, 22);
                    ctx.closePath();
                    ctx.stroke();

                    // 5. Kaca depan & setir kemudi di dalamnya
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-34, -12);
                    ctx.bezierCurveTo(-28, -32, -18, -40, 2, -40);
                    ctx.bezierCurveTo(18, -40, 22, -34, 18, -10);
                    ctx.quadraticCurveTo(-8, -8, -34, -12);
                    ctx.closePath();
                    ctx.fillStyle = glassFill;
                    ctx.fill();
                    ctx.clip();

                    // Pantulan cahaya diagonal kaca depan
                    ctx.fillStyle = glassLight;
                    ctx.beginPath();
                    ctx.moveTo(-32, -10);
                    ctx.lineTo(-10, -42);
                    ctx.lineTo(4, -42);
                    ctx.lineTo(-18, -10);
                    ctx.closePath();
                    ctx.fill();

                    // Lingkar setir kemudi terlihat di balik kaca depan
                    ctx.strokeStyle = '#3B6E73';
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(4, -6, 11, Math.PI, 0, false);
                    ctx.stroke();

                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.moveTo(-34, -12);
                    ctx.bezierCurveTo(-28, -32, -18, -40, 2, -40);
                    ctx.bezierCurveTo(18, -40, 22, -34, 18, -10);
                    ctx.quadraticCurveTo(-8, -8, -34, -12);
                    ctx.closePath();
                    ctx.stroke();

                    // 6. Jendela samping kanan (terbagi pilar tengah)
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(25, -10);
                    ctx.bezierCurveTo(27, -30, 32, -38, 42, -37);
                    ctx.bezierCurveTo(51, -35, 55, -22, 56, -8);
                    ctx.quadraticCurveTo(40, -6, 25, -10);
                    ctx.closePath();
                    ctx.fillStyle = glassFill;
                    ctx.fill();
                    ctx.clip();

                    // Pantulan cahaya jendela samping
                    ctx.fillStyle = glassLight;
                    ctx.fillRect(25, -38, 12, 32);

                    // Pilar pembagi jendela
                    ctx.fillStyle = '#374151';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(39, -39);
                    ctx.lineTo(44, -39);
                    ctx.lineTo(47, -6);
                    ctx.lineTo(42, -6);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.moveTo(25, -10);
                    ctx.bezierCurveTo(27, -30, 32, -38, 42, -37);
                    ctx.bezierCurveTo(51, -35, 55, -22, 56, -8);
                    ctx.quadraticCurveTo(40, -6, 25, -10);
                    ctx.closePath();
                    ctx.stroke();

                    // Garis pintu & gagang pintu samping
                    ctx.strokeStyle = bodyShade;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(24, -6);
                    ctx.quadraticCurveTo(22, 12, 26, 28);
                    ctx.moveTo(46, -5);
                    ctx.quadraticCurveTo(48, 8, 46, 22);
                    ctx.stroke();

                    ctx.fillStyle = tireDark;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.roundRect(35, -1, 9, 4, 2);
                    ctx.fill();
                    ctx.stroke();

                    // 7. Spion kanan (di depan pilar jendela samping)
                    ctx.fillStyle = tireDark;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.ellipse(30, -9, 9.5, 8.5, 0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // 8. Sepasang lampu depan bulat seperti mata lucu + senyum di kap depan
                    const drawHeadlightEye = (ex, ey, rx, ry) => {
                        ctx.save();
                        ctx.translate(ex, ey);

                        // Bingkai lampu krem
                        ctx.fillStyle = '#FEF3C7';
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.8;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, rx, ry, -0.06, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3.4;
                            ctx.beginPath();
                            ctx.moveTo(-rx * 0.55, 0);
                            ctx.lineTo(rx * 0.55, 0);
                            ctx.stroke();
                        } else {
                            // Pupil bulat hitam
                            ctx.fillStyle = outline;
                            ctx.beginPath();
                            ctx.ellipse(1, 0.5, rx * 0.62, ry * 0.66, -0.06, 0, Math.PI * 2);
                            ctx.fill();

                            // Kilau mata putih
                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.arc(-rx * 0.18, -ry * 0.24, rx * 0.24, 0, Math.PI * 2);
                            ctx.fill();
                        }
                        ctx.restore();
                    };

                    drawHeadlightEye(-52, 8, 11.5, 13.5);
                    drawHeadlightEye(-11, 13, 13, 15);

                    // Senyum mungil di antara kedua lampu depan
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.arc(-33, 15, 8.5, 0.15 * Math.PI, 0.85 * Math.PI);
                    ctx.stroke();

                    // 9. Bumper depan abu-abu metalik + lampu sein oranye
                    ctx.fillStyle = bumperGray;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(-66, 20);
                    ctx.quadraticCurveTo(-34, 29, -4, 28);
                    ctx.quadraticCurveTo(2, 34, -4, 39);
                    ctx.quadraticCurveTo(-36, 40, -66, 29);
                    ctx.quadraticCurveTo(-70, 24, -66, 20);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Lampu sein oranye kecil di bumper kanan
                    ctx.fillStyle = '#F59E0B';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.6;
                    ctx.beginPath();
                    ctx.ellipse(-11, 33.5, 4.5, 3, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.restore(); // tutup getaran bodi agar roda tetap menapak di tanah

                    // 10. Roda depan-kanan & roda belakang-kanan (perspektif 3/4 berputar)
                    const drawPerspectiveWheel = (wx, wy, rx, ry) => {
                        ctx.save();
                        ctx.translate(wx, wy);

                        // Lengkungan spakbor hitam di atas roda
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.ellipse(0, -1, rx + 2.5, ry + 2.5, 0.18, Math.PI * 0.95, Math.PI * 2.02);
                        ctx.stroke();

                        // Ban luar gelap
                        ctx.fillStyle = tireDark;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, rx, ry, 0.18, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Velg abu-abu perak
                        ctx.fillStyle = rimSilver;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.ellipse(1.5, 0.5, rx * 0.56, ry * 0.58, 0.18, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Baut/jeruji velg berputar
                        ctx.fillStyle = outline;
                        for (let s = 0; s < 3; s++) {
                            const ang = wheelSpin + (s * Math.PI * 2) / 3;
                            const bx = 1.5 + Math.cos(ang) * (rx * 0.28);
                            const by = 0.5 + Math.sin(ang) * (ry * 0.3);
                            ctx.beginPath();
                            ctx.arc(bx, by, 1.6, 0, Math.PI * 2);
                            ctx.fill();
                        }

                        // Dop tengah velg
                        ctx.fillStyle = tireDark;
                        ctx.beginPath();
                        ctx.ellipse(2, 0.5, rx * 0.2, ry * 0.22, 0.18, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.restore();
                    };

                    drawPerspectiveWheel(12, 32, 16.5, 20.5);
                    drawPerspectiveWheel(56, 22, 13.5, 17);

                    ctx.restore();

                    } else if (id === 'mobil') {
                    // Mobil Klasik Samping Biru Muda (Di-Flip Menghadap ke Kiri)
                    const flipX = -1; // ubah ke 1 jika ingin menghadap ke kanan lagi
                    const moveDir = (tr && typeof tr.vx === 'number' && Math.abs(tr.vx) > 0.01)
                        ? Math.sign(tr.vx)
                        : flipX; // default maju sesuai arah hadap mobil (-1 = kiri)

                    const driveBob = Math.sin(t * 7.5) * 2;
                    const wheelSpin = t * 7.5 * moveDir;
                    const roadScroll = ((t * 58 * moveDir) % 36 + 36) % 36;

                    const outline = '#111827';
                    const carBlue = '#5AC4EC';
                    const windowCyan = '#CFFAFE';
                    const bumperGray = '#7D868E';
                    const tireBlack = '#18181B';
                    const wheelWhite = '#FFFFFF';

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Garis jalan terputus-putus di bawah ban (bergerak berlawanan arah maju)
                    const roadY = 42;
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(-82, roadY - 6, 164, 12);
                    ctx.clip();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4.5;
                    for (let x = -110 - roadScroll; x <= 110; x += 36) {
                        ctx.beginPath();
                        ctx.moveTo(x, roadY);
                        ctx.lineTo(x + 20, roadY);
                        ctx.stroke();
                    }
                    ctx.restore();

                    // Terapkan flip horizontal pada keseluruhan mobil
                    ctx.save();
                    ctx.scale(flipX, 1);

                    // Terapkan getaran melaju halus pada bodi mobil
                    ctx.save();
                    ctx.translate(0, driveBob);

                    // 2. Bumper depan & bumper belakang
                    const drawBumper = (bx, by) => {
                        ctx.fillStyle = bumperGray;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.roundRect(bx - 13, by - 7, 26, 14, 7);
                        ctx.fill();
                        ctx.stroke();

                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.4;
                        ctx.beginPath();
                        ctx.moveTo(bx - 10, by);
                        ctx.lineTo(bx + 10, by);
                        ctx.stroke();
                    };

                    drawBumper(-66, 16);
                    drawBumper(68, 22);

                    // 3. Bodi utama mobil klasik melengkung
                    ctx.fillStyle = carBlue;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 4.2;
                    ctx.beginPath();
                    ctx.moveTo(-64, 16);
                    ctx.bezierCurveTo(-60, -4, -36, -12, -22, -10);
                    ctx.bezierCurveTo(-16, -34, -2, -46, 16, -46);
                    ctx.bezierCurveTo(44, -46, 62, -26, 72, 16);
                    ctx.lineTo(54, 22);
                    ctx.lineTo(-42, 22);
                    ctx.lineTo(-64, 16);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Garis kap depan melengkung & pilar tengah pintu
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.moveTo(-54, 6);
                    ctx.quadraticCurveTo(-34, -4, -18, -8);
                    ctx.stroke();

                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.moveTo(14, -46);
                    ctx.lineTo(14, 22);
                    ctx.stroke();

                    // Garis horizontal bodi & gagang pintu
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-22, -2);
                    ctx.lineTo(44, -2);
                    ctx.stroke();

                    ctx.fillStyle = bumperGray;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.8;
                    ctx.beginPath();
                    ctx.roundRect(4, -5, 11, 5, 2.5);
                    ctx.fill();
                    ctx.stroke();

                    // Aksen titik/garis kecil di sisi bodi
                    ctx.fillStyle = '#BAE6FD';
                    ctx.fillRect(-34, -5, 14, 2.5);
                    ctx.fillRect(20, -5, 11, 2.5);

                    // Kisi ventilasi belakang
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.6;
                    [[-6, -4], [-2, 0], [2, 4], [6, 8]].forEach(([dx, dy]) => {
                        ctx.beginPath();
                        ctx.moveTo(54 + dx, -4 + dy);
                        ctx.lineTo(59 + dx, 2 + dy);
                        ctx.stroke();
                    });

                    // 4. Dua jendela samping melengkung + kilau diagonal
                    const drawSideWindow = (wx, wy, ww, wh, isRear) => {
                        ctx.save();
                        ctx.translate(wx, wy);
                        ctx.fillStyle = windowCyan;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.8;

                        ctx.beginPath();
                        if (!isRear) {
                            ctx.moveTo(-ww * 0.45, wh * 0.42);
                            ctx.quadraticCurveTo(-ww * 0.35, -wh * 0.48, ww * 0.38, -wh * 0.48);
                            ctx.quadraticCurveTo(ww * 0.48, -wh * 0.45, ww * 0.48, wh * 0.36);
                            ctx.quadraticCurveTo(ww * 0.45, wh * 0.48, -ww * 0.38, wh * 0.48);
                            ctx.quadraticCurveTo(-ww * 0.5, wh * 0.48, -ww * 0.45, wh * 0.42);
                        } else {
                            ctx.moveTo(-ww * 0.46, -wh * 0.42);
                            ctx.quadraticCurveTo(ww * 0.25, -wh * 0.5, ww * 0.46, 0);
                            ctx.quadraticCurveTo(ww * 0.48, wh * 0.45, ww * 0.2, wh * 0.48);
                            ctx.lineTo(-ww * 0.44, wh * 0.48);
                            ctx.quadraticCurveTo(-ww * 0.5, wh * 0.45, -ww * 0.46, -wh * 0.42);
                        }
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Kilau diagonal tipis pada kaca
                        ctx.strokeStyle = '#7DD3FC';
                        ctx.lineWidth = 2.2;
                        ctx.beginPath();
                        ctx.moveTo(-ww * 0.16, wh * 0.24);
                        ctx.lineTo(ww * 0.14, -wh * 0.18);
                        ctx.moveTo(-ww * 0.04, wh * 0.28);
                        ctx.lineTo(ww * 0.22, -wh * 0.08);
                        ctx.stroke();

                        ctx.restore();
                    };

                    drawSideWindow(-4, -24, 28, 22, false);
                    drawSideWindow(31, -24, 28, 22, true);

                    ctx.restore(); // tutup getaran bodi agar ban tetap menapak di garis jalan

                    // 5. Dua roda besar berputar
                    const drawClassicWheel = (wx, wy) => {
                        ctx.save();
                        ctx.translate(wx, wy);

                        // Lengkungan spakbor bodi di atas roda
                        ctx.fillStyle = carBlue;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.arc(0, 0, 25, Math.PI * 1.02, Math.PI * 1.98, false);
                        ctx.lineTo(22, 4);
                        ctx.arc(0, 0, 19.5, 0, Math.PI, true);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Ban hitam luar
                        ctx.fillStyle = tireBlack;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.arc(0, 0, 19.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Ring velg putih besar
                        ctx.fillStyle = wheelWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Penanda putaran roda
                        ctx.save();
                        ctx.rotate(wheelSpin * flipX);
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.2;
                        ctx.beginPath();
                        ctx.arc(0, 0, 7.5, -0.3, 0.9);
                        ctx.moveTo(0, 0);
                        ctx.lineTo(7.5, 0);
                        ctx.stroke();
                        ctx.restore();

                        // Dop tengah kecil
                        ctx.fillStyle = wheelWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.2;
                        ctx.beginPath();
                        ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.restore();
                    };

                    drawClassicWheel(-42, 22);
                    drawClassicWheel(44, 22);

                    ctx.restore(); // tutup ctx.scale(flipX, 1)
                    ctx.restore();


               } else if (id === 'nanas') {
                    // Nanas: kulit & daun lebih nyata, wajah lucu
                    const sway = Math.sin(t * 3.2) * 0.035;
                    const leafSway = Math.sin(t * 3.2 - 0.8) * 0.05;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#5B3208';
                    const dark = '#2A1405';
                    const TAU = Math.PI * 2;

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // Bayangan di lantai (diam)
                    ctx.fillStyle = 'rgba(30, 41, 59, 0.2)';
                    ctx.beginPath();
                    ctx.ellipse(0, 66, 46, 8, 0, 0, TAU);
                    ctx.fill();

                    // Bergoyang bertumpu di bagian bawah buah
                    ctx.translate(0, 65);
                    ctx.rotate(sway);
                    ctx.translate(0, -65);

                    // ===== 1. Mahkota daun: panjang, melengkung, berujung runcing =====
                    // [ujungX, ujungY, lebar, warnaPangkal, warnaUjung]
                    const leaf = ([tx, ty, w, base, tip]) => {
                        const cx = tx * 0.2;                 // titik lengkung
                        const cy = ty * 0.75;
                        const grad = ctx.createLinearGradient(0, 0, tx, ty);
                        grad.addColorStop(0, base);
                        grad.addColorStop(1, tip);

                        ctx.beginPath();
                        ctx.moveTo(-w, 4);
                        ctx.quadraticCurveTo(cx - w, cy, tx, ty);
                        ctx.quadraticCurveTo(cx + w, cy, w, 4);
                        ctx.closePath();
                        ctx.fillStyle = grad;
                        ctx.fill();
                        ctx.strokeStyle = '#16422A';
                        ctx.lineWidth = 2.2;
                        ctx.stroke();

                        // lipatan tengah daun
                        ctx.strokeStyle = 'rgba(220, 255, 220, 0.45)';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.quadraticCurveTo(cx, cy, tx * 0.85, ty * 0.9);
                        ctx.stroke();
                    };

                    ctx.save();
                    ctx.translate(0, -24);
                    ctx.rotate(leafSway);
                    [
                        // belakang
                        [-48, -22, 9, '#1F5C3A', '#4E9A62'],
                        [48, -24, 9, '#1F5C3A', '#4E9A62'],
                        [-36, -48, 10, '#256B42', '#66B36F'],
                        [37, -47, 10, '#256B42', '#66B36F'],
                        [-14, -64, 10, '#2C7A48', '#7CC77A'],
                        [18, -62, 10, '#2C7A48', '#7CC77A'],
                        // tengah & depan
                        [1, -56, 11, '#2F7F45', '#9BD97E'],
                        [-30, -32, 10, '#2F7F45', '#8FD07A'],
                        [30, -34, 10, '#2F7F45', '#8FD07A'],
                        [-40, -4, 8, '#2C7A48', '#7CC77A'],
                        [40, -6, 8, '#2C7A48', '#7CC77A'],
                        [-9, -34, 9, '#3C9150', '#B4E58C'],
                        [12, -30, 9, '#3C9150', '#B4E58C']
                    ].forEach(leaf);
                    ctx.restore();

                    // ===== 2. Badan buah berbentuk tong =====
                    const body = () => {
                        ctx.beginPath();
                        ctx.moveTo(0, -30);
                        ctx.bezierCurveTo(28, -30, 43, -10, 43, 18);
                        ctx.bezierCurveTo(43, 49, 28, 65, 0, 65);
                        ctx.bezierCurveTo(-28, 65, -43, 49, -43, 18);
                        ctx.bezierCurveTo(-43, -10, -28, -30, 0, -30);
                        ctx.closePath();
                    };

                    const skin = ctx.createRadialGradient(-14, -2, 4, 0, 18, 56);
                    skin.addColorStop(0, '#FFE873');
                    skin.addColorStop(0.45, '#FCC21B');
                    skin.addColorStop(0.8, '#E8920C');
                    skin.addColorStop(1, '#B96308');
                    body();
                    ctx.fillStyle = skin;
                    ctx.fill();

                    ctx.save();
                    body();
                    ctx.clip();

                    // Titik pada permukaan melengkung (sisik merapat di tepi)
                    const wrap = (u, v) => [Math.sin(u) * 46, 18 + v + Math.cos(u) * 5 - 3];

                    // Alur sisik menyilang
                    ctx.strokeStyle = 'rgba(140, 70, 5, 0.7)';
                    ctx.lineWidth = 2;
                    [-1, 1].forEach(dir => {
                        for (let k = -9; k <= 9; k++) {
                            ctx.beginPath();
                            for (let i = 0; i <= 24; i++) {
                                const u = -1.5 + i * 0.125;
                                ctx.lineTo(...wrap(u, k * 18 + dir * u * 9 / 0.4));
                            }
                            ctx.stroke();
                        }
                    });

                    // "Mata" sisik: cekungan cokelat dengan duri kecil
                    for (let a = -4; a <= 4; a++) {
                        for (let b = -4; b <= 4; b++) {
                            // pusat tiap wajik di antara dua alur
                            const u = (b - a) * 0.4;
                            const v = (a + b + 1) * 9;
                            if (Math.abs(u) > 1.45 || Math.abs(v) > 54) continue;
                            const [x, y] = wrap(u, v);
                            const sx = Math.max(0.45, Math.cos(u)); // pipih di tepi

                            ctx.save();
                            ctx.translate(x, y);
                            ctx.scale(sx, 1);
                            ctx.fillStyle = 'rgba(255, 236, 130, 0.55)';
                            ctx.beginPath();
                            ctx.ellipse(0, -2.5, 5.5, 3.5, 0, 0, TAU);
                            ctx.fill();
                            ctx.fillStyle = '#9A5510';
                            ctx.beginPath();
                            ctx.moveTo(-4.5, 1);
                            ctx.quadraticCurveTo(-1, 0, 0, -4);
                            ctx.quadraticCurveTo(1, 0, 4.5, 1);
                            ctx.quadraticCurveTo(0, 5, -4.5, 1);
                            ctx.fill();
                            ctx.restore();
                        }
                    }

                    // Bayangan sisi & pangkal agar bervolume
                    const shade = ctx.createRadialGradient(-12, 4, 22, 0, 18, 56);
                    shade.addColorStop(0, 'rgba(120, 50, 0, 0)');
                    shade.addColorStop(1, 'rgba(120, 50, 0, 0.5)');
                    ctx.fillStyle = shade;
                    ctx.fillRect(-46, -34, 92, 102);

                    // Area wajah dibuat lembut supaya ekspresi jelas terbaca
                    const soft = ctx.createRadialGradient(0, 22, 4, 0, 22, 32);
                    soft.addColorStop(0, 'rgba(255, 205, 50, 0.95)');
                    soft.addColorStop(0.65, 'rgba(255, 200, 45, 0.7)');
                    soft.addColorStop(1, 'rgba(255, 200, 45, 0)');
                    ctx.fillStyle = soft;
                    ctx.fillRect(-34, -10, 68, 64);
                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3;
                    body();
                    ctx.stroke();

                    // ===== 3. Wajah lucu =====
                    const dot = (x, y, r, fill) => {
                        ctx.fillStyle = fill;
                        ctx.beginPath();
                        ctx.arc(x, y, r, 0, TAU);
                        ctx.fill();
                    };
                    [-14, 14].forEach(x => {
                        if (blink) {
                            ctx.strokeStyle = dark;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(x - 6, 17);
                            ctx.quadraticCurveTo(x, 23, x + 6, 17);
                            ctx.stroke();
                        } else {
                            dot(x, 17, 6.8, dark);
                            dot(x - 2.2, 14.6, 2.5, '#FFFFFF');
                            dot(x + 2.4, 19.6, 1.2, '#FFFFFF');
                        }
                    });
                    [-24, 24].forEach(x => {
                        ctx.fillStyle = 'rgba(235, 60, 40, 0.35)';
                        ctx.beginPath();
                        ctx.ellipse(x, 28, 7, 4.5, 0, 0, TAU);
                        ctx.fill();
                    });
                    // mulut terbuka kecil + lidah
                    const mouth = () => {
                        ctx.beginPath();
                        ctx.moveTo(-8, 27);
                        ctx.quadraticCurveTo(0, 29, 8, 27);
                        ctx.bezierCurveTo(6, 40, -6, 40, -8, 27);
                        ctx.closePath();
                    };
                    mouth();
                    ctx.fillStyle = '#7A1F12';
                    ctx.fill();
                    ctx.save();
                    ctx.clip();
                    dot(0, 39, 6, '#F4707A');
                    ctx.restore();
                    mouth(); // digambar ulang karena dot() membuat path baru
                    ctx.strokeStyle = dark;
                    ctx.lineWidth = 2.4;
                    ctx.stroke();

                    ctx.restore();

                    } else if (id === 'ombak_laut') {
                    // Ombak Laut Menggulung & Memecah di Karang (gaya realistis)
                    const surge = Math.sin(t * 1.8);          // napas ombak
                    const TAU = Math.PI * 2;
                    // angka acak yang tetap sama tiap frame
                    const rnd = (n) => {
                        const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
                        return v - Math.floor(v);
                    };

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    const circle = (x, y, r, fill) => {
                        ctx.fillStyle = fill;
                        ctx.beginPath();
                        ctx.arc(x, y, r, 0, TAU);
                        ctx.fill();
                    };

                    // titik pada kurva bezier kubik
                    const bez = (p, u) => {
                        const v = 1 - u;
                        return [0, 1].map(i => v * v * v * p[i] + 3 * v * v * u * p[i + 2]
                            + 3 * v * u * u * p[i + 4] + u * u * u * p[i + 6]);
                    };

                    // Busa: kumpulan butiran kecil yang bergolak di sepanjang kurva
                    const foam = (curve, count, spread, seed) => {
                        for (let i = 0; i < count; i++) {
                            const k = seed + i;
                            const [x, y] = bez(curve, rnd(k));
                            const a = rnd(k + 0.3) * TAU + t * (1.5 + rnd(k + 0.5) * 2);
                            const d = rnd(k + 0.7) * spread;
                            const r = 1 + rnd(k + 0.9) * 3.2 * (1 - d / (spread * 1.6));
                            const px = x + Math.cos(a) * 1.2 + (rnd(k + 0.1) - 0.5) * d * 2;
                            const py = y + Math.sin(a) * 1.2 + (rnd(k + 0.2) - 0.4) * d;
                            circle(px, py + r * 0.45, r, 'rgba(150, 205, 225, 0.55)'); // bayangan
                            circle(px, py, r, rnd(k + 0.4) > 0.35 ? '#FFFFFF' : 'rgba(235, 250, 255, 0.8)');
                        }
                    };

                    // ===== 1. Laut jauh di belakang =====
                    const far = ctx.createLinearGradient(0, -2, 0, 40);
                    far.addColorStop(0, '#4FA7C4');
                    far.addColorStop(1, '#0E5C80');
                    ctx.fillStyle = far;
                    ctx.beginPath();
                    ctx.moveTo(-92, 50);
                    ctx.lineTo(-92, 6);
                    for (let x = -92; x <= 92; x += 8) {
                        ctx.lineTo(x, 4 + Math.sin(x * 0.09 + t * 1.6) * 2.5);
                    }
                    ctx.lineTo(92, 50);
                    ctx.fill();

                    // ===== 2. Ombak utama menggulung =====
                    ctx.save();
                    ctx.translate(surge * 1.5, 0);
                    ctx.translate(0, 44);
                    ctx.scale(1, 1 + surge * 0.025);
                    ctx.translate(0, -44);

                    const wave = () => {
                        ctx.beginPath();
                        ctx.moveTo(-92, 46);
                        ctx.bezierCurveTo(-78, 14, -58, -50, -12, -60);   // punggung ombak
                        ctx.bezierCurveTo(22, -68, 52, -42, 46, -6);      // bibir melengkung
                        ctx.bezierCurveTo(38, -22, 30, -34, 12, -34);     // atap terowongan
                        ctx.bezierCurveTo(-12, -32, -16, 6, 6, 24);       // dinding cekung
                        ctx.bezierCurveTo(18, 36, 36, 36, 56, 46);
                        ctx.closePath();
                    };
                    const water = ctx.createLinearGradient(0, -62, 0, 46);
                    water.addColorStop(0, '#9BE8DC');
                    water.addColorStop(0.22, '#2FB6BF');
                    water.addColorStop(0.55, '#0A7396');
                    water.addColorStop(1, '#063A5C');
                    wave();
                    ctx.fillStyle = water;
                    ctx.fill();

                    ctx.save();
                    wave();
                    ctx.clip();

                    // bagian dalam terowongan yang gelap
                    const barrel = ctx.createRadialGradient(10, -10, 4, 6, -6, 40);
                    barrel.addColorStop(0, 'rgba(2, 30, 52, 0.85)');
                    barrel.addColorStop(1, 'rgba(2, 30, 52, 0)');
                    ctx.fillStyle = barrel;
                    ctx.fillRect(-40, -50, 90, 90);

                    // cahaya tembus di bibir ombak
                    const glow = ctx.createRadialGradient(18, -46, 2, 18, -46, 34);
                    glow.addColorStop(0, 'rgba(190, 255, 220, 0.8)');
                    glow.addColorStop(1, 'rgba(190, 255, 220, 0)');
                    ctx.fillStyle = glow;
                    ctx.fillRect(-20, -70, 80, 60);

                    // serat arus yang mengalir naik mengikuti lengkung ombak
                    for (let i = 0; i < 15; i++) {
                        const o = i / 14;
                        ctx.strokeStyle = i % 3 === 0 ? 'rgba(3, 40, 70, 0.32)' : 'rgba(210, 250, 255, 0.26)';
                        ctx.lineWidth = 0.8 + rnd(i) * 1.8;
                        ctx.setLineDash([14 + rnd(i + 20) * 24, 6 + rnd(i + 40) * 12]);
                        ctx.lineDashOffset = -t * (22 + rnd(i + 60) * 14);
                        ctx.beginPath();
                        ctx.moveTo(-84 + o * 88, 46);
                        ctx.bezierCurveTo(-70 + o * 52, 10 + o * 8, -48 + o * 36, -44 + o * 28,
                            -6 + o * 14, -56 + o * 22);
                        ctx.quadraticCurveTo(22 + o * 6, -58 + o * 20, 40, -26 + o * 6);
                        ctx.stroke();
                    }
                    ctx.setLineDash([]);

                    // bercak buih tipis di punggung ombak
                    for (let i = 0; i < 70; i++) {
                        circle(-70 + rnd(i + 5) * 62, -20 + rnd(i + 90) * 54 + Math.sin(t * 2 + i) * 1.5,
                            0.5 + rnd(i + 7), 'rgba(230, 250, 255, 0.45)');
                    }
                    ctx.restore();

                    // buih puncak & bibir ombak
                    foam([-58, -28, -44, -52, -30, -58, -12, -60], 75, 7, 100);
                    foam([-12, -60, 22, -66, 50, -42, 46, -8], 150, 8, 300);

                    // tirai air yang jatuh dari bibir
                    for (let i = 0; i < 38; i++) {
                        const p = (t * (0.9 + rnd(i) * 0.7) + rnd(i + 11)) % 1;
                        const x = 36 + rnd(i + 22) * 14 + p * 5;
                        const y = -24 + p * p * 56 + rnd(i + 33) * 8;
                        ctx.strokeStyle = `rgba(225, 250, 255, ${0.85 - p * 0.45})`;
                        ctx.lineWidth = 0.8 + rnd(i + 44) * 1.8;
                        ctx.beginPath();
                        ctx.moveTo(x, y);
                        ctx.lineTo(x + 0.8, y + 5 + p * 7);
                        ctx.stroke();
                    }
                    ctx.restore();

                    // ===== 3. Batu karang bersisi tajam =====
                    ctx.save();
                    ctx.translate(0, -8);
                    const rock = (points, shadow, light) => {
                        const poly = (list, fill) => {
                            ctx.fillStyle = fill;
                            ctx.beginPath();
                            list.forEach(([x, y]) => ctx.lineTo(x, y));
                            ctx.closePath();
                            ctx.fill();
                        };
                        const grad = ctx.createLinearGradient(0, 0, 0, 48);
                        grad.addColorStop(0, '#7C6A5B');
                        grad.addColorStop(1, '#2B211C');
                        poly(points, grad);
                        poly(light, 'rgba(225, 205, 180, 0.28)'); // sisi kena cahaya
                        poly(shadow, 'rgba(10, 8, 12, 0.4)');     // sisi gelap
                    };
                    rock([[44, 46], [50, 24], [60, 10], [68, 16], [76, 8], [84, 28], [90, 46]],
                        [[68, 16], [76, 8], [84, 28], [90, 46], [70, 46]],
                        [[50, 24], [60, 10], [68, 16], [58, 22]]);
                    rock([[18, 48], [24, 30], [36, 20], [46, 26], [56, 34], [60, 48]],
                        [[46, 26], [56, 34], [60, 48], [42, 48]],
                        [[24, 30], [36, 20], [46, 26], [34, 30]]);
                    rock([[62, 50], [68, 36], [78, 32], [88, 50]],
                        [[78, 32], [88, 50], [74, 50]],
                        [[68, 36], [78, 32], [73, 39]]);
                    ctx.restore();

                    // ===== 4. Ledakan percikan saat ombak menghantam karang =====
                    for (let i = 0; i < 75; i++) {
                        const p = (t * (0.7 + rnd(i + 500) * 0.8) + rnd(i + 600)) % 1;
                        const a = -Math.PI * (0.08 + rnd(i + 700) * 0.84);
                        const speed = 14 + rnd(i + 800) * 36;
                        const x = 40 + Math.cos(a) * speed * p;
                        const y = 18 + Math.sin(a) * speed * p + 30 * p * p;
                        circle(x, y, (0.5 + rnd(i + 900) * 2) * (1 - p * 0.5),
                            `rgba(255, 255, 255, ${(1 - p) * 0.95})`);
                    }
                    foam([8, 32, 24, 22, 44, 20, 60, 34], 48, 7, 1000);

                    // ===== 5. Air depan yang bergelombang =====
                    const front = (baseY, amp, speed, color) => {
                        const surfaceY = (x) => baseY + Math.sin(x * 0.08 + t * speed) * amp
                            + Math.sin(x * 0.17 - t * speed * 0.7) * amp * 0.5;
                        ctx.fillStyle = color;
                        ctx.beginPath();
                        for (let x = -92; x <= 92; x += 4) ctx.lineTo(x, surfaceY(x));
                        ctx.bezierCurveTo(84, 66, 40, 66, 0, 66);
                        ctx.bezierCurveTo(-40, 66, -84, 66, -92, surfaceY(-92));
                        ctx.fill();
                        // garis buih di permukaan
                        for (let i = 0; i < 80; i++) {
                            const x = -90 + i * 2.28;
                            if (rnd(i + baseY) < 0.35) continue;
                            circle(x, surfaceY(x) + rnd(i + 3) * 2.5, 0.7 + rnd(i + baseY + 1) * 2.1,
                                'rgba(255, 255, 255, 0.88)');
                        }
                    };
                    front(39, 3, 2.4, 'rgba(14, 112, 146, 0.93)');
                    front(50, 2.5, -2, '#064466');

                    // kilau pantulan cahaya
                    ctx.strokeStyle = 'rgba(190, 235, 250, 0.4)';
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    for (let i = 0; i < 14; i++) {
                        const x = -66 + rnd(i + 50) * 128 + Math.sin(t * 1.5 + i) * 4;
                        const y = 43 + rnd(i + 70) * 17;
                        if (y > 47 && y < 54) continue;
                        ctx.moveTo(x, y);
                        ctx.lineTo(x + 4 + rnd(i + 80) * 9, y);
                    }
                    ctx.stroke();

                    ctx.restore();

                    
                } else if (id === 'pelangi') {
                    // Pelangi Lucu dengan Dua Awan Tersenyum Sesuai Referensi Gambar
                    const floatBob = Math.sin(t * 3.8) * 3;
                    const waveBob = Math.sin(t * 4.5) * 1.5;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#1E293B';
                    const cloudWhite = '#FFFFFF';
                    const cloudShade = '#E2E8F0';
                    const cheekPink = '#FB7185';

                    // Pita warna pelangi (luar ke dalam)
                    const colors = [
                        { fill: '#EF4444', r: 76, w: 10 }, // Merah
                        { fill: '#F97316', r: 66, w: 10 }, // Jingga/Oranye
                        { fill: '#FACC15', r: 56, w: 10 }, // Kuning
                        { fill: '#38BDF8', r: 46, w: 10 }, // Biru Muda
                        { fill: '#8B5CF6', r: 36, w: 10 }  // Ungu
                    ];

                    ctx.save();
                    ctx.translate(0, floatBob);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Gambar pita warna pelangi melengkung
                    ctx.save();
                    // Clip agar pelangi rapi di atas garis horizontal awan
                    ctx.beginPath();
                    ctx.rect(-96, -82, 192, 92);
                    ctx.clip();

                    // Gambar setiap warna dari luar ke dalam
                    colors.forEach(c => {
                        ctx.fillStyle = c.fill;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;

                        ctx.beginPath();
                        ctx.arc(0, 10, c.r + c.w * 0.5, Math.PI, 0, false);
                        ctx.arc(0, 10, c.r - c.w * 0.5, 0, Math.PI, true);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Aksen kilau putih (highlight) pada tiap warna
                        ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
                        ctx.lineWidth = 2.4;
                        ctx.beginPath();
                        ctx.arc(0, 10, c.r, Math.PI + 0.28, Math.PI + 0.65, false);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.arc(0, 10, c.r, Math.PI + 0.8, Math.PI + 1.15, false);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.arc(0, 10, c.r, Math.PI + 1.35, Math.PI + 1.45, false);
                        ctx.stroke();
                    });
                    ctx.restore();

                    // 2. Helper menggambar awan lucu berwajah
                    const drawCuteCloud = (cx, cy, bobOffset, flipX) => {
                        ctx.save();
                        ctx.translate(cx, cy + bobOffset);

                        ctx.fillStyle = cloudWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;

                        // Gumpalan awan (cloud puffs)
                        ctx.beginPath();
                        ctx.arc(-26, 0, 16, 0.6 * Math.PI, 1.6 * Math.PI);
                        ctx.arc(-10, -18, 19, 1.1 * Math.PI, 1.8 * Math.PI);
                        ctx.arc(14, -16, 18, 1.3 * Math.PI, 2.0 * Math.PI);
                        ctx.arc(28, 2, 15, 1.7 * Math.PI, 0.5 * Math.PI);
                        ctx.arc(14, 16, 14, 0.1 * Math.PI, 0.8 * Math.PI);
                        ctx.arc(-12, 16, 14, 0.3 * Math.PI, 1.1 * Math.PI);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Bayangan lembut di bagian bawah awan
                        ctx.fillStyle = cloudShade;
                        ctx.beginPath();
                        ctx.arc(14, 16, 13, 0.15 * Math.PI, 0.75 * Math.PI);
                        ctx.arc(-12, 16, 13, 0.35 * Math.PI, 0.95 * Math.PI);
                        ctx.arc(28, 2, 14, 0.1 * Math.PI, 0.45 * Math.PI);
                        ctx.arc(-26, 0, 15, 0.65 * Math.PI, 0.95 * Math.PI);
                        ctx.closePath();
                        ctx.fill();

                        // Isi bagian dalam awan agar garis tumpang tindih terhapus
                        ctx.fillStyle = cloudWhite;
                        ctx.beginPath();
                        ctx.arc(-26, 0, 14, 0, Math.PI * 2);
                        ctx.arc(-10, -18, 17, 0, Math.PI * 2);
                        ctx.arc(14, -16, 16, 0, Math.PI * 2);
                        ctx.arc(28, 2, 13, 0, Math.PI * 2);
                        ctx.arc(14, 16, 12, 0, Math.PI * 2);
                        ctx.arc(-12, 16, 12, 0, Math.PI * 2);
                        ctx.fill();

                        // Gambar ulang garis luar utama
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.arc(-26, 0, 16, 0.6 * Math.PI, 1.6 * Math.PI);
                        ctx.arc(-10, -18, 19, 1.1 * Math.PI, 1.8 * Math.PI);
                        ctx.arc(14, -16, 18, 1.3 * Math.PI, 2.0 * Math.PI);
                        ctx.arc(28, 2, 15, 1.7 * Math.PI, 0.5 * Math.PI);
                        ctx.arc(14, 16, 14, 0.1 * Math.PI, 0.8 * Math.PI);
                        ctx.arc(-12, 16, 14, 0.3 * Math.PI, 1.1 * Math.PI);
                        ctx.closePath();
                        ctx.stroke();

                        // Kilau putih lembut di atas awan
                        ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
                        ctx.lineWidth = 2.4;
                        ctx.beginPath();
                        ctx.arc(-10, -18, 14, 1.25 * Math.PI, 1.65 * Math.PI);
                        ctx.stroke();

                        // Pipi merona merah muda
                        ctx.fillStyle = cheekPink;
                        ctx.beginPath();
                        ctx.ellipse(-18, 5, 5, 3.2, 0, 0, Math.PI * 2);
                        ctx.ellipse(18, 5, 5, 3.2, 0, 0, Math.PI * 2);
                        ctx.fill();

                        // Mata bulat hitam
                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3.2;
                            ctx.beginPath();
                            ctx.moveTo(-13, 0); ctx.lineTo(-7, 0);
                            ctx.moveTo(7, 0); ctx.lineTo(13, 0);
                            ctx.stroke();
                        } else {
                            ctx.fillStyle = outline;
                            ctx.beginPath();
                            ctx.arc(-10, 0, 4.2, 0, Math.PI * 2);
                            ctx.arc(10, 0, 4.2, 0, Math.PI * 2);
                            ctx.fill();

                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.arc(-11.2, -1.2, 1.4, 0, Math.PI * 2);
                            ctx.arc(8.8, -1.2, 1.4, 0, Math.PI * 2);
                            ctx.fill();
                        }

                        // Mulut tersenyum manis
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;
                        ctx.beginPath();
                        ctx.arc(0, 1.5, 4.2, 0.12 * Math.PI, 0.88 * Math.PI);
                        ctx.stroke();

                        ctx.restore();
                    };

                    // Gambar Awan Kiri dan Awan Kanan
                    drawCuteCloud(-58, 12, waveBob, 1);
                    drawCuteCloud(58, 12, -waveBob, -1);

                    ctx.restore();

                    } else if (id === 'alquran' || id === 'al_quran') {
                    // Al-Qur'an Hijau Zamrud & Emas + Tasbih Kayu (Proporsi Presisi Anti Gagal)
                    const bob = Math.sin(t * 3.5) * 2.5;
                    const beadsSway = Math.sin(t * 4.2) * 0.035;
                    const ribbonWave = Math.sin(t * 5.0) * 0.045;

                    const outline = '#062E1F';
                    const emeraldMain = '#0F6B48';
                    const emeraldSpine = '#08472F';
                    const goldCol = '#EAB308';
                    const goldLight = '#FDE047';
                    const paperLight = '#FAF7EE';
                    const paperShade = '#DCD3BC';
                    const woodBead = '#925426';
                    const woodDark = '#6B3A17';
                    const tasselGreen = '#15803D';

                    ctx.save();
                    ctx.translate(0, bob);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Untaian tasbih butiran kayu melingkar penuh (360 derajat) & rumbai hijau
                    ctx.save();
                    ctx.translate(-35, 22);
                    ctx.rotate(beadsSway);

                    const beadList = [];
                    const totalBeads = 32;
                    const rxBead = 25;
                    const ryBead = 28;
                    const centerX = -4;
                    const centerY = 2;

                    for (let i = 0; i < totalBeads; i++) {
                        // Mulai dari bawah (Math.PI * 0.5) melingkar penuh 2 * PI
                        const ang = Math.PI * 0.5 + (i / totalBeads) * Math.PI * 2;
                        const bx = Math.cos(ang) * rxBead + centerX;
                        const by = Math.sin(ang) * ryBead + centerY;
                        beadList.push({ x: bx, y: by, r: 4.3 });
                    }

                    // Rumbai hijau zamrud di bagian bawah lingkaran tasbih
                    ctx.save();
                    ctx.translate(centerX, centerY + ryBead + 3);
                    ctx.rotate(0.22 + ribbonWave * 0.5);

                    // Kepala rumbai kayu cokelat
                    ctx.fillStyle = woodDark;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Kipas rumbai hijau
                    ctx.fillStyle = tasselGreen;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(-3, 3.5);
                    ctx.lineTo(3, 3.5);
                    ctx.lineTo(9.5, 21);
                    ctx.lineTo(4.5, 19);
                    ctx.lineTo(1.5, 22);
                    ctx.lineTo(-1.5, 19);
                    ctx.lineTo(-4.5, 22);
                    ctx.lineTo(-7, 19);
                    ctx.lineTo(-10, 21);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 1.2;
                    [-4, -1, 2, 5].forEach(tx => {
                        ctx.beginPath();
                        ctx.moveTo(tx * 0.45, 5);
                        ctx.lineTo(tx * 1.35, 18);
                        ctx.stroke();
                    });
                    ctx.restore();

                    // Gambar butiran tasbih melingkar penuh
                    beadList.forEach((b, idx) => {
                        ctx.fillStyle = idx % 2 === 0 ? woodBead : woodDark;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.4;
                        ctx.beginPath();
                        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = 'rgba(255, 247, 237, 0.45)';
                        ctx.beginPath();
                        ctx.arc(b.x - 1.2, b.y - 1.3, 1.2, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    ctx.restore();

                    // 2. Pita pembatas buku merah menjuntai di bawah-kanan
                    ctx.save();
                    ctx.translate(31, 41);
                    ctx.rotate(0.06 + ribbonWave);
                    ctx.fillStyle = '#B91C1C';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(-4, 0);
                    ctx.lineTo(4, 0);
                    ctx.lineTo(4, 19);
                    ctx.lineTo(0, 15);
                    ctx.lineTo(-4, 19);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    // 3. Buku Al-Qur'an (proporsi tinggi ramping 74x104 miring halus)
                    ctx.save();
                    ctx.translate(14, -4);
                    ctx.rotate(-0.08);

                    const cw = 72;
                    const ch = 102;
                    const cx = -34;
                    const cy = -54;

                    // Tumpukan kertas krem di sisi kanan & bawah
                    ctx.fillStyle = paperLight;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.2;
                    ctx.beginPath();
                    ctx.moveTo(cx + 2, cy + ch + 7);
                    ctx.lineTo(cx + cw + 7, cy + ch + 7);
                    ctx.quadraticCurveTo(cx + cw + 11, cy + ch + 7, cx + cw + 11, cy + ch);
                    ctx.lineTo(cx + cw + 11, cy + 7);
                    ctx.lineTo(cx + cw, cy + 4);
                    ctx.lineTo(cx + cw, cy + ch);
                    ctx.lineTo(cx + 2, cy + ch);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Garis lapisan kertas
                    ctx.strokeStyle = paperShade;
                    ctx.lineWidth = 1.4;
                    [cy + ch + 2.5, cy + ch + 5].forEach(py => {
                        ctx.beginPath();
                        ctx.moveTo(cx + 4, py);
                        ctx.lineTo(cx + cw + 8, py);
                        ctx.stroke();
                    });
                    [cx + cw + 3, cx + cw + 6, cx + cw + 8.5].forEach(px => {
                        ctx.beginPath();
                        ctx.moveTo(px, cy + 7);
                        ctx.lineTo(px, cy + ch + 3);
                        ctx.stroke();
                    });

                    // Punggung buku hijau zamrud gelap di sisi kiri
                    const spineW = 11;
                    ctx.fillStyle = emeraldSpine;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.4;
                    ctx.beginPath();
                    ctx.moveTo(cx, cy);
                    ctx.quadraticCurveTo(cx - spineW, cy, cx - spineW, cy + 10);
                    ctx.lineTo(cx - spineW, cy + ch - 2);
                    ctx.quadraticCurveTo(cx - spineW, cy + ch + 7, cx + 2, cy + ch + 7);
                    ctx.lineTo(cx + 2, cy + ch);
                    ctx.lineTo(cx, cy + ch);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Garis sabuk emas pada punggung buku (atas & bawah)
                    ctx.strokeStyle = goldCol;
                    ctx.lineWidth = 1.8;
                    [cy + 14, cy + 20, cy + ch - 18, cy + ch - 12].forEach(sy => {
                        ctx.beginPath();
                        ctx.moveTo(cx - spineW + 1.5, sy);
                        ctx.lineTo(cx - 1.5, sy);
                        ctx.stroke();
                    });

                    // Sampul depan hijau zamrud
                    ctx.fillStyle = emeraldMain;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.4;
                    ctx.beginPath();
                    ctx.roundRect(cx, cy, cw, ch, [2, 8, 8, 2]);
                    ctx.fill();
                    ctx.stroke();

                    // Bingkai emas ganda di sekeliling sampul
                    ctx.strokeStyle = goldCol;
                    ctx.lineWidth = 2.2;
                    ctx.strokeRect(cx + 5.5, cy + 5.5, cw - 11, ch - 11);

                    ctx.strokeStyle = goldLight;
                    ctx.lineWidth = 1.1;
                    ctx.strokeRect(cx + 8.5, cy + 8.5, cw - 17, ch - 17);

                    // Ornamen emas di 4 sudut dalam bingkai
                    const drawGoldCorner = (gx, gy, sx, sy) => {
                        ctx.save();
                        ctx.translate(gx, gy);
                        ctx.scale(sx, sy);
                        ctx.fillStyle = goldCol;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.quadraticCurveTo(13, 0, 13, 6.5);
                        ctx.quadraticCurveTo(6.5, 6.5, 6.5, 13);
                        ctx.quadraticCurveTo(0, 13, 0, 0);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                        ctx.restore();
                    };

                    drawGoldCorner(cx + 10, cy + 10, 1, 1);
                    drawGoldCorner(cx + cw - 10, cy + 10, -1, 1);
                    drawGoldCorner(cx + 10, cy + ch - 10, 1, -1);
                    drawGoldCorner(cx + cw - 10, cy + ch - 10, -1, -1);

                    // Titik & belah ketupat emas di atas & bawah medali
                    const mx = cx + cw * 0.5;
                    const my = cy + ch * 0.5;

                    const drawGoldDiamond = (dx, dy, r) => {
                        ctx.fillStyle = goldLight;
                        ctx.beginPath();
                        ctx.moveTo(dx, dy - r);
                        ctx.lineTo(dx + r * 0.85, dy);
                        ctx.lineTo(dx, dy + r);
                        ctx.lineTo(dx - r * 0.85, dy);
                        ctx.closePath();
                        ctx.fill();
                    };

                    drawGoldDiamond(mx, my - 34, 4);
                    drawGoldDiamond(mx, my + 34, 4);

                    ctx.fillStyle = goldLight;
                    [-11, 11].forEach(ox => {
                        ctx.beginPath();
                        ctx.arc(mx + ox, my - 33, 1.6, 0, Math.PI * 2);
                        ctx.arc(mx + ox, my + 33, 1.6, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    // Bingkai medali oktagon-oval emas memanjang ke atas-bawah
                    ctx.fillStyle = emeraldMain;
                    ctx.strokeStyle = goldLight;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.moveTo(mx, my - 27);
                    ctx.lineTo(mx + 11, my - 19);
                    ctx.lineTo(mx + 20, my - 14);
                    ctx.lineTo(mx + 17, my);
                    ctx.lineTo(mx + 20, my + 14);
                    ctx.lineTo(mx + 11, my + 19);
                    ctx.lineTo(mx, my + 27);
                    ctx.lineTo(mx - 11, my + 19);
                    ctx.lineTo(mx - 20, my + 14);
                    ctx.lineTo(mx - 17, my);
                    ctx.lineTo(mx - 20, my - 14);
                    ctx.lineTo(mx - 11, my - 19);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Kaligrafi emas "القرآن الكريم"
                    ctx.save();
                    ctx.translate(mx, my);
                    ctx.fillStyle = goldLight;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 1.1;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    ctx.font = 'bold 12px "Amiri", "Scheherazade New", "Traditional Arabic", serif';
                    ctx.strokeText('القرآن', 0, -6.5);
                    ctx.fillText('القرآن', 0, -6.5);

                    ctx.font = 'bold 11.5px "Amiri", "Scheherazade New", "Traditional Arabic", serif';
                    ctx.strokeText('الكريم', 0, 7.5);
                    ctx.fillText('الكريم', 0, 7.5);
                    ctx.restore();

                    ctx.restore(); // buku
                    ctx.restore();

                    } else if (id === 'rusa') {
                    // Rusa Totol Lucu Ber-Outline dengan Animasi Kaki Berjalan & Arah Maju Sinkron
                    // Menghadap ke kiri (-1) secara alami sesuai gambar referensi agar tidak berjalan mundur.
                    const moveDir = (typeof tr !== 'undefined' && tr && typeof tr.vx === 'number' && Math.abs(tr.vx) > 0.01)
                        ? Math.sign(tr.vx)
                        : -1;
                    const flipX = moveDir > 0 ? 1 : -1;

                    const walkSpeed = 7.2;
                    const walkPhase = t * walkSpeed;
                    const bob = Math.abs(Math.sin(walkPhase)) * -3.5 + Math.sin(walkPhase * 2) * 1.2;
                    const earWag = Math.sin(t * 5.2) * 0.06;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#2B1A12';
                    const furMain = '#D87A32';
                    const furShade = '#B85D1E';
                    const furLight = '#EB964B';
                    const creamCoat = '#F5E8C7';
                    const hoofDark = '#4E3426';
                    const earPink = '#F4A6B8';

                    ctx.save();
                    ctx.translate(0, bob);
                    ctx.scale(flipX, 1);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan lembut di bawah kaki rusa
                    ctx.fillStyle = 'rgba(30, 41, 59, 0.2)';
                    ctx.beginPath();
                    ctx.ellipse(2, 66, 52, 9, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Helper menggambar satu kaki dengan ayunan melangkah nyata
                    const drawWalkingDeerLeg = (hipX, hipY, stridePhase, strideAmpX, liftAmpY) => {
                        // Ayunan maju-mundur di sumbu X (ke arah -X adalah depan rusa)
                        const swingX = Math.sin(stridePhase) * strideAmpX;
                        // Kaki terangkat saat mengayun ke depan (-swingX)
                        const rawLift = Math.cos(stridePhase) * liftAmpY;
                        const liftY = rawLift > 0 ? rawLift : rawLift * 0.25;
                        const kneeBend = Math.sin(stridePhase) * 0.22;

                        const footX = hipX + swingX;
                        const footY = hipY + 41 - liftY;
                        const kneeX = hipX + swingX * 0.45;
                        const kneeY = hipY + 21 - liftY * 0.45;

                        ctx.save();

                        // Bagian atas kaki (pangkal sampai lutut/pergelangan)
                        ctx.fillStyle = furShade;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.4;
                        ctx.beginPath();
                        ctx.moveTo(hipX - 7.5, hipY);
                        ctx.quadraticCurveTo(kneeX - 6.5, kneeY * 0.5 + hipY * 0.5, kneeX - 5.2, kneeY);
                        ctx.lineTo(kneeX + 5.2, kneeY);
                        ctx.quadraticCurveTo(kneeX + 6.5, kneeY * 0.5 + hipY * 0.5, hipX + 7.5, hipY);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Bagian bawah kaki & kuku/teracak cokelat gelap
                        const pitch = Math.atan2(footX - kneeX, footY - kneeY) * 0.35 + kneeBend * 0.2;
                        ctx.save();
                        ctx.translate(footX, footY);
                        ctx.rotate(-pitch);

                        ctx.fillStyle = hoofDark;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.4;
                        ctx.beginPath();
                        const topLocalY = kneeY - footY;
                        ctx.moveTo(-5.2, topLocalY);
                        ctx.lineTo(-5.8, -7);
                        ctx.quadraticCurveTo(-8.5, 2, -2.5, 3);
                        ctx.quadraticCurveTo(4, 4, 6, -1);
                        ctx.quadraticCurveTo(7, -5.5, 5, -7);
                        ctx.lineTo(5.2, topLocalY);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Highlight tipis di sisi kaki
                        ctx.strokeStyle = 'rgba(255, 237, 213, 0.35)';
                        ctx.lineWidth = 1.6;
                        ctx.beginPath();
                        ctx.moveTo(2, topLocalY + 6);
                        ctx.lineTo(2.5, -5);
                        ctx.stroke();

                        ctx.restore();
                        ctx.restore();
                    };

                    // Fase langkah berpasangan agar terlihat berjalan alami
                    const phaseA = walkPhase;
                    const phaseB = walkPhase + Math.PI;
                    const phaseC = walkPhase + Math.PI * 0.5;
                    const phaseD = walkPhase + Math.PI * 1.5;

                    // 2. Kaki belakang (kanan belakang & kiri belakang)
                    drawWalkingDeerLeg(28, 22, phaseB, 9, 6.5);
                    drawWalkingDeerLeg(12, 22, phaseA, 9, 6.5);

                    // 3. Kaki depan (kiri depan & kanan depan)
                    drawWalkingDeerLeg(-14, 22, phaseC, 9.5, 7);
                    drawWalkingDeerLeg(2, 22, phaseD, 9.5, 7);

                    // 4. Badan rusa + leher depan krem + totol putih di punggung
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-22, -24);
                    ctx.bezierCurveTo(-26, -4, -28, 12, -22, 26);
                    ctx.quadraticCurveTo(-8, 34, 8, 28);
                    ctx.quadraticCurveTo(28, 26, 42, 16);
                    ctx.bezierCurveTo(52, 4, 48, -16, 32, -20);
                    ctx.bezierCurveTo(16, -24, 2, -16, -6, -18);
                    ctx.lineTo(-10, -28);
                    ctx.closePath();

                    const bodyGrad = ctx.createLinearGradient(-24, -26, 44, 30);
                    bodyGrad.addColorStop(0, furLight);
                    bodyGrad.addColorStop(0.55, furMain);
                    bodyGrad.addColorStop(1, furShade);
                    ctx.fillStyle = bodyGrad;
                    ctx.fill();
                    ctx.clip();

                    // Bayangan lembut di sisi bawah perut & panggul
                    ctx.fillStyle = 'rgba(92, 40, 12, 0.22)';
                    ctx.beginPath();
                    ctx.ellipse(26, 18, 24, 12, -0.2, 0, Math.PI * 2);
                    ctx.fill();

                    // Area krem keputihan di leher depan & dada bawah
                    ctx.fillStyle = creamCoat;
                    ctx.beginPath();
                    ctx.moveTo(-24, -28);
                    ctx.lineTo(-9, -28);
                    ctx.bezierCurveTo(-5, -10, -4, 8, -2, 22);
                    ctx.quadraticCurveTo(-8, 28, -14, 24);
                    ctx.quadraticCurveTo(-18, 30, -24, 26);
                    ctx.bezierCurveTo(-28, 10, -26, -10, -24, -28);
                    ctx.closePath();
                    ctx.fill();

                    // Kilau halus di leher krem & bahu
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
                    ctx.beginPath();
                    ctx.ellipse(-14, -4, 4.5, 14, -0.1, 0, Math.PI * 2);
                    ctx.fill();

                    // Totol-totol krem di bagian punggung & panggul kanan
                    const spots = [
                        [8, -10, 3.8], [18, -12, 3.2], [28, -13, 3.6], [38, -10, 2.8],
                        [14, -3, 3.0], [23, -5, 4.0], [33, -4, 3.3], [42, -2, 2.4],
                        [20, 3, 2.6], [30, 3, 3.1], [38, 5, 2.5], [12, 5, 2.2]
                    ];
                    spots.forEach(([sx, sy, sr]) => {
                        ctx.fillStyle = creamCoat;
                        ctx.beginPath();
                        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    ctx.restore();

                    // Garis luar badan rusa
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.moveTo(-22, -24);
                    ctx.bezierCurveTo(-26, -4, -28, 12, -22, 26);
                    ctx.quadraticCurveTo(-8, 34, 8, 28);
                    ctx.quadraticCurveTo(28, 26, 42, 16);
                    ctx.bezierCurveTo(52, 4, 48, -16, 32, -20);
                    ctx.bezierCurveTo(16, -24, 2, -16, -6, -18);
                    ctx.lineTo(-10, -28);
                    ctx.closePath();
                    ctx.stroke();

                    // 5. Kepala rusa, tanduk bercabang & telinga lebar
                    ctx.save();
                    ctx.translate(-14, -34);
                    ctx.rotate(Math.sin(walkPhase) * 0.03);

                    // Helper menggambar tanduk bercabang cokelat tua
                    const drawAntler = (ax, ay, flipAntler, tiltAng) => {
                        ctx.save();
                        ctx.translate(ax, ay);
                        ctx.scale(flipAntler, 1);
                        ctx.rotate(tiltAng);

                        ctx.fillStyle = hoofDark;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;

                        ctx.beginPath();
                        ctx.moveTo(-4.5, 4);
                        ctx.lineTo(-5.5, -14);
                        ctx.lineTo(-15, -22);
                        ctx.quadraticCurveTo(-18, -25, -15, -28);
                        ctx.quadraticCurveTo(-12, -29, -10, -26);
                        ctx.lineTo(-4, -21);
                        ctx.lineTo(-2, -32);
                        ctx.quadraticCurveTo(-1, -36, 3, -35);
                        ctx.quadraticCurveTo(6, -34, 5, -30);
                        ctx.lineTo(3, -15);
                        ctx.lineTo(10, -20);
                        ctx.quadraticCurveTo(13, -22, 15, -19);
                        ctx.quadraticCurveTo(17, -16, 13, -14);
                        ctx.lineTo(3.5, -7);
                        ctx.lineTo(4.5, 4);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        ctx.restore();
                    };

                    drawAntler(-12, -22, 1, -0.08);
                    drawAntler(14, -22, -1, -0.06);

                    // Helper menggambar telinga lebar lancip ke samping
                    const drawDeerEar = (ex, ey, flipEar, baseRot) => {
                        ctx.save();
                        ctx.translate(ex, ey);
                        ctx.scale(flipEar, 1);
                        ctx.rotate(baseRot + earWag * flipEar);

                        // Bagian luar telinga
                        ctx.fillStyle = furMain;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.4;
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.bezierCurveTo(-14, -14, -30, -16, -34, -8);
                        ctx.bezierCurveTo(-36, -1, -24, 9, -8, 9);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Bagian dalam telinga pink lembut
                        ctx.fillStyle = earPink;
                        ctx.beginPath();
                        ctx.moveTo(-3, 1);
                        ctx.bezierCurveTo(-13, -9, -24, -10, -27, -5);
                        ctx.bezierCurveTo(-28, 0, -18, 6, -7, 6);
                        ctx.closePath();
                        ctx.fill();

                        // Garis tengah tipis telinga
                        ctx.strokeStyle = '#C86D84';
                        ctx.lineWidth = 1.6;
                        ctx.beginPath();
                        ctx.moveTo(-6, 1);
                        ctx.lineTo(-24, -4);
                        ctx.stroke();

                        ctx.restore();
                    };

                    drawDeerEar(-18, -11, 1, 0.06);
                    drawDeerEar(20, -11, -1, 0.06);

                    // Bentuk kepala utama
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-21, -8);
                    ctx.bezierCurveTo(-22, -24, -10, -28, 2, -28);
                    ctx.bezierCurveTo(14, -28, 24, -22, 23, -6);
                    ctx.bezierCurveTo(22, 6, 15, 16, 4, 18);
                    ctx.quadraticCurveTo(-4, 19, -12, 15);
                    ctx.bezierCurveTo(-20, 10, -21, 2, -21, -8);
                    ctx.closePath();

                    const headGrad = ctx.createRadialGradient(-4, -14, 4, 2, -4, 28);
                    headGrad.addColorStop(0, furLight);
                    headGrad.addColorStop(0.65, furMain);
                    headGrad.addColorStop(1, furShade);
                    ctx.fillStyle = headGrad;
                    ctx.fill();
                    ctx.clip();

                    // Totol kecil di atas dahi
                    ctx.fillStyle = creamCoat;
                    [[-6, -21, 2.2], [0, -22, 2.5], [6, -20, 2.0]].forEach(([dx, dy, dr]) => {
                        ctx.beginPath();
                        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
                        ctx.fill();
                    });

                    // Moncong & dagu bawah krem
                    ctx.fillStyle = creamCoat;
                    ctx.beginPath();
                    ctx.ellipse(3, 10, 13, 9, 0, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.restore();

                    // Garis luar kepala
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.5;
                    ctx.beginPath();
                    ctx.moveTo(-21, -8);
                    ctx.bezierCurveTo(-22, -24, -10, -28, 2, -28);
                    ctx.bezierCurveTo(14, -28, 24, -22, 23, -6);
                    ctx.bezierCurveTo(22, 6, 15, 16, 4, 18);
                    ctx.quadraticCurveTo(-4, 19, -12, 15);
                    ctx.bezierCurveTo(-20, 10, -21, 2, -21, -8);
                    ctx.closePath();
                    ctx.stroke();

                    // Jambul poni kecil di tengah atas kepala
                    ctx.fillStyle = furMain;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.8;
                    ctx.beginPath();
                    ctx.moveTo(-6, -27);
                    ctx.quadraticCurveTo(-2, -20, 3, -26);
                    ctx.quadraticCurveTo(6, -21, 10, -26);
                    ctx.quadraticCurveTo(4, -30, -6, -27);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    // Mata kiri & kanan besar dengan kelopak/bulu mata & kilau putih
                    const drawDeerEye = (ex, ey, flipEye) => {
                        ctx.save();
                        ctx.translate(ex, ey);
                        ctx.scale(flipEye, 1);

                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(-6, 0);
                            ctx.lineTo(6, 0);
                            ctx.stroke();
                            ctx.restore();
                            return;
                        }

                        // Bola mata gelap besar
                        ctx.fillStyle = '#1E1614';
                        ctx.beginPath();
                        ctx.ellipse(0, 0, 6.6, 7.6, -0.08, 0, Math.PI * 2);
                        ctx.fill();

                        // Highlight besar & kecil
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(-2.2, -2.5, 2.5, 0, Math.PI * 2);
                        ctx.arc(2.2, 2.4, 1.1, 0, Math.PI * 2);
                        ctx.fill();

                        // Kelopak & bulu mata lentik di sudut luar
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.6;
                        ctx.beginPath();
                        ctx.arc(0, 0, 7.2, -Math.PI * 0.85, -Math.PI * 0.12);
                        ctx.stroke();

                        ctx.lineWidth = 2.2;
                        ctx.beginPath();
                        ctx.moveTo(-6.2, -2.5);
                        ctx.lineTo(-9.5, -4);
                        ctx.moveTo(-5.2, -4.5);
                        ctx.lineTo(-8, -7);
                        ctx.stroke();

                        ctx.restore();
                    };

                    drawDeerEye(-9, -6, 1);
                    drawDeerEye(14, -6, -1);

                    // Hidung oval gelap & senyum tipis di moncong
                    ctx.fillStyle = '#2D2320';
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.ellipse(3, 5, 5.8, 4, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Kilau kecil pada hidung
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
                    ctx.beginPath();
                    ctx.ellipse(1.5, 3.8, 2.2, 1.2, -0.2, 0, Math.PI * 2);
                    ctx.fill();

                    // Garis mulut / senyum halus di bawah hidung
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(3, 9);
                    ctx.lineTo(3, 11.5);
                    ctx.moveTo(-3, 12.5);
                    ctx.quadraticCurveTo(3, 15.5, 9, 12.5);
                    ctx.stroke();

                    ctx.restore(); // kepala
                    ctx.restore();

                    } else if (id === 'sapi') {
                    // Sapi Hitam-Putih Gendut & Lucu Ber-Outline dengan Animasi Kaki Berjalan
                    const moveDir = (typeof tr !== 'undefined' && tr && typeof tr.vx === 'number' && Math.abs(tr.vx) > 0.01)
                        ? Math.sign(tr.vx)
                        : 1; // default menghadap & melangkah ke kanan (+1)
                    const flipX = moveDir < 0 ? -1 : 1;

                    const walkSpeed = 6.8;
                    const walkPhase = t * walkSpeed;
                    const bodyBob = Math.abs(Math.sin(walkPhase)) * -2.8;
                    const tailSwish = Math.sin(walkPhase * 0.85) * 0.16;
                    const earWag = Math.sin(t * 5.2) * 0.07;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#141A1E';
                    const cowWhite = '#F8FAFC';
                    const cowShade = '#DCE3EA';
                    const cowBlack = '#181E24';
                    const snoutPink = '#F49BAB';
                    const snoutShade = '#E07D8F';
                    const cheekPink = '#FB7185';
                    const hornTan = '#E59A52';
                    const hoofBrown = '#4B3022';

                    ctx.save();
                    ctx.translate(0, bodyBob);
                    ctx.scale(flipX, 1);
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan lembut di bawah kaki sapi
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
                    ctx.beginPath();
                    ctx.ellipse(-2, 58, 62, 9.5, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // 2. Ekor pendek montok berujung bulu hitam
                    ctx.save();
                    ctx.translate(-54, -22);
                    ctx.rotate(tailSwish);

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 9;
                    ctx.beginPath();
                    ctx.moveTo(4, 0);
                    ctx.bezierCurveTo(-16, -2, -22, 20, -13, 42);
                    ctx.stroke();

                    ctx.strokeStyle = cowWhite;
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.moveTo(4, 0);
                    ctx.bezierCurveTo(-16, -2, -22, 20, -13, 42);
                    ctx.stroke();

                    ctx.save();
                    ctx.translate(-13, 45);
                    ctx.rotate(0.28);
                    ctx.fillStyle = cowBlack;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.2;
                    ctx.beginPath();
                    ctx.moveTo(0, -6.5);
                    ctx.bezierCurveTo(10, -4, 12, 7.5, 3, 12.5);
                    ctx.bezierCurveTo(-3, 15.5, -11, 11, -8.5, 4);
                    ctx.bezierCurveTo(-12.5, 2, -10.5, -5.5, 0, -6.5);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    ctx.restore();

                    // Helper menggambar satu kaki sapi gendut berjalan + kuku cokelat tua
                    const drawWalkingCowLeg = (hipX, hipY, stridePhase, strideAmpX, liftAmpY, hasBlackPatch = false) => {
                        const swingX = Math.sin(stridePhase) * strideAmpX;
                        const rawLift = Math.cos(stridePhase) * liftAmpY;
                        const liftY = rawLift > 0 ? rawLift : rawLift * 0.2;

                        const footX = hipX + swingX;
                        const footY = hipY + 36 - liftY;
                        const kneeX = hipX + swingX * 0.42;
                        const kneeY = hipY + 18 - liftY * 0.42;

                        ctx.save();

                        // Batang kaki putih montok
                        ctx.fillStyle = cowWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.6;
                        ctx.beginPath();
                        ctx.moveTo(hipX - 9.5, hipY);
                        ctx.quadraticCurveTo(kneeX - 7.5, (hipY + kneeY) * 0.5, kneeX - 6.5, kneeY);
                        ctx.lineTo(kneeX + 6.5, kneeY);
                        ctx.quadraticCurveTo(kneeX + 7.5, (hipY + kneeY) * 0.5, hipX + 9.5, hipY);
                        ctx.closePath();
                        ctx.fill();

                        if (hasBlackPatch) {
                            ctx.save();
                            ctx.clip();
                            ctx.fillStyle = cowBlack;
                            ctx.beginPath();
                            ctx.ellipse(hipX + 2, hipY + 7, 11.5, 11, 0.2, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                        }

                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.6;
                        ctx.beginPath();
                        ctx.moveTo(hipX - 9.5, hipY);
                        ctx.quadraticCurveTo(kneeX - 7.5, (hipY + kneeY) * 0.5, kneeX - 6.5, kneeY);
                        ctx.lineTo(kneeX + 6.5, kneeY);
                        ctx.quadraticCurveTo(kneeX + 7.5, (hipY + kneeY) * 0.5, hipX + 9.5, hipY);
                        ctx.closePath();
                        ctx.stroke();

                        // Bagian bawah kaki & kuku teracak
                        const pitch = Math.atan2(footX - kneeX, footY - kneeY) * 0.3;
                        ctx.save();
                        ctx.translate(footX, footY);
                        ctx.rotate(-pitch);

                        const topLocalY = kneeY - footY;
                        ctx.fillStyle = cowWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.6;
                        ctx.beginPath();
                        ctx.moveTo(-6.5, topLocalY);
                        ctx.lineTo(-7.2, -4.5);
                        ctx.lineTo(7.2, -4.5);
                        ctx.lineTo(6.5, topLocalY);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = hoofBrown;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.4;
                        ctx.beginPath();
                        ctx.moveTo(-7.2, -4.5);
                        ctx.quadraticCurveTo(-10.5, 2, -6, 4);
                        ctx.quadraticCurveTo(0, 5, 1, 2);
                        ctx.quadraticCurveTo(3.5, 5, 8.2, 3);
                        ctx.quadraticCurveTo(9.8, -1, 7.2, -4.5);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        ctx.restore();
                        ctx.restore();
                    };

                    const p1 = walkPhase;
                    const p2 = walkPhase + Math.PI;
                    const p3 = walkPhase + Math.PI * 0.5;
                    const p4 = walkPhase + Math.PI * 1.5;

                    // 3. Kaki belakang
                    drawWalkingCowLeg(-25, 18, p2, 8, 5.5, false);
                    drawWalkingCowLeg(-43, 18, p1, 8, 5.5, true);

                    // 4. Ambing merah muda di bawah perut gendut
                    ctx.save();
                    ctx.translate(-22, 19);
                    ctx.fillStyle = snoutPink;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.4;
                    ctx.beginPath();
                    ctx.moveTo(-15, 0);
                    ctx.bezierCurveTo(-15, 12.5, 15, 12.5, 15, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    [-7.5, 0, 7.5].forEach((ux, idx) => {
                        ctx.fillStyle = idx === 0 ? hornTan : snoutPink;
                        ctx.beginPath();
                        ctx.roundRect(ux - 2.3, 6, 4.6, 6.5, 2);
                        ctx.fill();
                        ctx.stroke();
                    });
                    ctx.restore();

                    // 5. Kaki depan
                    drawWalkingCowLeg(12, 18, p3, 8.5, 6, false);
                    drawWalkingCowLeg(29, 18, p4, 8.5, 6, false);

                    // 6. Badan utama sapi gendut/montok + bercak hitam
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-54, -26);
                    ctx.bezierCurveTo(-40, -33, 22, -33, 38, -26);
                    ctx.bezierCurveTo(46, -24, 48, -14, 45, 4);
                    ctx.bezierCurveTo(44, 15, 38, 22, 28, 22);
                    ctx.lineTo(22, 22);
                    ctx.lineTo(20, 12);
                    ctx.lineTo(18, 22);
                    ctx.bezierCurveTo(-4, 26, -24, 26, -34, 22);
                    ctx.lineTo(-36, 12);
                    ctx.lineTo(-38, 22);
                    ctx.lineTo(-50, 22);
                    ctx.bezierCurveTo(-60, 16, -62, -10, -54, -26);
                    ctx.closePath();

                    ctx.fillStyle = cowWhite;
                    ctx.fill();
                    ctx.clip();

                    // Bayangan lembut di perut bawah
                    ctx.fillStyle = cowShade;
                    ctx.fillRect(-64, 14, 118, 12);

                    // Bercak hitam di punggung & sisi badan
                    ctx.fillStyle = cowBlack;
                    ctx.beginPath();
                    ctx.moveTo(-45, -34);
                    ctx.quadraticCurveTo(-30, -16, -14, -23);
                    ctx.quadraticCurveTo(-5, -28, -2, -16);
                    ctx.quadraticCurveTo(-12, -5, -29, -5);
                    ctx.quadraticCurveTo(-44, -5, -52, -16);
                    ctx.closePath();
                    ctx.fill();

                    ctx.beginPath();
                    ctx.ellipse(-6, -2, 9.5, 11.5, 0.35, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.beginPath();
                    ctx.moveTo(-54, 2);
                    ctx.quadraticCurveTo(-38, 5, -40, 20);
                    ctx.lineTo(-58, 20);
                    ctx.closePath();
                    ctx.fill();

                    ctx.beginPath();
                    ctx.moveTo(14, -34);
                    ctx.bezierCurveTo(24, -16, 19, 4, 12, 16);
                    ctx.lineTo(44, 16);
                    ctx.lineTo(46, -34);
                    ctx.closePath();
                    ctx.fill();

                    ctx.restore();

                    // Garis luar badan gendut
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.moveTo(-54, -26);
                    ctx.bezierCurveTo(-40, -33, 22, -33, 38, -26);
                    ctx.bezierCurveTo(46, -24, 48, -14, 45, 4);
                    ctx.bezierCurveTo(44, 15, 38, 22, 28, 22);
                    ctx.lineTo(22, 22);
                    ctx.lineTo(20, 12);
                    ctx.lineTo(18, 22);
                    ctx.bezierCurveTo(-4, 26, -24, 26, -34, 22);
                    ctx.lineTo(-36, 12);
                    ctx.lineTo(-38, 22);
                    ctx.lineTo(-50, 22);
                    ctx.bezierCurveTo(-60, 16, -62, -10, -54, -26);
                    ctx.closePath();
                    ctx.stroke();

                    // 7. Kepala sapi gendut & menggemaskan
                    ctx.save();
                    ctx.translate(35, -24);
                    ctx.rotate(Math.sin(walkPhase) * 0.03);

                    // Tanduk kecil kiri & kanan
                    const drawCowHorn = (hx, hy, tilt) => {
                        ctx.save();
                        ctx.translate(hx, hy);
                        ctx.rotate(tilt);
                        ctx.fillStyle = hornTan;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;
                        ctx.beginPath();
                        ctx.moveTo(-5.5, 4);
                        ctx.quadraticCurveTo(-6.5, -9.5, 0.5, -13.5);
                        ctx.quadraticCurveTo(6.5, -9.5, 5.5, 4);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                        ctx.restore();
                    };

                    drawCowHorn(-14, -25, -0.2);
                    drawCowHorn(14, -25, 0.2);

                    // Telinga kiri & kanan
                    const drawCowEar = (ex, ey, flipEar, baseRot) => {
                        ctx.save();
                        ctx.translate(ex, ey);
                        ctx.scale(flipEar, 1);
                        ctx.rotate(baseRot + earWag * flipEar);

                        ctx.fillStyle = cowBlack;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.4;
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.bezierCurveTo(-15, -11, -30, -9, -30, -1);
                        ctx.bezierCurveTo(-30, 8, -15, 12, 0, 5);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = snoutPink;
                        ctx.beginPath();
                        ctx.moveTo(-4, 1);
                        ctx.bezierCurveTo(-14, -5.5, -22, -4.5, -22, 0);
                        ctx.bezierCurveTo(-22, 4.5, -14, 6.5, -4, 3);
                        ctx.closePath();
                        ctx.fill();

                        ctx.restore();
                    };

                    drawCowEar(-21, -15, 1, -0.16);
                    drawCowEar(21, -15, -1, -0.16);

                    // Kepala bulat gemuk (chubby head)
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-25, -6);
                    ctx.bezierCurveTo(-26, -24, -12, -29, 0, -29);
                    ctx.bezierCurveTo(12, -29, 26, -24, 25, -6);
                    ctx.bezierCurveTo(25, 10, 19, 21, 0, 21);
                    ctx.bezierCurveTo(-19, 21, -25, 10, -25, -6);
                    ctx.closePath();

                    ctx.fillStyle = cowBlack;
                    ctx.fill();
                    ctx.clip();

                    // Pola putih di dahi & tengah wajah
                    ctx.fillStyle = cowWhite;
                    ctx.beginPath();
                    ctx.moveTo(-5, -30);
                    ctx.lineTo(9, -30);
                    ctx.bezierCurveTo(8, -14, 15, -5, 13, 10);
                    ctx.lineTo(-13, 10);
                    ctx.bezierCurveTo(-15, -5, -6, -14, -5, -30);
                    ctx.closePath();
                    ctx.fill();

                    ctx.restore();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.8;
                    ctx.beginPath();
                    ctx.moveTo(-25, -6);
                    ctx.bezierCurveTo(-26, -24, -12, -29, 0, -29);
                    ctx.bezierCurveTo(12, -29, 26, -24, 25, -6);
                    ctx.bezierCurveTo(25, 10, 19, 21, 0, 21);
                    ctx.bezierCurveTo(-19, 21, -25, 10, -25, -6);
                    ctx.closePath();
                    ctx.stroke();

                    // Pipi merona lucu di kiri & kanan
                    ctx.fillStyle = cheekPink;
                    ctx.globalAlpha = 0.65;
                    ctx.beginPath();
                    ctx.ellipse(-19, -2, 5.5, 3.5, 0, 0, Math.PI * 2);
                    ctx.ellipse(19, -2, 5.5, 3.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;

                    // Mata besar menggemaskan
                    const drawCowEye = (ex, ey) => {
                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3.2;
                            ctx.beginPath();
                            ctx.moveTo(ex - 6.5, ey);
                            ctx.lineTo(ex + 6.5, ey);
                            ctx.stroke();
                            return;
                        }
                        ctx.fillStyle = cowWhite;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;
                        ctx.beginPath();
                        ctx.arc(ex, ey, 8.4, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = cowBlack;
                        ctx.beginPath();
                        ctx.arc(ex, ey + 0.5, 4.8, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = cowWhite;
                        ctx.beginPath();
                        ctx.arc(ex - 1.7, ey - 1.7, 1.8, 0, Math.PI * 2);
                        ctx.arc(ex + 1.8, ey + 1.8, 0.9, 0, Math.PI * 2);
                        ctx.fill();
                    };

                    drawCowEye(-11.5, -10.5);
                    drawCowEye(11.5, -10.5);

                    // Dagu / bibir bawah merah muda
                    ctx.fillStyle = snoutShade;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.4;
                    ctx.beginPath();
                    ctx.ellipse(0, 18.5, 14, 7.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Senyum tipis manis di bawah hidung
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(0, 14, 5.5, 0.15 * Math.PI, 0.85 * Math.PI);
                    ctx.stroke();

                    // Moncong / hidung merah muda gendut
                    ctx.fillStyle = snoutPink;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.roundRect(-24, 0, 48, 17, 8.5);
                    ctx.fill();
                    ctx.stroke();

                    // Dua lubang hidung gelap
                    ctx.fillStyle = cowBlack;
                    ctx.beginPath();
                    ctx.ellipse(-12, 8.5, 3.5, 4.5, -0.15, 0, Math.PI * 2);
                    ctx.ellipse(12, 8.5, 3.5, 4.5, 0.15, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.restore(); // kepala
                    ctx.restore();

                    } else if (id === 'topi') {
    // Topi fedora kawaii: siluet jelas, brim lebar, pita, gesper, dan bunga kecil
    const hatBob = Math.sin(t * 3.8) * 1.8;
    const hatTilt = Math.sin(t * 2.8) * 0.025;
    const blink = (t * 0.85) % 2.4 > 2.25;

    const outline = '#2A1A19';
    const feltLight = '#FFD166';
    const feltMain = '#F2A93B';
    const feltShadow = '#B96B1E';
    const band = '#E95D78';
    const bandDark = '#A83250';
    const cream = '#FFF4D6';
    const white = '#FFFFFF';
    const black = '#32252A';
    const flowerCenter = '#F59E0B';

    ctx.save();
    ctx.translate(0, hatBob);
    ctx.rotate(hatTilt);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

   

    // Mahkota topi: lebih tinggi dan sedikit mengecil di bagian atas
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-43, 13);
    ctx.bezierCurveTo(-44, -10, -39, -35, -27, -49);
    ctx.bezierCurveTo(-17, -59, 12, -60, 25, -50);
    ctx.bezierCurveTo(37, -40, 42, -13, 43, 13);
    ctx.closePath();

    const crown = ctx.createLinearGradient(-42, -58, 43, 14);
    crown.addColorStop(0, '#FFE08A');
    crown.addColorStop(0.32, feltLight);
    crown.addColorStop(0.72, feltMain);
    crown.addColorStop(1, feltShadow);
    ctx.fillStyle = crown;
    ctx.fill();
    ctx.clip();

    // Highlight sisi kiri dan bayangan sisi kanan
    const volume = ctx.createLinearGradient(-44, 0, 44, 0);
    volume.addColorStop(0, 'rgba(255,255,255,0.20)');
    volume.addColorStop(0.45, 'rgba(255,255,255,0.05)');
    volume.addColorStop(1, 'rgba(90,40,15,0.25)');
    ctx.fillStyle = volume;
    ctx.fillRect(-48, -62, 96, 78);

    // Lekukan tengah khas fedora
    ctx.fillStyle = 'rgba(123, 65, 17, 0.20)';
    ctx.beginPath();
    ctx.moveTo(-23, -50);
    ctx.bezierCurveTo(-10, -39, 11, -37, 29, -48);
    ctx.bezierCurveTo(17, -33, -5, -33, -23, -50);
    ctx.closePath();
    ctx.fill();

    // Tekstur kain yang sangat halus
    ctx.strokeStyle = 'rgba(125, 68, 18, 0.09)';
    ctx.lineWidth = 1;
    for (let y = -47; y <= 8; y += 4) {
        ctx.beginPath();
        ctx.moveTo(-43, y);
        ctx.lineTo(43, y + 1);
        ctx.stroke();
    }

    // Pita topi yang mengikuti lengkung mahkota
    const ribbon = ctx.createLinearGradient(-44, -17, 44, 5);
    ribbon.addColorStop(0, bandDark);
    ribbon.addColorStop(0.35, band);
    ribbon.addColorStop(0.72, band);
    ribbon.addColorStop(1, bandDark);
    ctx.fillStyle = ribbon;
    ctx.beginPath();
    ctx.moveTo(-45, -18);
    ctx.quadraticCurveTo(0, -10, 45, -18);
    ctx.lineTo(45, 3);
    ctx.quadraticCurveTo(0, 11, -45, 3);
    ctx.closePath();
    ctx.fill();

    // Garis jahitan pita
    ctx.strokeStyle = 'rgba(255,255,255,0.40)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(-40, -14);
    ctx.quadraticCurveTo(0, -7, 40, -14);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();

    // Outline mahkota
    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-43, 13);
    ctx.bezierCurveTo(-44, -10, -39, -35, -27, -49);
    ctx.bezierCurveTo(-17, -59, 12, -60, 25, -50);
    ctx.bezierCurveTo(37, -40, 42, -13, 43, 13);
    ctx.stroke();

    // Garis lekukan atas dan garis bawah pita
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-22, -49);
    ctx.bezierCurveTo(-7, -37, 12, -35, 29, -47);
    ctx.moveTo(-41, 3);
    ctx.quadraticCurveTo(0, 11, 41, 3);
    ctx.stroke();

    // Gesper pita: penanda visual kuat bahwa ini topi
    ctx.fillStyle = '#FFE08A';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(29, -9, 13, 13, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = band;
    ctx.beginPath();
    ctx.roundRect(32, -6, 7, 7, 1);
    ctx.fill();

    // Brim depan dibuat lebar dan melengkung agar siluet topi terbaca jelas
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-43, 10);
    ctx.bezierCurveTo(-67, 11, -84, 18, -79, 28);
    ctx.bezierCurveTo(-70, 40, -36, 44, 2, 43);
    ctx.bezierCurveTo(40, 43, 70, 37, 79, 27);
    ctx.bezierCurveTo(84, 18, 67, 11, 43, 10);
    ctx.quadraticCurveTo(0, 18, -43, 10);
    ctx.closePath();

    const brim = ctx.createRadialGradient(4, 19, 12, 0, 25, 86);
    brim.addColorStop(0, '#FFE08A');
    brim.addColorStop(0.55, feltLight);
    brim.addColorStop(0.86, feltMain);
    brim.addColorStop(1, feltShadow);
    ctx.fillStyle = brim;
    ctx.fill();
    ctx.clip();

    // Highlight lengkung brim
    ctx.strokeStyle = 'rgba(255,250,220,0.50)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-65, 28);
    ctx.bezierCurveTo(-35, 38, 36, 38, 66, 26);
    ctx.stroke();
    ctx.restore();

    // Outline brim
    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-43, 10);
    ctx.bezierCurveTo(-67, 11, -84, 18, -79, 28);
    ctx.bezierCurveTo(-70, 40, -36, 44, 2, 43);
    ctx.bezierCurveTo(40, 43, 70, 37, 79, 27);
    ctx.bezierCurveTo(84, 18, 67, 11, 43, 10);
    ctx.quadraticCurveTo(0, 18, -43, 10);
    ctx.closePath();
    ctx.stroke();

    // Wajah kecil: lucu, tetapi tidak menghilangkan bentuk topi
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-20, -27);
    ctx.quadraticCurveTo(-15, -31, -10, -27);
    ctx.moveTo(11, -27);
    ctx.quadraticCurveTo(16, -31, 21, -27);
    ctx.stroke();

    const drawEye = (x) => {
        if (blink) {
            ctx.beginPath();
            ctx.moveTo(x - 5, -12);
            ctx.quadraticCurveTo(x, -8, x + 5, -12);
            ctx.stroke();
            return;
        }
        ctx.fillStyle = white;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.7;
        ctx.beginPath();
        ctx.ellipse(x, -12, 7, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = black;
        ctx.beginPath();
        ctx.arc(x + 1, -11, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = white;
        ctx.beginPath();
        ctx.arc(x - 1, -13, 1.6, 0, Math.PI * 2);
        ctx.fill();
    };
    drawEye(-13);
    drawEye(15);

    // Pipi dan senyum kecil
    ctx.fillStyle = 'rgba(255, 126, 153, 0.68)';
    ctx.beginPath();
    ctx.ellipse(-22, -1, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(24, -1, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.quadraticCurveTo(1, 5, 7, 0);
    ctx.stroke();

    // Dua bintang kecil sebagai aksen imut di brim
    ctx.fillStyle = '#FFF1A8';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.5;
    const star = (x, y, s) => {
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = -Math.PI / 2 + i * Math.PI / 4;
            const r = i % 2 === 0 ? s : s * 0.38;
            const px = x + Math.cos(a) * r;
            const py = y + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    };
    star(-54, 26, 4);
    star(55, 25, 3.5);

    ctx.restore();

               

               

               

               } else if (id === 'ular') {
    // =========================================================
    // GREEN SNAKE – LONG NATURAL SLITHER (FLIPPED HORIZONTAL)
    // Semi-realistic cute animated snake
    // =========================================================

    const phase = t * 3.4;
    const blinkCycle = (t * 0.72) % 1;
    const isBlinking = blinkCycle > 0.955;

    const tonguePulse = Math.pow(
        Math.max(0, Math.sin(t * 5.2)),
        9
    );

    const C = {
        outline: '#263D19',
        bright: '#A7D85D',
        mid: '#76AD38',
        dark: '#4B7928',
        deep: '#31551D',
        spot: '#35551E',
        spotLight: '#5F8B32',
        belly: '#F0E8CB',
        bellyShade: '#CFC49F',
        bellyLine: '#B5A77D',
        highlight: 'rgba(255,255,255,0.32)',
        tongue: '#D75D69',
        tongueDark: '#853C46',
        eye: '#DDAE37',
        pupil: '#172014'
    };

    ctx.save();
    ctx.scale(-1, 1);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // ---------------------------------------------------------
    // 1. BODY SPINE
    // u = 0 : tail
    // u = 1 : neck / head
    // After flip: Head faces RIGHT, tail trails behind to the LEFT.
    // ---------------------------------------------------------

    const steps = 110;
    const spine = [];

    const smoothStep = (v) => {
        v = Math.max(0, Math.min(1, v));
        return v * v * (3 - 2 * v);
    };

    const getSnakePoint = (u) => {

        // Longer body
        const x = 150 - u * 250;

        // Natural traveling S-shaped movement
        const envelope = Math.pow(
            Math.sin(Math.PI * u), 0.8
        );

        const wave1 = Math.sin(
            (1 - u) * Math.PI * 3.5 + phase
        );

        const wave2 = Math.sin(
            (1 - u) * Math.PI * 1.7 + phase * 0.72
        );

        const wave = (
            wave1 * 0.72 +
            wave2 * 0.28
        ) * 11 * envelope;

        // Slightly raised neck, still close to ground
        const neckLift = -3.5 * smoothStep(
            (u - 0.82) / 0.18
        );

        // Tail gently curves
        const tailCurl = -5 * Math.pow(
            Math.max(0, (0.12 - u) / 0.12),
            1.4
        );

        const y = 20 + wave + neckLift + tailCurl;

        // Naturally tapered tail and thicker front body
        const radius = 1.7 + 8.8 * Math.pow(u, 0.72);

        return { x, y, radius };
    };

    for (let i = 0; i <= steps; i++) {
        spine.push(getSnakePoint(i / steps));
    }

    // ---------------------------------------------------------
    // 2. BODY GEOMETRY
    // Correct upper and lower normals
    // ---------------------------------------------------------

    const getFrame = (i) => {
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(steps, i + 1)];

        const angle = Math.atan2(
            next.y - prev.y,
            next.x - prev.x
        );

        return {
            angle,
            // Upper surface
            ux: Math.sin(angle),
            uy: -Math.cos(angle),
            // Lower surface
            dx: -Math.sin(angle),
            dy: Math.cos(angle)
        };
    };

    const upperEdge = [];
    const lowerEdge = [];

    spine.forEach((p, i) => {
        const f = getFrame(i);

        upperEdge.push({
            x: p.x + f.ux * p.radius,
            y: p.y + f.uy * p.radius
        });

        lowerEdge.push({
            x: p.x + f.dx * p.radius,
            y: p.y + f.dy * p.radius
        });
    });

    // ---------------------------------------------------------
    // 3. GROUND SHADOW
    // ---------------------------------------------------------

    ctx.save();

    ctx.fillStyle = 'rgba(24,35,18,0.16)';

    for (let i = 4; i < steps; i += 8) {
        const p = spine[i];

        ctx.beginPath();
        ctx.ellipse(
            p.x + 2,
            p.y + p.radius + 4,
            p.radius * 1.8,
            3.5,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    ctx.restore();

    // ---------------------------------------------------------
    // 4. COMPLETE BODY SILHOUETTE
    // ---------------------------------------------------------

    ctx.beginPath();

    upperEdge.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
    });

    for (let i = lowerEdge.length - 1; i >= 0; i--) {
        ctx.lineTo(lowerEdge[i].x, lowerEdge[i].y);
    }

    ctx.closePath();

    const bodyGradient = ctx.createLinearGradient(
        0, 5, 0, 38
    );

    bodyGradient.addColorStop(0, C.bright);
    bodyGradient.addColorStop(0.22, '#8DC44B');
    bodyGradient.addColorStop(0.52, C.mid);
    bodyGradient.addColorStop(0.82, C.dark);
    bodyGradient.addColorStop(1, C.deep);

    ctx.fillStyle = bodyGradient;
    ctx.fill();

    ctx.strokeStyle = C.outline;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // ---------------------------------------------------------
    // 5. BELLY – CREAM UNDERSIDE
    // Follows the real lower surface of the snake
    // ---------------------------------------------------------

    for (let i = 0; i < steps; i++) {
        const p0 = spine[i];
        const p1 = spine[i + 1];

        const f0 = getFrame(i);
        const f1 = getFrame(i + 1);

        ctx.strokeStyle = C.bellyShade;
        ctx.lineWidth = Math.max(
            1.5,
            p1.radius * 1.02
        );

        ctx.beginPath();

        ctx.moveTo(
            p0.x + f0.dx * p0.radius * 0.57,
            p0.y + f0.dy * p0.radius * 0.57
        );

        ctx.lineTo(
            p1.x + f1.dx * p1.radius * 0.57,
            p1.y + f1.dy * p1.radius * 0.57
        );

        ctx.stroke();

        ctx.strokeStyle = C.belly;
        ctx.lineWidth = Math.max(
            1.2,
            p1.radius * 0.76
        );

        ctx.beginPath();

        ctx.moveTo(
            p0.x + f0.dx * p0.radius * 0.59,
            p0.y + f0.dy * p0.radius * 0.59
        );

        ctx.lineTo(
            p1.x + f1.dx * p1.radius * 0.59,
            p1.y + f1.dy * p1.radius * 0.59
        );

        ctx.stroke();
    }

    // Belly scales / transverse plates
    for (let i = 8; i < steps - 3; i += 3) {

        const p = spine[i];

        const w = p.radius * 0.40;

        ctx.strokeStyle = 'rgba(139,120,77,0.38)';
        ctx.lineWidth = 0.8;

        ctx.beginPath();

        ctx.moveTo(
            p.x - w,
            p.y + p.radius * 0.45
        );

        ctx.quadraticCurveTo(
            p.x,
            p.y + p.radius * 0.92,
            p.x + w,
            p.y + p.radius * 0.45
        );

        ctx.stroke();
    }

    // ---------------------------------------------------------
    // 6. NATURAL SNAKE SPOTS
    // Irregular markings on upper surface
    // ---------------------------------------------------------

    const spots = [
        7, 13, 19, 26, 33, 40,
        47, 54, 61, 68, 75, 82,
        89, 96, 103
    ];

    spots.forEach((idx, n) => {

        const p = spine[idx];
        const f = getFrame(idx);

        const side = n % 2 === 0 ? 0.43 : -0.38;

        const sx = p.x + f.ux * p.radius * side;
        const sy = p.y + f.uy * p.radius * side;

        const spotSize = p.radius * (
            0.24 + (n % 3) * 0.035
        );

        ctx.save();

        ctx.translate(sx, sy);
        ctx.rotate(f.angle);

        ctx.fillStyle = C.spot;

        ctx.beginPath();
        ctx.ellipse(
            0,
            0,
            spotSize * 1.35,
            spotSize * 0.75,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 0.8;
        ctx.stroke();

        ctx.restore();
    });

    // ---------------------------------------------------------
    // 7. SUBTLE SCALE TEXTURE
    // Small overlapping scales, not excessive
    // ---------------------------------------------------------

    ctx.save();

    for (let i = 12; i < steps - 8; i += 4) {

        const p = spine[i];
        const f = getFrame(i);

        const scale = p.radius * 0.16;

        ctx.fillStyle = 'rgba(224,255,174,0.17)';

        ctx.beginPath();
        ctx.ellipse(
            p.x + f.ux * p.radius * 0.52,
            p.y + f.uy * p.radius * 0.52,
            scale * 1.25,
            scale * 0.7,
            f.angle,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    ctx.restore();

    // ---------------------------------------------------------
    // 8. BACK HIGHLIGHT
    // ---------------------------------------------------------

    for (let i = 0; i < steps - 1; i++) {

        const p0 = spine[i];
        const p1 = spine[i + 1];

        const f0 = getFrame(i);
        const f1 = getFrame(i + 1);

        ctx.strokeStyle = C.highlight;
        ctx.lineWidth = Math.max(
            0.8,
            p1.radius * 0.15
        );

        ctx.beginPath();

        ctx.moveTo(
            p0.x + f0.ux * p0.radius * 0.77,
            p0.y + f0.uy * p0.radius * 0.77
        );

        ctx.lineTo(
            p1.x + f1.ux * p1.radius * 0.77,
            p1.y + f1.uy * p1.radius * 0.77
        );

        ctx.stroke();
    }

    // ---------------------------------------------------------
    // 9. HEAD POSITION AND DIRECTION
    // Head follows the direction of the spine
    // ---------------------------------------------------------

    const neck = spine[steps];
    const headFrame = getFrame(steps);

    const headX = neck.x + Math.cos(headFrame.angle) * 14;
    const headY = neck.y + Math.sin(headFrame.angle) * 14;

    const headRotation = headFrame.angle - Math.PI;

    ctx.save();

    ctx.translate(headX, headY);
    ctx.rotate(headRotation);

    // ---------------------------------------------------------
    // 10. FORKED TONGUE
    // ---------------------------------------------------------

    const tongueLength = 12 + tonguePulse * 12;
    const tongueY = Math.sin(t * 9) * 1.8;

    ctx.strokeStyle = C.tongueDark;
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(-24, 5);
    ctx.lineTo(-29, 6);
    ctx.stroke();

    if (tonguePulse > 0.12) {

        ctx.strokeStyle = C.tongue;
        ctx.lineWidth = 2.1;

        ctx.beginPath();

        ctx.moveTo(-28, 6);
        ctx.lineTo(-28 - tongueLength, 7 + tongueY);

        ctx.lineTo(
            -32 - tongueLength,
            3 + tongueY
        );

        ctx.moveTo(-28 - tongueLength, 7 + tongueY);

        ctx.lineTo(
            -33 - tongueLength,
            12 + tongueY
        );

        ctx.stroke();
    }

    // ---------------------------------------------------------
    // 11. HEAD SHAPE
    // Wider rear skull, rounded snout
    // ---------------------------------------------------------

    const drawHeadPath = () => {
        ctx.beginPath();

        ctx.moveTo(-29, 4);

        ctx.bezierCurveTo(
            -31, -5,
            -23, -12,
            -12, -15
        );

        ctx.bezierCurveTo(
            -3, -20,
            11, -17,
            19, -10
        );

        ctx.bezierCurveTo(
            25, -5,
            25, 5,
            18, 12
        );

        ctx.bezierCurveTo(
            9, 19,
            -13, 16,
            -29, 4
        );

        ctx.closePath();
    };

    drawHeadPath();

    const headGradient = ctx.createLinearGradient(
        -15, -19, 12, 17
    );

    headGradient.addColorStop(0, '#B8E976');
    headGradient.addColorStop(0.3, C.bright);
    headGradient.addColorStop(0.68, C.mid);
    headGradient.addColorStop(1, C.dark);

    ctx.fillStyle = headGradient;
    ctx.fill();

    ctx.strokeStyle = C.outline;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // ---------------------------------------------------------
    // 12. HEAD PATTERNS
    // ---------------------------------------------------------

    ctx.save();

    ctx.fillStyle = C.spot;

    ctx.beginPath();
    ctx.ellipse(-5, -12, 4, 2.3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(10, -12, 3.5, 2, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Soft head highlight
    ctx.fillStyle = 'rgba(255,255,255,0.30)';

    ctx.beginPath();
    ctx.ellipse(
        -13, -9,
        9, 2.7,
        -0.22,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.restore();

    // ---------------------------------------------------------
    // 13. LOWER JAW
    // ---------------------------------------------------------

    ctx.fillStyle = '#D8DDA1';

    ctx.beginPath();
    ctx.moveTo(-28, 5);

    ctx.quadraticCurveTo(
        -11, 14,
        9, 12
    );

    ctx.quadraticCurveTo(
        17, 12,
        20, 8
    );

    ctx.quadraticCurveTo(
        9, 20,
        -15, 13
    );

    ctx.closePath();
    ctx.fill();

    // Mouth line
    ctx.strokeStyle = C.outline;
    ctx.lineWidth = 1.6;

    ctx.beginPath();
    ctx.moveTo(-27, 5);
    ctx.quadraticCurveTo(-8, 12, 12, 10);
    ctx.stroke();

    // ---------------------------------------------------------
    // 14. EYE SOCKET
    // ---------------------------------------------------------

    ctx.fillStyle = 'rgba(40,70,24,0.22)';

    ctx.beginPath();
    ctx.ellipse(-5, -9, 9, 9, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.save();
    ctx.translate(-5, -9);

    if (isBlinking) {

        ctx.strokeStyle = C.outline;
        ctx.lineWidth = 2.8;

        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.quadraticCurveTo(0, 3, 6, 0);
        ctx.stroke();

    } else {

        ctx.fillStyle = '#FFFDF0';
        ctx.beginPath();
        ctx.ellipse(0, 0, 6.8, 7.4, -0.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = C.outline;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Amber iris
        ctx.fillStyle = C.eye;

        ctx.beginPath();
        ctx.ellipse(
            -0.5, 0.5,
            4.3, 5.4,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Vertical snake pupil
        ctx.fillStyle = C.pupil;

        ctx.beginPath();
        ctx.ellipse(
            -0.5, 0.5,
            1.35, 4.1,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Eye sparkle
        ctx.fillStyle = '#FFFFFF';

        ctx.beginPath();
        ctx.arc(-2.3, -2.2, 1.7, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();

    // ---------------------------------------------------------
    // 15. EYEBROW / UPPER EYE RIDGE
    // ---------------------------------------------------------

    ctx.strokeStyle = C.outline;
    ctx.lineWidth = 2.6;

    ctx.beginPath();

    ctx.moveTo(-12, -15);

    ctx.quadraticCurveTo(
        -5, -21,
        3, -15
    );

    ctx.stroke();

    // ---------------------------------------------------------
    // 16. NOSTRILS
    // ---------------------------------------------------------

    ctx.fillStyle = C.deep;

    ctx.beginPath();
    ctx.ellipse(-23, 0, 1.7, 1.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.4)';

    ctx.beginPath();
    ctx.arc(-23.5, -0.6, 0.55, 0, Math.PI * 2);
    ctx.fill();

    // ---------------------------------------------------------
    // 17. CHEEK DETAIL
    // ---------------------------------------------------------

    ctx.fillStyle = 'rgba(237,143,117,0.27)';

    ctx.beginPath();
    ctx.ellipse(-15, 6, 4, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();


                } else if (id === 'vas') {
                    // Vas Bunga Biru Realistis & Lucu Sesuai Referensi Gambar
                    const breeze = Math.sin(t * 2.8) * 0.045;
                    const flowerBob = Math.sin(t * 3.6) * 1.8;

                    const outline = '#1E293B';
                    const vaseLight = '#7CC4F8';
                    const vaseMid = '#54A5E5';
                    const vaseShadow = '#347BB8';
                    const vaseRimLight = '#A8D8FC';
                    const leafBright = '#4DA854';
                    const leafMid = '#2E8540';
                    const leafDark = '#1E6230';
                    const flowerOrange = '#F7A84B';
                    const flowerPeach = '#FBC272';
                    const flowerCenter = '#FFF3B0';

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan lembut di bawah alas vas
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
                    ctx.beginPath();
                    ctx.ellipse(0, 62, 34, 6.5, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Helper menggambar helai daun panjang berurat halus
                    const drawFoliageLeaf = (baseX, baseY, angle, len, maxW, fillCol, veinCol, droop = 0) => {
                        ctx.save();
                        ctx.translate(baseX, baseY);
                        ctx.rotate(angle + breeze * (0.6 + Math.abs(angle) * 0.5));

                        ctx.fillStyle = fillCol;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 2.2;

                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.bezierCurveTo(
                            -maxW * 0.65, -len * 0.35 + droop * 0.4,
                            -maxW * 0.42, -len * 0.78 + droop * 0.8,
                            0, -len + droop
                        );
                        ctx.bezierCurveTo(
                            maxW * 0.42, -len * 0.78 + droop * 0.8,
                            maxW * 0.65, -len * 0.35 + droop * 0.4,
                            0, 0
                        );
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Tulang daun utama & urat daun menyirip halus
                        ctx.strokeStyle = veinCol;
                        ctx.lineWidth = 1.15;
                        ctx.beginPath();
                        ctx.moveTo(0, -3);
                        ctx.quadraticCurveTo(maxW * 0.04, -len * 0.48 + droop * 0.5, 0, -len * 0.86 + droop * 0.85);
                        ctx.stroke();

                        const ribCount = 5;
                        for (let r = 1; r <= ribCount; r++) {
                            const frac = r / (ribCount + 1);
                            const ry = -len * frac + droop * frac * 0.75;
                            const rw = maxW * 0.32 * Math.sin(frac * Math.PI);
                            ctx.beginPath();
                            ctx.moveTo(0, ry);
                            ctx.lineTo(-rw, ry - 4);
                            ctx.moveTo(0, ry);
                            ctx.lineTo(rw, ry - 4);
                            ctx.stroke();
                        }

                        ctx.restore();
                    };

                    // Helper menggambar bunga kecil 5 kelopak lucu
                    const drawSmallBlossom = (fx, fy, radius, rot, phase = 0) => {
                        const sway = Math.sin(t * 3.8 + phase) * 0.08;
                        ctx.save();
                        ctx.translate(fx, fy + flowerBob * 0.5);
                        ctx.rotate(rot + sway);

                        for (let p = 0; p < 5; p++) {
                            const pAng = (p / 5) * Math.PI * 2;
                            ctx.save();
                            ctx.rotate(pAng);

                            const pGrad = ctx.createRadialGradient(0, -radius * 0.4, 1, 0, -radius * 0.65, radius * 0.7);
                            pGrad.addColorStop(0, flowerPeach);
                            pGrad.addColorStop(1, flowerOrange);

                            ctx.fillStyle = pGrad;
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 1.7;
                            ctx.beginPath();
                            ctx.ellipse(0, -radius * 0.62, radius * 0.36, radius * 0.48, 0, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.stroke();
                            ctx.restore();
                        }

                        // Pusat bunga kuning cerah
                        ctx.fillStyle = flowerCenter;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.arc(0, 0, radius * 0.25, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.restore();
                    };

                    // 2. Rumpun daun lapis belakang (lebih gelap agar berdimensi)
                    drawFoliageLeaf(-6, -12, -0.34, 78, 17, leafDark, 'rgba(255,255,255,0.22)');
                    drawFoliageLeaf(4, -12, -0.06, 84, 16, leafDark, 'rgba(255,255,255,0.22)');
                    drawFoliageLeaf(10, -12, 0.24, 88, 16, leafDark, 'rgba(255,255,255,0.22)');
                    drawFoliageLeaf(16, -12, 0.44, 72, 15, leafMid, 'rgba(255,255,255,0.25)');

                    // 3. Rumpun daun lapis tengah & depan
                    drawFoliageLeaf(-12, -12, -0.52, 74, 17, leafMid, 'rgba(255,255,255,0.28)');
                    drawFoliageLeaf(-2, -12, -0.20, 76, 16, leafMid, 'rgba(255,255,255,0.28)');
                    drawFoliageLeaf(8, -12, 0.12, 64, 15, leafBright, 'rgba(255,255,255,0.32)');
                    drawFoliageLeaf(18, -12, 0.56, 62, 14, leafBright, 'rgba(255,255,255,0.32)');

                    // Daun melengkung ke bawah di sisi kiri sesuai gambar
                    ctx.save();
                    ctx.translate(-15, -14);
                    ctx.rotate(-0.68 + breeze * 0.7);
                    ctx.fillStyle = leafMid;
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.bezierCurveTo(-10, -18, -24, -16, -28, 4);
                    ctx.bezierCurveTo(-30, 14, -22, 22, -18, 24);
                    ctx.bezierCurveTo(-16, 12, -12, 4, 0, 0);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.strokeStyle = 'rgba(255,255,255,0.26)';
                    ctx.lineWidth = 1.1;
                    ctx.beginPath();
                    ctx.moveTo(-2, -2);
                    ctx.quadraticCurveTo(-18, -10, -21, 16);
                    ctx.stroke();
                    ctx.restore();

                    // Daun pendek membulat di pangkal kiri & kanan
                    drawFoliageLeaf(-14, -10, -0.95, 28, 13, leafMid, 'rgba(255,255,255,0.25)');
                    drawFoliageLeaf(15, -10, 0.92, 30, 13, leafMid, 'rgba(255,255,255,0.25)');

                    // 4. Bunga-bunga kecil oranye tersebar di antara daun
                    drawSmallBlossom(21, -56, 11.5, 0.2, 0.4);
                    drawSmallBlossom(5, -52, 7.2, -0.3, 1.2);
                    drawSmallBlossom(-19, -36, 6.5, 0.5, 2.0);
                    drawSmallBlossom(-17, -28, 5.2, -0.2, 2.7);
                    drawSmallBlossom(23, -34, 8.5, 0.1, 1.6);
                    drawSmallBlossom(26, -21, 6.2, 0.4, 3.1);
                    drawSmallBlossom(-12, -14, 10.5, -0.25, 0.9);
                    drawSmallBlossom(-4, -5, 5.5, 0.3, 2.3);
                    drawSmallBlossom(18, -6, 8.2, -0.15, 1.8);

                    // 5. Badan vas keramik biru muda berdimensi 3D
                    const drawVasBodyPath = () => {
                        ctx.beginPath();
                        // Bibir atas vas
                        ctx.moveTo(-20, -12);
                        ctx.lineTo(20, -12);
                        ctx.quadraticCurveTo(23, -12, 23, -8);
                        ctx.quadraticCurveTo(23, -4, 17, -3);
                        // Leher ramping menyempit lalu melebar ke tubuh bulat-lonjong
                        ctx.bezierCurveTo(13, 6, 33, 14, 33, 36);
                        ctx.bezierCurveTo(33, 52, 20, 60, 12, 61);
                        ctx.lineTo(-12, 61);
                        ctx.bezierCurveTo(-20, 60, -33, 52, -33, 36);
                        ctx.bezierCurveTo(-33, 14, -13, 6, -17, -3);
                        ctx.quadraticCurveTo(-23, -4, -23, -8);
                        ctx.quadraticCurveTo(-23, -12, -20, -12);
                        ctx.closePath();
                    };

                    ctx.save();
                    drawVasBodyPath();

                    // Gradasi keramik utama dari kiri terang ke kanan teduh
                    const vasGrad = ctx.createLinearGradient(-34, 0, 34, 0);
                    vasGrad.addColorStop(0, vaseLight);
                    vasGrad.addColorStop(0.28, vaseRimLight);
                    vasGrad.addColorStop(0.62, vaseMid);
                    vasGrad.addColorStop(1, vaseShadow);
                    ctx.fillStyle = vasGrad;
                    ctx.fill();
                    ctx.clip();

                    // Bayangan lengkung di sisi kanan vas
                    ctx.fillStyle = 'rgba(23, 58, 94, 0.24)';
                    ctx.beginPath();
                    ctx.ellipse(24, 32, 16, 36, 0.08, 0, Math.PI * 2);
                    ctx.fill();

                    // Bayangan di bawah bibir vas
                    ctx.fillStyle = 'rgba(23, 58, 94, 0.16)';
                    ctx.fillRect(-26, -3, 52, 7);

                    // Strip bibir atas biru muda cerah
                    ctx.fillStyle = vaseRimLight;
                    ctx.fillRect(-25, -13, 50, 9.5);

                    // Alas bawah vas yang lebih gelap
                    ctx.fillStyle = vaseShadow;
                    ctx.fillRect(-35, 56, 70, 7);

                    // Kilau specular memanjang di sisi kiri vas keramik
                    const shineGrad = ctx.createLinearGradient(-22, 4, -10, 52);
                    shineGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
                    shineGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.25)');
                    shineGrad.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
                    ctx.fillStyle = shineGrad;
                    ctx.beginPath();
                    ctx.ellipse(-15, 28, 5.5, 22, -0.14, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.restore();

                    // Garis batas bibir atas & garis luar vas yang rapi
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.2;
                    ctx.beginPath();
                    ctx.moveTo(-22, -3.5);
                    ctx.quadraticCurveTo(0, -1, 22, -3.5);
                    ctx.stroke();

                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.2;
                    drawVasBodyPath();
                    ctx.stroke();

                    ctx.restore();

                    } else if (id === 'wortel' || id === 'carrot') {
                    // Wortel Lucu & Menggemaskan Sesuai Referensi Gambar (Kawaii Carrot)
                    const bob = Math.sin(t * 3.8) * 2.5;
                    const sway = Math.sin(t * 4.2) * 0.045;
                    const blink = (t * 0.85) % 1 > 0.94;

                    const outline = '#1A110B';
                    const carrotLight = '#FF841C';
                    const carrotMain = '#F97316';
                    const carrotShadow = '#EA580C';
                    const leafGreen = '#15803D';
                    const leafLight = '#22C55E';
                    const cheekPink = '#FB7185';

                    ctx.save();
                    ctx.translate(0, bob);
                    ctx.rotate(0.12); // sedikit miring sesuai referensi gambar
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan lembut di bawah wortel
                    ctx.fillStyle = 'rgba(30, 41, 59, 0.16)';
                    ctx.beginPath();
                    ctx.ellipse(-8, 62, 16, 5, 0.1, 0, Math.PI * 2);
                    ctx.fill();

                    // 2. Daun hijau bergerigi rimbun di bagian atas (3 cabang utama)
                    ctx.save();
                    ctx.translate(6, -26);
                    ctx.rotate(sway);

                    const drawCarrotLeaf = (lx, ly, scaleX, scaleY, rot) => {
                        ctx.save();
                        ctx.translate(lx, ly);
                        ctx.scale(scaleX, scaleY);
                        ctx.rotate(rot);

                        ctx.fillStyle = leafLight;
                        ctx.strokeStyle = outline;
                        ctx.lineWidth = 3.2;

                        // Pola daun bergerigi khas daun wortel
                        ctx.beginPath();
                        ctx.moveTo(0, 0);
                        ctx.quadraticCurveTo(-7, -4, -10, -10);
                        ctx.quadraticCurveTo(-14, -10, -12, -18);
                        ctx.quadraticCurveTo(-18, -19, -13, -26);
                        ctx.quadraticCurveTo(-16, -28, -10, -32);
                        ctx.quadraticCurveTo(-12, -35, -5, -39);
                        ctx.quadraticCurveTo(-7, -43, 0, -46); // pucuk atas
                        ctx.quadraticCurveTo(7, -43, 5, -39);
                        ctx.quadraticCurveTo(12, -35, 10, -32);
                        ctx.quadraticCurveTo(16, -28, 13, -26);
                        ctx.quadraticCurveTo(18, -19, 12, -18);
                        ctx.quadraticCurveTo(14, -10, 10, -10);
                        ctx.quadraticCurveTo(7, -4, 0, 0);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();

                        // Garis tulang daun di tengah
                        ctx.strokeStyle = leafGreen;
                        ctx.lineWidth = 2.0;
                        ctx.beginPath();
                        ctx.moveTo(0, -2);
                        ctx.quadraticCurveTo(1, -18, 0, -38);
                        ctx.moveTo(-1, -12); ctx.quadraticCurveTo(-5, -16, -9, -20);
                        ctx.moveTo(1, -12);  ctx.quadraticCurveTo(5, -16, 9, -20);
                        ctx.moveTo(-1, -22); ctx.quadraticCurveTo(-6, -26, -11, -30);
                        ctx.moveTo(1, -22);  ctx.quadraticCurveTo(6, -26, 11, -30);
                        ctx.stroke();

                        ctx.restore();
                    };

                    // Daun belakang kiri & kanan
                    drawCarrotLeaf(-11, -4, 0.9, 0.85, -0.45);
                    drawCarrotLeaf(12, -3, 0.85, 0.82, 0.52);

                    // Daun utama tengah atas
                    drawCarrotLeaf(0, -6, 1.05, 1.05, 0.04);

                    ctx.restore();

                    // 3. Badan wortel (mengerucut ke bawah, agak melengkung manis)
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(-23, -24);
                    ctx.quadraticCurveTo(0, -30, 24, -22);
                    ctx.quadraticCurveTo(28, -10, 24, 6);
                    ctx.bezierCurveTo(14, 28, -8, 54, -18, 64); // ujung bawah runcing membulat
                    ctx.quadraticCurveTo(-24, 65, -24, 58);
                    ctx.bezierCurveTo(-20, 48, -25, 20, -26, -2);
                    ctx.quadraticCurveTo(-26, -14, -23, -24);
                    ctx.closePath();

                    const carrotGrad = ctx.createLinearGradient(-26, -26, 26, 62);
                    carrotGrad.addColorStop(0, carrotLight);
                    carrotGrad.addColorStop(0.5, carrotMain);
                    carrotGrad.addColorStop(1, carrotShadow);
                    ctx.fillStyle = carrotGrad;
                    ctx.fill();
                    ctx.clip();

                    // Highlight halus di sisi kiri badan wortel
                    ctx.fillStyle = 'rgba(255, 251, 235, 0.22)';
                    ctx.beginPath();
                    ctx.ellipse(-14, 12, 6, 36, -0.15, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.restore();

                    // Garis luar tubuh wortel
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 3.6;
                    ctx.beginPath();
                    ctx.moveTo(-23, -24);
                    ctx.quadraticCurveTo(0, -30, 24, -22);
                    ctx.quadraticCurveTo(28, -10, 24, 6);
                    ctx.bezierCurveTo(14, 28, -8, 54, -18, 64);
                    ctx.quadraticCurveTo(-24, 65, -24, 58);
                    ctx.bezierCurveTo(-20, 48, -25, 20, -26, -2);
                    ctx.quadraticCurveTo(-26, -14, -23, -24);
                    ctx.closePath();
                    ctx.stroke();

                    // 4. Garis-garis tekstur wortel khas (horizontal melengkung tipis)
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.2;
                    [
                        [-21, -19, -4, -19],
                        [14, -11, 24, -10],
                        [-25, 14, -12, 16],
                        [10, 18, 20, 19],
                        [-23, 36, -15, 37],
                        [-21, 48, -14, 48]
                    ].forEach(([x1, y1, x2, y2]) => {
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + 1.2, x2, y2);
                        ctx.stroke();
                    });

                    // 5. Wajah imut (mata besar berbinar, pipi merona, senyum manis)
                    const faceY = -10;

                    // Pipi merona merah muda
                    ctx.fillStyle = cheekPink;
                    ctx.globalAlpha = 0.65;
                    ctx.beginPath();
                    ctx.ellipse(-16, faceY + 4, 4.2, 2.5, 0, 0, Math.PI * 2);
                    ctx.ellipse(15, faceY + 4, 4.2, 2.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;

                    // Mata bulat hitam besar
                    const drawCarrotEye = (ex, ey) => {
                        if (blink) {
                            ctx.strokeStyle = outline;
                            ctx.lineWidth = 3.2;
                            ctx.beginPath();
                            ctx.moveTo(ex - 4.5, ey);
                            ctx.lineTo(ex + 4.5, ey);
                            ctx.stroke();
                            return;
                        }
                        ctx.fillStyle = outline;
                        ctx.beginPath();
                        ctx.arc(ex, ey, 5.2, 0, Math.PI * 2);
                        ctx.fill();

                        // Dua titik kilau putih
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(ex - 1.5, ey - 1.5, 1.8, 0, Math.PI * 2);
                        ctx.arc(ex + 1.8, ey + 1.6, 0.8, 0, Math.PI * 2);
                        ctx.fill();
                    };

                    drawCarrotEye(-11, faceY);
                    drawCarrotEye(10, faceY);

                    // Mulut senyum kecil menggemaskan
                    ctx.strokeStyle = outline;
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(-0.5, faceY + 3.2, 2.5, 0.1 * Math.PI, 0.9 * Math.PI);
                    ctx.stroke();

                    ctx.restore();



                } else if (id === 'xilofon') {
    // Xilofon Warna-Warni Collage (versi lucu)
    const barCols = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#38BDF8', '#A855F7'];
    const k = (Date.now() / 320) % 10; // 0-6 = bilah yang sedang dipukul, 6-10 = jeda
    const playing = Math.floor(k);
    const frac = k % 1;

    // Rangka kayu (di belakang bilah)
    ctx.fillStyle = '#B45309';
    [-20, 20].forEach((ry) => {
        ctx.beginPath();
        ctx.roundRect(-66, ry - 4, 132, 8, 4);
        ctx.fill();
        ctx.stroke();
    });

    barCols.forEach((col, i) => {
        const bx = -50 + i * 20;
        const h = 68 - i * 5;
        const isPlaying = i === playing;
        const lift = isPlaying ? -7 * Math.sin(frac * Math.PI) : 0;

        // Bilah
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect(bx - 7, -h / 2 + lift, 14, h, 5);
        ctx.fill();
        ctx.stroke();

        // Kilau
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.roundRect(bx - 4.5, -h / 2 + 4 + lift, 3, h - 10, 2);
        ctx.fill();

        // Baut di rangka
        ctx.fillStyle = '#FFFBEB';
        [-20, 20].forEach((ry) => {
            ctx.beginPath();
            ctx.arc(bx, ry + lift, 1.8, 0, Math.PI * 2);
            ctx.fill();
        });

    });

    // Pemukul dan nada musik di bilah yang sedang dimainkan
    if (playing < 6) {
        const bx = -50 + playing * 20;
        const h = 68 - playing * 5;
        const top = -h / 2 - 7 * Math.sin(frac * Math.PI);
        const hit = Math.sin(frac * Math.PI);

        // Pemukul
        ctx.beginPath();
        ctx.moveTo(bx + 20, top - 34 + hit * 10);
        ctx.lineTo(bx, top - 6 + hit * 4);
        ctx.stroke();
        ctx.fillStyle = '#FFFBEB';
        ctx.beginPath();
        ctx.arc(bx, top - 6 + hit * 4, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Nada naik pelan
        ctx.save();
        ctx.globalAlpha = 1 - frac;
        ctx.fillStyle = barCols[playing];
        ctx.font = '700 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('\u266A', bx - 16, top - 12 - frac * 18);
        ctx.restore();
    }

                
} else if (id === 'yoyo') {
    // YOYO: DIGENGGAM -> DILEMPAR -> NAIK TURUN BERULANG

    const period = 4.2;
    const cycle = (t % period) / period;

    // Posisi dan gerakan tangan
    let handY = -38;
    let handTilt = 0;
    let gripAmount = 1;

    // Posisi yoyo
    let yoyoX = -8;
    let yoyoY = 18;
    let spinAngle = 0;

    // Titik tempat tali dipegang jari
    const fingerLoopX = -16;
    const fingerLoopY = handY + 18;

    // Fase 1: tangan menggenggam tali sebelum melempar
    if (cycle < 0.18) {
        const p = cycle / 0.18;
        const ease = p * p * (3 - 2 * p);

        gripAmount = 1;
        handY = -38 + Math.sin(p * Math.PI) * 1.5;
        handTilt = -0.04 + ease * 0.04;

        yoyoX = -8;
        yoyoY = 18 + Math.sin(p * Math.PI) * 1.5;
        spinAngle = 0;
    }

    // Fase 2: tangan mengayun dan melempar yoyo ke bawah
    else if (cycle < 0.42) {
        const p = (cycle - 0.18) / 0.24;
        const ease = p * p * (3 - 2 * p);

        gripAmount = 1 - Math.min(1, p * 1.8);

        handY = -38 + Math.sin(p * Math.PI) * 5;
        handTilt = -0.04 + p * 0.17;

        yoyoX = -8 + Math.sin(p * Math.PI) * 3;
        yoyoY = 18 + ease * 58;

        spinAngle = ease * Math.PI * 8;
    }

    // Fase 3: yoyo mencapai posisi paling bawah
    else if (cycle < 0.48) {
        const p = (cycle - 0.42) / 0.06;

        gripAmount = 0;
        handY = -38;
        handTilt = 0.13;

        yoyoX = -8;
        yoyoY = 76 - Math.sin(p * Math.PI) * 2;

        spinAngle = Math.PI * 8 + p * Math.PI * 2;
    }

    // Fase 4: yoyo dimainkan naik-turun berulang
    else {
        const p = (cycle - 0.48) / 0.52;

        gripAmount = 0;

        // Tangan sedikit bergerak mengikuti tarikan tali
        handY = -38 + Math.sin(p * Math.PI * 6) * 1.5;
        handTilt = 0.10 + Math.sin(p * Math.PI * 6) * 0.035;

        // Gerakan naik-turun dengan beberapa pantulan
        const wave = Math.sin(p * Math.PI * 5);

        // Nilai 0 = paling bawah, 1 = paling atas
        const heightFactor = (1 - Math.cos(p * Math.PI * 5)) / 2;

        // Gerakan yoyo dari bawah ke atas lalu kembali ke bawah
        yoyoY = 76 - heightFactor * 52;

        // Sedikit gerakan horizontal agar tidak kaku
        yoyoX = -8 + Math.sin(p * Math.PI * 5) * 2.2;

        // Putaran yoyo semakin cepat saat bergerak
        spinAngle = Math.PI * 10 + p * Math.PI * 18;
    }

    // Warna
    const outline = '#1F0F24';
    const skinMain = '#C97B52';
    const skinShade = '#A95C36';
    const skinLight = '#DE946C';

    const yoyoRim = '#F4B062';
    const yoyoFace = '#13B3A8';
    const starGold = '#F5B869';
    const starShadow = '#E09746';

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // =========================================
    // 1. TALI YOYO
    // =========================================

    // Posisi tali mengikuti gerakan yoyo
    const anchorX = fingerLoopX - 2;
    const anchorY = fingerLoopY + 12;

    const cordAttachX = yoyoX + 2;
    const cordAttachY = yoyoY - 21;

    // Tali sedikit melengkung ketika yoyo bergerak
    const cordMidX = (anchorX + cordAttachX) / 2 +
        Math.sin(spinAngle * 0.12) * 2;

    const cordMidY = (anchorY + cordAttachY) / 2;

    // Bayangan tali
    ctx.strokeStyle = 'rgba(31,15,36,0.25)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.quadraticCurveTo(
        cordMidX,
        cordMidY,
        cordAttachX,
        cordAttachY
    );
    ctx.stroke();

    // Tali utama
    ctx.strokeStyle = '#F7E6C9';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.quadraticCurveTo(
        cordMidX,
        cordMidY,
        cordAttachX,
        cordAttachY
    );
    ctx.stroke();

    // =========================================
    // 2. YOYO
    // =========================================

    ctx.save();
    ctx.translate(yoyoX, yoyoY);

    // Sedikit rotasi seluruh badan yoyo
    ctx.rotate(spinAngle * 0.12);

    const rOuter = 23;
    const rInner = 16;

    // Bayangan kecil pada yoyo
    ctx.fillStyle = 'rgba(31,15,36,0.15)';
    ctx.beginPath();
    ctx.ellipse(2, 3, 23, 21, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cakram luar
    const rimGrad = ctx.createLinearGradient(-20, -20, 20, 20);
    rimGrad.addColorStop(0, '#FFD18A');
    rimGrad.addColorStop(1, yoyoRim);

    ctx.fillStyle = rimGrad;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3.2;

    ctx.beginPath();
    ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cakram dalam
    const faceGrad = ctx.createLinearGradient(-15, -15, 15, 15);
    faceGrad.addColorStop(0, '#51D6C8');
    faceGrad.addColorStop(1, yoyoFace);

    ctx.fillStyle = faceGrad;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.8;

    ctx.beginPath();
    ctx.arc(0, 0, rInner, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Kilauan pada permukaan yoyo
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.ellipse(-6, -8, 5, 2.5, -0.6, 0, Math.PI * 2);
    ctx.fill();

    // Bintang tengah
    ctx.save();
    ctx.rotate(spinAngle);

    const drawStar = (outerR, innerR) => {
        ctx.beginPath();

        for (let i = 0; i < 10; i++) {
            const radius = i % 2 === 0 ? outerR : innerR;
            const angle = -Math.PI / 2 + i * Math.PI / 5;

            const px = Math.cos(angle) * radius;
            const py = Math.sin(angle) * radius;

            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }

        ctx.closePath();
    };

    // Bayangan bintang
    ctx.fillStyle = starShadow;
    drawStar(9.2, 4.2);
    ctx.save();
    ctx.translate(1.4, 1.5);
    ctx.fill();
    ctx.restore();

    // Bintang utama
    ctx.fillStyle = starGold;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.2;

    drawStar(9.2, 4.2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    ctx.restore();

    // =========================================
    // 3. TANGAN MENGGENGGAM TALI
    // =========================================

    ctx.save();
    ctx.translate(6, handY);
    ctx.rotate(handTilt);

    // Ketika menggenggam, jari-jari lebih melengkung
    const curl = gripAmount;

    // Lengan dan telapak tangan
    ctx.beginPath();
    ctx.moveTo(6, -26);
    ctx.lineTo(34, -18);

    ctx.bezierCurveTo(29, -5, 24, 5, 26, 13);

    // Ibu jari melingkar ke arah tali
    ctx.bezierCurveTo(
        35 - curl * 8, 17,
        30 - curl * 12, 26,
        18 - curl * 5, 20
    );

    // Telunjuk
    ctx.bezierCurveTo(
        15, 30 - curl * 4,
        10, 38 - curl * 5,
        4, 35 - curl * 4
    );

    ctx.bezierCurveTo(0, 32, 3, 23, 4, 15);

    // Jari tengah
    ctx.bezierCurveTo(
        -3, 29 - curl * 4,
        -8, 37 - curl * 5,
        -14, 34 - curl * 4
    );

    ctx.bezierCurveTo(-18, 31, -13, 21, -10, 13);

    // Jari manis
    ctx.bezierCurveTo(
        -20, 26 - curl * 3,
        -25, 33 - curl * 4,
        -30, 29 - curl * 3
    );

    ctx.bezierCurveTo(-33, 25, -25, 16, -19, 10);

    // Kelingking
    ctx.bezierCurveTo(
        -34, 15,
        -41, 20,
        -44, 15
    );

    ctx.bezierCurveTo(-44, 10, -32, 7, -22, 5);

    // Kembali ke pergelangan
    ctx.bezierCurveTo(-14, -6, -3, -16, 6, -26);
    ctx.closePath();

    // Gradasi kulit
    const handGrad = ctx.createLinearGradient(-28, -22, 30, 28);
    handGrad.addColorStop(0, skinLight);
    handGrad.addColorStop(0.55, skinMain);
    handGrad.addColorStop(1, skinShade);

    ctx.fillStyle = handGrad;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;

    ctx.fill();
    ctx.stroke();

    // Garis lipatan telapak
    ctx.strokeStyle = 'rgba(85,39,29,0.55)';
    ctx.lineWidth = 1.6;

    ctx.beginPath();
    ctx.moveTo(-18, 9);
    ctx.quadraticCurveTo(-7, 15, 7, 12);
    ctx.stroke();

    // Garis ruas jari
    ctx.beginPath();
    ctx.moveTo(-29, 21);
    ctx.quadraticCurveTo(-24, 23, -20, 20);

    ctx.moveTo(-15, 26);
    ctx.quadraticCurveTo(-10, 28, -6, 25);

    ctx.moveTo(0, 26);
    ctx.quadraticCurveTo(5, 28, 9, 25);
    ctx.stroke();

    // Lipatan ibu jari saat menggenggam
    ctx.globalAlpha = 0.3 + gripAmount * 0.45;
    ctx.beginPath();
    ctx.moveTo(10, 15);
    ctx.quadraticCurveTo(20, 19, 25, 14);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Tali kecil yang melingkar di jari
    ctx.strokeStyle = '#F7E6C9';
    ctx.lineWidth = 2.2;

    ctx.beginPath();
    ctx.ellipse(
        fingerLoopX - 6,
        18,
        5.5,
        8,
        -0.25,
        0,
        Math.PI * 2
    );
    ctx.stroke();

    ctx.restore();
    ctx.restore();

                } else if (id === 'zebra') {
    // Zebra semi-realistis tapi imut: badan panjang, leher naik, kaki bersendi, surai berdiri.
    // Pose dasar menghadap ke kiri.
    const moveDir = (typeof tr !== 'undefined' && tr && typeof tr.vx === 'number' && Math.abs(tr.vx) > 0.01)
        ? Math.sign(tr.vx)
        : 1;
    const flipX = moveDir > 0 ? -1 : 1;

    const outline = '#14181B';
    const white = '#F7F6F1';
    const farWhite = '#D9D7CE';
    const stripe = '#1E2327';
    const farStripe = '#363C40';
    const muzzleC = '#4B5155';
    const muzzleDark = '#16191B';
    const earPink = '#E9A596';
    const cheek = '#EF9A86';
    const hoofC = '#22272A';

    const walkPhase = t * 5.2;
    const bob = Math.sin(walkPhase * 2) * -1.3;
    const tailWave = Math.sin(walkPhase * 0.9) * 0.22;
    const earWave = Math.sin(t * 3.6) * 0.07;
    const nod = Math.sin(walkPhase) * 0.035;
    const blink = (t * 0.72) % 2.8 > 2.62;

    const bz = (f, a, b, c, d) => {
        const m = 1 - f;
        return m * m * m * a + 3 * m * m * f * b + 3 * m * f * f * c + f * f * f * d;
    };

    ctx.save();
    ctx.translate(0, bob);
    ctx.scale(flipX, 1);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Bayangan (tidak ikut naik turun)
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = 'rgba(20, 25, 28, 0.17)';
    ctx.beginPath();
    ctx.ellipse(-2, 62, 64, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // ===== Ekor (digambar sebelum badan supaya pangkalnya tersembunyi) =====
    ctx.save();
    ctx.translate(45, -17);
    ctx.rotate(tailWave);
    const tailPath = () => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(9, 5, 12, 18, 9, 31);
    };
    ctx.strokeStyle = outline; ctx.lineWidth = 7; tailPath(); ctx.stroke();
    ctx.strokeStyle = white; ctx.lineWidth = 3.6; tailPath(); ctx.stroke();
    ctx.strokeStyle = stripe; ctx.lineWidth = 3.6; ctx.lineCap = 'butt';
    [10, 19].forEach(y => {
        ctx.beginPath();
        ctx.moveTo(8 + y * 0.12, y - 1);
        ctx.lineTo(13 + y * 0.12, y + 1);
        ctx.stroke();
    });
    ctx.lineCap = 'round';
    // Jumbai ekor
    ctx.translate(9, 32);
    ctx.rotate(0.1 + tailWave * 0.6);
    ctx.fillStyle = stripe;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-3, -3);
    ctx.bezierCurveTo(-9, 6, -6, 17, 0, 20);
    ctx.bezierCurveTo(6, 17, 9, 6, 3, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // ===== Kaki bersendi (paha, lutut, kuku) =====
    const drawLeg = (hx, hy, phase, near, hind) => {
        const th1 = Math.sin(phase) * 0.32;          // sudut paha (positif = maju)
        const fwd = Math.cos(phase);                 // >0 sedang diayun ke depan
        const bend = Math.max(0, fwd) * (hind ? 0.8 : 1.0);
        const th2 = th1 - bend;                      // lutut/hock menekuk ke belakang
        const L1 = hind ? 25 : 24;
        const w1 = hind ? 13 : 11;
        const w2 = hind ? 7.5 : 7;

        const kx = hx - Math.sin(th1) * L1;
        const ky = hy + Math.cos(th1) * L1;

        // Saat menapak, panjang betis disesuaikan agar kuku tetap menyentuh tanah
        const k = Math.max(0, Math.min(1, 1 - bend * 5));
        const reach = (56 - ky) / Math.max(0.6, Math.cos(th2));
        const L2 = 27 * (1 - k) + Math.max(20, Math.min(34, reach)) * k;
        const fx = kx - Math.sin(th2) * L2;
        const fy = ky + Math.cos(th2) * L2;

        const bodyCol = near ? white : farWhite;
        const stripeCol = near ? stripe : farStripe;

        const line = (x1, y1, x2, y2, w) => {
            ctx.lineWidth = w;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        };

        // Outline lalu isi
        ctx.lineCap = 'round';
        ctx.strokeStyle = outline;
        line(hx, hy, kx, ky, w1 + 5);
        line(kx, ky, fx, fy, w2 + 5);
        ctx.strokeStyle = bodyCol;
        line(hx, hy, kx, ky, w1);
        line(kx, ky, fx, fy, w2);

        // Belang melintang kaki
        const bands = (x1, y1, x2, y2, w, n, startF) => {
            const dx = x2 - x1, dy = y2 - y1;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len, uy = dy / len;
            const px = -uy, py = ux;
            ctx.strokeStyle = stripeCol;
            ctx.lineCap = 'butt';
            ctx.lineWidth = 3.4;
            for (let i = 0; i < n; i++) {
                const f = startF + (1 - startF) * (i + 0.5) / n;
                const cx = x1 + dx * f, cy = y1 + dy * f;
                ctx.beginPath();
                ctx.moveTo(cx - px * w / 2, cy - py * w / 2);
                ctx.lineTo(cx + px * w / 2, cy + py * w / 2);
                ctx.stroke();
            }
        };
        bands(hx, hy, kx, ky, w1, 3, 0.35);
        bands(kx, ky, fx, fy, w2, 4, 0.1);
        ctx.lineCap = 'round';

        // Sendi lutut
        ctx.fillStyle = bodyCol;
        ctx.beginPath();
        ctx.arc(kx, ky, w2 / 2 + 0.6, 0, Math.PI * 2);
        ctx.fill();

        // Kuku
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(th2 * 0.35);
        ctx.fillStyle = hoofC;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-5, -1);
        ctx.lineTo(5, -1);
        ctx.quadraticCurveTo(8, 3, 6, 6);
        ctx.lineTo(-6, 6);
        ctx.quadraticCurveTo(-8, 3, -5, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    };

    // Gait berurutan: belakang-jauh, depan-jauh, belakang-dekat, depan-dekat
    const pi2 = Math.PI * 2;
    // Dua kaki jauh
    drawLeg(30, 3, walkPhase, false, true);
    drawLeg(-26, 3, walkPhase + pi2 * 0.25, false, false);
    // Dua kaki dekat
    drawLeg(24, 3, walkPhase + pi2 * 0.5, true, true);
    drawLeg(-32, 3, walkPhase + pi2 * 0.75, true, false);

    // ===== Badan =====
    const bodyPath = () => {
        ctx.beginPath();
        ctx.moveTo(-24, -29);
        ctx.bezierCurveTo(-8, -31, 14, -31, 30, -28);
        ctx.bezierCurveTo(44, -26, 51, -12, 47, 0);
        ctx.bezierCurveTo(45, 10, 38, 15, 28, 15);
        ctx.bezierCurveTo(10, 19, -14, 19, -30, 15);
        ctx.bezierCurveTo(-42, 12, -48, 0, -44, -12);
        ctx.bezierCurveTo(-42, -22, -34, -28, -24, -29);
        ctx.closePath();
    };

    ctx.save();
    bodyPath();
    ctx.fillStyle = white;
    ctx.fill();
    ctx.clip();

    // Belang badan: lebar di punggung, meruncing ke arah perut
    ctx.fillStyle = stripe;
    [-36, -25, -14, -3].forEach((x, i) => {
        const lean = 2 + i * 1.5;
        const hw = 3.6 + (i % 2) * 0.5;
        ctx.beginPath();
        ctx.moveTo(x - hw, -34);
        ctx.bezierCurveTo(x - hw - 1, -14, x - 3 + lean, 0, x + lean, 11);
        ctx.bezierCurveTo(x + 3 + lean, 0, x + hw + 1, -14, x + hw, -34);
        ctx.closePath();
        ctx.fill();
    });

    // Belang paha belakang melengkung mengikuti otot
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 6;
    ctx.lineCap = 'butt';
    [12, 23, 34].forEach(r => {
        ctx.beginPath();
        ctx.arc(40, -2, r, Math.PI * 0.7, Math.PI * 1.35);
        ctx.stroke();
    });
    ctx.lineCap = 'round';

    // Bayangan perut dan kilau punggung
    ctx.fillStyle = 'rgba(120, 128, 130, 0.22)';
    ctx.fillRect(-60, 7, 120, 20);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.ellipse(-2, -26, 34, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    bodyPath();
    ctx.stroke();

    // ===== Leher =====
    const neckPath = () => {
        ctx.beginPath();
        ctx.moveTo(-26, -28);
        ctx.bezierCurveTo(-32, -46, -38, -62, -45, -74);
        ctx.lineTo(-61, -58);
        ctx.bezierCurveTo(-59, -46, -54, -34, -51, -22);
        ctx.bezierCurveTo(-49, -10, -46, 0, -40, 8);
        ctx.lineTo(-24, 8);
        ctx.closePath();
    };

    ctx.save();
    neckPath();
    ctx.fillStyle = white;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = stripe;
    ctx.save();
    ctx.translate(-42, -30);
    ctx.rotate(-0.38);
    for (let y = -70, i = 0; y < 50; y += 11, i++) {
        ctx.fillRect(-48, y, 96, 5.6 + (i % 2) * 0.8);
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(120, 128, 130, 0.16)';
    ctx.fillRect(-70, -80, 14, 110);
    ctx.restore();

    // Outline leher (hanya sisi, tanpa garis pangkal)
    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-26, -28);
    ctx.bezierCurveTo(-32, -46, -38, -62, -45, -74);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-61, -58);
    ctx.bezierCurveTo(-59, -46, -54, -34, -51, -22);
    ctx.bezierCurveTo(-49, -10, -46, 0, -40, 8);
    ctx.stroke();

    // ===== Surai berdiri =====
    for (let i = 0; i <= 9; i++) {
        const f = i / 9;
        const px = bz(f, -26, -32, -38, -45);
        const py = bz(f, -28, -46, -62, -74);
        const sway = Math.sin(walkPhase * 2 + i * 0.6) * 1.2;
        const len = 9 + Math.sin(i * 1.7) * 1.5;
        const ex = px + len * 0.7 + sway;
        const ey = py - len * 0.75;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 7.6;
        ctx.beginPath();
        ctx.moveTo(px - 1, py + 1);
        ctx.lineTo(ex, ey);
        ctx.stroke();
    }
    for (let i = 0; i <= 9; i++) {
        const f = i / 9;
        const px = bz(f, -26, -32, -38, -45);
        const py = bz(f, -28, -46, -62, -74);
        const sway = Math.sin(walkPhase * 2 + i * 0.6) * 1.2;
        const len = 9 + Math.sin(i * 1.7) * 1.5;
        const ex = px + len * 0.7 + sway;
        const ey = py - len * 0.75;
        ctx.strokeStyle = stripe;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(px - 1, py + 1);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        if (i % 2 === 0) {
            ctx.strokeStyle = white;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(px + len * 0.2, py - len * 0.2);
            ctx.lineTo(px + len * 0.5 + sway * 0.6, py - len * 0.55);
            ctx.stroke();
        }
    }

    // ===== Kepala =====
    ctx.save();
    ctx.translate(-50, -69);
    ctx.rotate(-0.28 + nod);

    // Telinga (di belakang kepala)
    const drawEar = (x, y, rot, far) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot + earWave);
        ctx.fillStyle = far ? farWhite : white;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-6, 2);
        ctx.bezierCurveTo(-9, -10, -4, -21, 2, -26);
        ctx.bezierCurveTo(8, -20, 10, -9, 7, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = earPink;
        ctx.beginPath();
        ctx.moveTo(-3, 0);
        ctx.bezierCurveTo(-5, -9, -1, -16, 2, -19);
        ctx.bezierCurveTo(5, -14, 6, -7, 4, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = stripe;
        ctx.beginPath();
        ctx.moveTo(-1, -19);
        ctx.quadraticCurveTo(2, -27, 5, -19);
        ctx.quadraticCurveTo(2, -17, -1, -19);
        ctx.fill();
        ctx.restore();
    };
    drawEar(10, -13, 0.42, true);
    drawEar(2, -15, 0.3, false);

    const headPath = () => {
        ctx.beginPath();
        ctx.moveTo(8, -14);
        ctx.bezierCurveTo(0, -20, -10, -19, -18, -14);
        ctx.bezierCurveTo(-28, -10, -36, -9, -39, -2);
        ctx.bezierCurveTo(-42, 4, -38, 10, -31, 11);
        ctx.bezierCurveTo(-24, 12, -18, 15, -10, 17);
        ctx.bezierCurveTo(2, 20, 13, 12, 14, 0);
        ctx.bezierCurveTo(15, -8, 13, -12, 8, -14);
        ctx.closePath();
    };

    ctx.save();
    headPath();
    ctx.fillStyle = white;
    ctx.fill();
    ctx.clip();

    // Belang kepala
    ctx.fillStyle = stripe;
    ctx.beginPath(); // dahi
    ctx.moveTo(1, -24); ctx.lineTo(8, -24); ctx.lineTo(11, -7); ctx.lineTo(4, -5);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); // di atas mata
    ctx.moveTo(-14, -22); ctx.lineTo(-7, -22); ctx.lineTo(-7, -14); ctx.lineTo(-13, -13);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); // batang hidung
    ctx.moveTo(-26, -18); ctx.lineTo(-20, -18); ctx.lineTo(-19, -4); ctx.lineTo(-25, -3);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); // pipi
    ctx.moveTo(4, 8); ctx.lineTo(14, 3); ctx.lineTo(15, 10); ctx.lineTo(7, 17);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); // rahang
    ctx.moveTo(-14, 12); ctx.lineTo(-8, 12); ctx.lineTo(-6, 20); ctx.lineTo(-13, 20);
    ctx.closePath(); ctx.fill();

    // Moncong gelap
    ctx.fillStyle = muzzleC;
    ctx.beginPath();
    ctx.ellipse(-35, 3, 12, 11, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.ellipse(-36, -3, 6, 3, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 4;
    headPath();
    ctx.stroke();

    // Pipi merona
    ctx.fillStyle = cheek;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.ellipse(-4, 6, 5.5, 3.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Lubang hidung dan mulut
    ctx.fillStyle = muzzleDark;
    ctx.beginPath();
    ctx.ellipse(-36, -1, 3.2, 2.4, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = muzzleDark;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-36, 7);
    ctx.quadraticCurveTo(-29, 12, -21, 7);
    ctx.stroke();

    // Mata besar imut
    const ex = -10, ey = -5;
    if (blink) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(ex - 5.5, ey);
        ctx.quadraticCurveTo(ex, ey + 3.5, ex + 5.5, ey);
        ctx.stroke();
    } else {
        ctx.fillStyle = '#101417';
        ctx.beginPath();
        ctx.ellipse(ex, ey, 5.8, 6.4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex - 1.8, ey - 2.6, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex + 2, ey + 2.2, 1, 0, Math.PI * 2);
        ctx.fill();
        // Bulu mata
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex + 4.5, ey - 4);
        ctx.lineTo(ex + 8, ey - 6);
        ctx.stroke();
    }

    // Jambul kecil di antara telinga
    ctx.fillStyle = stripe;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-3, -17);
    ctx.quadraticCurveTo(-6, -25, 1, -22);
    ctx.quadraticCurveTo(3, -26, 6, -17);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore(); // kepala
    ctx.restore(); // flip + bob

} else if (id === 'giraffe') {
    // Jerapah kartun ceria: leher panjang melengkung, tanduk berbonggol, telinga lebar,
    // mata biru besar, mulut terbuka tersenyum, ekor berjumbai. Menghadap ke kiri.
    const moveDir = (typeof tr !== 'undefined' && tr && typeof tr.vx === 'number' && Math.abs(tr.vx) > 0.01)
        ? Math.sign(tr.vx)
        : 1;
    const flipX = moveDir > 0 ? -1 : 1;

    // Skala keseluruhan agar tinggi jerapah sepadan dengan hewan lain; tanah tetap di y=62
    const GS = 0.86;

    const outline = '#6B4118';
    const eyeLine = '#2E1D10';
    const gold = '#F3C557';
    const goldLight = '#FBE3A0';
    const legNear = '#F4CF70';
    const legFar = '#D8B25A';
    const spotCol = '#C98A38';
    const spotEdge = '#A66A26';
    const maneCol = '#9A5A2E';
    const maneEdge = '#6B3A1B';
    const hoofC = '#5B3A28';
    const earPink = '#F2A9A0';
    const cheek = '#F28F85';

    const walkPhase = t * 4.6;
    const bob = Math.sin(walkPhase * 2) * -1.2;
    const tailWave = Math.sin(walkPhase * 0.9) * 0.25;
    const earWave = Math.sin(t * 3.2) * 0.08;
    const neckSway = Math.sin(walkPhase) * 2.2;
    const nod = Math.sin(walkPhase + 0.8) * 0.04;
    const blink = (t * 0.65) % 3.1 > 2.93;

    const bz = (f, a, b, c, d) => {
        const m = 1 - f;
        return m * m * m * a + 3 * m * m * f * b + 3 * m * f * f * c + f * f * f * d;
    };
    const bzd = (f, a, b, c, d) => {
        const m = 1 - f;
        return 3 * m * m * (b - a) + 6 * m * f * (c - b) + 3 * f * f * (d - c);
    };

    // Bercak tak beraturan dengan tepi halus
    const blob = (cx, cy, r, rot, seed) => {
        const n = 7;
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = rot + i * Math.PI * 2 / n;
            const rr = r * (0.78 + 0.22 * Math.sin(i * 2.3 + seed));
            pts.push([cx + Math.cos(a) * rr * 1.1, cy + Math.sin(a) * rr * 0.9]);
        }
        const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const m0 = mid(pts[n - 1], pts[0]);
        ctx.beginPath();
        ctx.moveTo(m0[0], m0[1]);
        for (let i = 0; i < n; i++) {
            const p = pts[i];
            const m = mid(p, pts[(i + 1) % n]);
            ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
        }
        ctx.closePath();
        ctx.fillStyle = spotCol;
        ctx.fill();
        ctx.strokeStyle = spotEdge;
        ctx.lineWidth = 1.3;
        ctx.stroke();
    };

    ctx.save();
    ctx.translate(0, 62 * (1 - GS) + bob);
    ctx.scale(GS * flipX, GS);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Bayangan di tanah (tidak ikut bob)
    ctx.save();
    ctx.translate(0, -bob / GS);
    ctx.fillStyle = 'rgba(20, 25, 28, 0.17)';
    ctx.beginPath();
    ctx.ellipse(-2, 62, 62, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // ===== Ekor berjumbai (di belakang badan) =====
    ctx.save();
    ctx.translate(40, -9);
    ctx.rotate(tailWave * 0.8);
    const tailP = () => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(14, -2, 22, 8, 18, 24);
    };
    ctx.strokeStyle = outline; ctx.lineWidth = 6.4; tailP(); ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = 3.2; tailP(); ctx.stroke();
    ctx.translate(18, 24);
    ctx.rotate(0.15 + tailWave * 0.5);
    ctx.fillStyle = maneCol;
    ctx.strokeStyle = maneEdge;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-3, -2);
    ctx.bezierCurveTo(-11, 8, -9, 21, -1, 29);
    ctx.bezierCurveTo(5, 23, 10, 12, 3, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(60, 28, 10, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-1, 2); ctx.quadraticCurveTo(-4, 14, -1, 25);
    ctx.moveTo(2, 2); ctx.quadraticCurveTo(4, 12, 3, 20);
    ctx.stroke();
    ctx.restore();

    // ===== Kaki bersendi =====
    const drawLeg = (hx, hy, phase, near, hind) => {
        const th1 = Math.sin(phase) * 0.3;
        const fwd = Math.cos(phase);
        const bend = Math.max(0, fwd) * (hind ? 0.8 : 1.0);
        const th2 = th1 - bend;
        const L1 = 26;
        const w1 = hind ? 11 : 10;
        const w2 = 6.5;

        const kx = hx - Math.sin(th1) * L1;
        const ky = hy + Math.cos(th1) * L1;
        const k = Math.max(0, Math.min(1, 1 - bend * 5));
        const reach = (56 - ky) / Math.max(0.6, Math.cos(th2));
        const L2 = 25 * (1 - k) + Math.max(19, Math.min(33, reach)) * k;
        const fx = kx - Math.sin(th2) * L2;
        const fy = ky + Math.cos(th2) * L2;

        const col = near ? legNear : legFar;
        const line = (x1, y1, x2, y2, w) => {
            ctx.lineWidth = w;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        };
        ctx.strokeStyle = outline;
        line(hx, hy, kx, ky, w1 + 4.5);
        line(kx, ky, fx, fy, w2 + 4.5);
        ctx.strokeStyle = col;
        line(hx, hy, kx, ky, w1);
        line(kx, ky, fx, fy, w2);

        // Lutut sedikit gelap
        ctx.fillStyle = near ? '#E0B55A' : '#C49E4C';
        ctx.beginPath();
        ctx.ellipse(kx, ky, w2 / 2 + 1.2, w2 / 2 + 2, th1, 0, Math.PI * 2);
        ctx.fill();

        // Satu bercak di paha
        if (near) {
            blob(hx + (kx - hx) * 0.72, hy + (ky - hy) * 0.72, 3.6, th1, hind ? 2 : 5);
        }

        // Kuku cokelat
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(th2 * 0.35);
        ctx.fillStyle = hoofC;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-4.5, -1);
        ctx.lineTo(4.5, -1);
        ctx.quadraticCurveTo(8, 3, 6.5, 6);
        ctx.lineTo(-6.5, 6);
        ctx.quadraticCurveTo(-8, 3, -4.5, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    };

    const pi2 = Math.PI * 2;
    drawLeg(31, 4, walkPhase, false, true);
    drawLeg(-24, 5, walkPhase + pi2 * 0.25, false, false);
    drawLeg(25, 4, walkPhase + pi2 * 0.5, true, true);
    drawLeg(-30, 5, walkPhase + pi2 * 0.75, true, false);

    // ===== Badan =====
    const bodyPath = () => {
        ctx.beginPath();
        ctx.moveTo(-26, -28);
        ctx.bezierCurveTo(-10, -27, 14, -22, 30, -18);
        ctx.bezierCurveTo(40, -16, 45, -6, 42, 3);
        ctx.bezierCurveTo(40, 11, 34, 15, 26, 15);
        ctx.bezierCurveTo(10, 18, -10, 17, -26, 13);
        ctx.bezierCurveTo(-36, 10, -38, -4, -32, -16);
        ctx.bezierCurveTo(-30, -24, -28, -27, -26, -28);
        ctx.closePath();
    };

    ctx.save();
    bodyPath();
    const bodyGrad = ctx.createLinearGradient(0, -28, 0, 17);
    bodyGrad.addColorStop(0, gold);
    bodyGrad.addColorStop(0.65, '#F6D477');
    bodyGrad.addColorStop(1, goldLight);
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.clip();
    [
        [-18, -14, 8, 0.3, 1], [-4, -18, 7, 1.0, 2], [10, -16, 8, 0.6, 3],
        [24, -10, 8, 0.2, 4], [-10, 0, 8, 0.9, 5], [4, -4, 9, 0.1, 6],
        [18, 2, 8, 0.5, 7], [32, -1, 6, 0.8, 8], [-24, 3, 6, 0.4, 9],
        [12, 10, 5, 0.3, 10], [30, 8, 5, 0.2, 11], [-6, 11, 4, 0.7, 12]
    ].forEach(s => blob(s[0], s[1], s[2], s[3], s[4]));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(2, -22, 28, 3, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 3.4;
    bodyPath();
    ctx.stroke();

    // ===== Leher panjang melengkung =====
    const P = [
        [-27, -10],
        [-30 + neckSway * 0.4, -48],
        [-46 + neckSway, -72],
        [-54 + neckSway * 1.2, -94]
    ];
    const N = 18;
    const neckAt = f => {
        const x = bz(f, P[0][0], P[1][0], P[2][0], P[3][0]);
        const y = bz(f, P[0][1], P[1][1], P[2][1], P[3][1]);
        let tx = bzd(f, P[0][0], P[1][0], P[2][0], P[3][0]);
        let ty = bzd(f, P[0][1], P[1][1], P[2][1], P[3][1]);
        const l = Math.hypot(tx, ty) || 1;
        tx /= l; ty /= l;
        return { x, y, tx, ty, nx: -ty, ny: tx, w: 29 - 15 * Math.pow(f, 0.85) };
    };
    const nk = [];
    for (let i = 0; i <= N; i++) nk.push(neckAt(i / N));

    // Surai di belakang leher (sisi +n), digambar sebelum leher agar menyembul dari balik tepi
    const maneTufts = [];
    for (let i = 1; i <= 15; i++) {
        const f = 0.04 + (i / 15) * 0.92;
        const q = neckAt(f);
        const sway = Math.sin(walkPhase * 2 + i * 0.7) * 1.1;
        const ex = q.x + q.nx * (q.w / 2 - 1);
        const ey = q.y + q.ny * (q.w / 2 - 1);
        const len = 7 + Math.sin(i * 1.9) * 1.2;
        maneTufts.push([
            ex, ey,
            ex + q.nx * len - q.tx * 3 + sway,
            ey + q.ny * len - q.ty * 3
        ]);
    }
    ctx.strokeStyle = maneEdge;
    ctx.lineWidth = 7.4;
    maneTufts.forEach(m => {
        ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(m[2], m[3]); ctx.stroke();
    });
    ctx.strokeStyle = maneCol;
    ctx.lineWidth = 4.4;
    maneTufts.forEach(m => {
        ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(m[2], m[3]); ctx.stroke();
    });

    const neckPath = () => {
        ctx.beginPath();
        nk.forEach((q, i) => {
            const px = q.x + q.nx * q.w / 2, py = q.y + q.ny * q.w / 2;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        for (let i = N; i >= 0; i--) {
            const q = nk[i];
            ctx.lineTo(q.x - q.nx * q.w / 2, q.y - q.ny * q.w / 2);
        }
        ctx.closePath();
    };

    ctx.save();
    neckPath();
    ctx.fillStyle = gold;
    ctx.fill();
    ctx.clip();
    [
        [0.08, -0.2, 7], [0.10, 0.22, 7], [0.22, 0.0, 7], [0.30, -0.3, 6],
        [0.32, 0.28, 6], [0.42, 0.0, 6], [0.50, -0.25, 5], [0.53, 0.26, 5],
        [0.64, 0.0, 5], [0.74, -0.2, 4], [0.76, 0.22, 4], [0.86, 0.0, 3.5], [0.94, -0.15, 3]
    ].forEach((s, i) => {
        const q = neckAt(s[0]);
        blob(q.x + q.nx * s[1] * q.w, q.y + q.ny * s[1] * q.w, s[2], 0.4 + i * 0.5, i + 1);
    });
    // Sisi tenggorokan lebih terang
    ctx.strokeStyle = 'rgba(255, 244, 205, 0.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x - q.nx * (q.w / 2 - 2), py = q.y - q.ny * (q.w / 2 - 2);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();

    // Outline leher (hanya kedua sisi)
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x + q.nx * q.w / 2, py = q.y + q.ny * q.w / 2;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x - q.nx * q.w / 2, py = q.y - q.ny * q.w / 2;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // ===== Kepala =====
    ctx.save();
    ctx.translate(P[3][0] - 2, P[3][1] - 8);
    ctx.rotate(-0.12 + nod);

    // Tanduk berbonggol
    const drawHorn = (x1, y1, x2, y2) => {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 7.6;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = gold;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = maneCol;
        ctx.strokeStyle = maneEdge;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x2, y2 - 1, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    };
    drawHorn(-3, -14, -6, -28);
    drawHorn(7, -14, 10, -27);

    // Telinga lebar
    const drawEar = (x, y, rot) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = gold;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-8, 2);
        ctx.bezierCurveTo(-19, -6, -11, -21, 2, -27);
        ctx.bezierCurveTo(11, -19, 11, -6, 6, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = earPink;
        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.bezierCurveTo(-13, -6, -7, -17, 2, -21);
        ctx.bezierCurveTo(8, -15, 8, -6, 4, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    };
    drawEar(-6, -10, -1.05 - earWave);
    drawEar(9, -9, 1.15 + earWave);

    const headPath = () => {
        ctx.beginPath();
        ctx.moveTo(10, -8);
        ctx.bezierCurveTo(8, -18, -6, -20, -14, -14);
        ctx.bezierCurveTo(-26, -12, -34, -4, -34, 5);
        ctx.bezierCurveTo(-34, 13, -26, 19, -16, 19);
        ctx.bezierCurveTo(-6, 20, 6, 18, 11, 9);
        ctx.bezierCurveTo(14, 3, 13, -3, 10, -8);
        ctx.closePath();
    };

    ctx.save();
    headPath();
    ctx.fillStyle = gold;
    ctx.fill();
    ctx.clip();
    // Moncong krem
    ctx.fillStyle = goldLight;
    ctx.beginPath();
    ctx.ellipse(-24, 8, 13, 11.5, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Bercak kecil di kepala
    blob(6, -11, 3.2, 0.3, 3);
    blob(10, 1, 3, 0.9, 7);
    blob(-3, 13, 3, 0.2, 5);
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 3.4;
    headPath();
    ctx.stroke();

    // Pipi merona
    ctx.fillStyle = cheek;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.ellipse(-2, 9, 5, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Lubang hidung
    ctx.fillStyle = '#5A3524';
    ctx.beginPath();
    ctx.ellipse(-32, -1, 2.8, 2.2, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Mulut terbuka tersenyum
    ctx.fillStyle = '#7A2330';
    ctx.strokeStyle = eyeLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-32, 6);
    ctx.quadraticCurveTo(-24, 9, -13, 4);
    ctx.quadraticCurveTo(-17, 18, -27, 17);
    ctx.quadraticCurveTo(-34, 15, -32, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F07C8B';
    ctx.beginPath();
    ctx.ellipse(-23, 14, 5, 3, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-28, 7.4);
    ctx.quadraticCurveTo(-22, 9, -16, 6.4);
    ctx.stroke();

    // Mata biru besar
    const drawEye = (x, y, r, lash) => {
        if (blink) {
            ctx.strokeStyle = eyeLine;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(x - r, y);
            ctx.quadraticCurveTo(x, y + 3.5, x + r, y);
            ctx.stroke();
            return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = eyeLine;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#3E8FD6';
        ctx.beginPath();
        ctx.ellipse(x - 0.8, y + 0.6, r * 0.72, r * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2468A8';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#111418';
        ctx.beginPath();
        ctx.arc(x - 0.8, y + 0.6, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x - 2.2, y - 2, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 1.4, y + 2, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        if (lash) {
            ctx.strokeStyle = eyeLine;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(x - r * 0.3, y - r * 1.05); ctx.lineTo(x - r * 1.0, y - r * 1.65);
            ctx.moveTo(x + r * 0.2, y - r * 1.1); ctx.lineTo(x + r * 0.35, y - r * 1.85);
            ctx.moveTo(x + r * 0.75, y - r * 0.9); ctx.lineTo(x + r * 1.3, y - r * 1.4);
            ctx.stroke();
        }
    };
    drawEye(3, -7, 5.2, false);   // mata jauh
    drawEye(-10, -5, 6.5, true);  // mata dekat

    ctx.restore(); // kepala
    ctx.restore(); // skala, flip, dan bob
    
    } else if (id === 'jerapah') {
    // Jerapah tampak samping: satu mata, leher menyatu ke badan, pola bercak rapat,
    // keempat kaki melangkah aktif, mulut tersenyum manis, dan visual mata ekspresif.
    // Menghadap ke kiri secara bawaan.

    const velX =
        (typeof tr !== 'undefined' && tr && typeof tr.vx === 'number') ? tr.vx
        : (typeof tr !== 'undefined' && tr && typeof tr.dx === 'number') ? tr.dx
        : 0;

    const cacheKey = (typeof tr !== 'undefined' && tr && (tr.id || tr._uid))
        ? `jerapah_${tr.id || tr._uid}`
        : 'jerapah_default';
    if (!window.__jerapahDirState) window.__jerapahDirState = {};
    const dirState = window.__jerapahDirState;

    if (typeof dirState[cacheKey] !== 'number') {
        if (typeof tr !== 'undefined' && tr && typeof tr.facing === 'number' && Math.abs(tr.facing) > 0.01) {
            dirState[cacheKey] = Math.sign(tr.facing);
        } else if (typeof tr !== 'undefined' && tr && typeof tr.dir === 'number' && Math.abs(tr.dir) > 0.01) {
            dirState[cacheKey] = Math.sign(tr.dir);
        } else {
            dirState[cacheKey] = -1;
        }
    }

    const turnThreshold = 0.12;
    if (velX > turnThreshold) {
        dirState[cacheKey] = 1;   // berjalan ke kanan
    } else if (velX < -turnThreshold) {
        dirState[cacheKey] = -1;  // berjalan ke kiri
    }

    const moveDir = dirState[cacheKey];
    const flipX = moveDir > 0 ? -1 : 1;

    if (typeof tr !== 'undefined' && tr && typeof tr === 'object') {
        tr.facing = moveDir;
    }

    // Ukuran diperbesar; garis tanah lokal tetap di y = 62
    const GS = 0.98;
    const groundY = 62;
    const lift = 13;

    const outline = '#5A2D12';
    const goldBase = '#F3BD48';
    const lineCream = '#F8DC94';
    const maneDark = '#6D3314';
    const hoofDark = '#5C2B10';
    const earInner = '#E89764';
    const muzzleCol = '#F4D8A2';
    const noseCol = '#C98A6A';

    // Kecepatan langkah selalu aktif agar keempat kaki terlihat jalan
    const speedMag = Math.abs(velX);
    const walkRate = speedMag > 0.03 ? Math.min(2.0, Math.max(0.85, speedMag * 1.25)) : 1.0;
    const walkPhase = t * 4.4 * walkRate;

    const stepBounce = Math.abs(Math.sin(walkPhase * 0.5));
    const bob = stepBounce * 2.0 - 1.0;
    const tailSwing = Math.sin(walkPhase * 0.5 + 0.4) * 0.24 + Math.sin(t * 2.1) * 0.04;
    const earFlick = Math.sin(t * 2.8) * 0.08;
    const neckSway = Math.cos(walkPhase * 0.5) * 2.3;
    const headNod = Math.sin(walkPhase - 0.5) * 0.05;
    const blink = (t * 0.6) % 3.4 > 3.22;
    const mouthOpen = 2.4 + Math.sin(walkPhase * 0.5 + 0.6) * 0.7;

    const bz = (f, a, b, c, d) => {
        const m = 1 - f;
        return m * m * m * a + 3 * m * m * f * b + 3 * m * f * f * c + f * f * f * d;
    };
    const bzd = (f, a, b, c, d) => {
        const m = 1 - f;
        return 3 * m * m * (b - a) + 6 * m * f * (c - b) + 3 * f * f * (d - c);
    };
    const hash = n => {
        const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453;
        return s - Math.floor(s);
    };

    const tones = [
        ['#A94F18', '#C26A24'], ['#B85A1E', '#CF7A2C'], ['#9E4718', '#B85A1E'],
        ['#B2561C', '#C86E26'], ['#A5501A', '#BC6322']
    ];
    const patch = (cx, cy, R, seed, rot = 0) => {
        const n = 7;
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = rot + (i + (hash(seed + i) - 0.5) * 0.45) * Math.PI * 2 / n;
            const rr = R * (0.78 + 0.3 * hash(seed * 3 + i * 7));
            pts.push([cx + Math.cos(a) * rr * 1.08, cy + Math.sin(a) * rr * 0.92]);
        }
        const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const m0 = mid(pts[n - 1], pts[0]);
        ctx.beginPath();
        ctx.moveTo(m0[0], m0[1]);
        for (let i = 0; i < n; i++) {
            const p = pts[i];
            const m = mid(p, pts[(i + 1) % n]);
            ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
        }
        ctx.closePath();
        const tone = tones[Math.floor(hash(seed) * tones.length)];
        const g = ctx.createLinearGradient(0, cy - R, 0, cy + R);
        g.addColorStop(0, tone[0]);
        g.addColorStop(1, tone[1]);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = lineCream;
        ctx.lineWidth = 2;
        ctx.stroke();
    };

    ctx.save();
    const baseYOffset = groundY * (1 - GS) + bob;
    ctx.translate(0, baseYOffset);
    ctx.scale(GS * flipX, GS);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Bayangan tanah organik
    ctx.save();
    ctx.translate(0, -bob / GS);
    ctx.fillStyle = 'rgba(130, 122, 108, 0.34)';
    ctx.beginPath();
    ctx.moveTo(-48, groundY - 2);
    ctx.bezierCurveTo(-54, groundY + 5, -24, groundY + 10, 4, groundY + 9);
    ctx.bezierCurveTo(30, groundY + 9, 48, groundY + 5, 42, groundY - 1);
    ctx.bezierCurveTo(26, groundY - 5, -30, groundY - 6, -48, groundY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // ===== Ekor tipis berjumbai =====
    ctx.save();
    ctx.translate(39, -10 - lift);
    ctx.rotate(tailSwing);
    const tailCurve = () => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(13, 3, 20, 18, 17, 38);
    };
    ctx.strokeStyle = outline; ctx.lineWidth = 5; tailCurve(); ctx.stroke();
    ctx.strokeStyle = goldBase; ctx.lineWidth = 2.4; tailCurve(); ctx.stroke();
    ctx.translate(17, 38);
    ctx.rotate(0.12 + tailSwing * 0.7);
    ctx.fillStyle = maneDark;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-2.5, -2);
    ctx.bezierCurveTo(-8, 6, -7, 14, -4, 20);
    ctx.lineTo(-2, 16);
    ctx.lineTo(0, 24);
    ctx.lineTo(2, 16);
    ctx.lineTo(5, 20);
    ctx.bezierCurveTo(8, 12, 8, 4, 2.5, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // ===== Keempat kaki bersendi dengan ayunan maju-mundur & angkatan jelas =====
    const effectiveGroundY = (groundY - baseYOffset) / GS - 4;

    const drawLeg = (hx, hy, phase, near, hind) => {
        const p = ((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const stanceCut = Math.PI * 1.25;
        const isSwing = p > stanceCut;

        const swingSpan = hind ? 0.44 : 0.48;
        let th1, th2, liftAmt;

        if (!isSwing) {
            // Fase menapak: mendorong ke belakang (th1 bergerak dari +0.5*span ke -0.5*span)
            const u = p / stanceCut;
            th1 = (0.5 - u) * swingSpan;
            const midBend = Math.sin(u * Math.PI) * (hind ? 0.16 : 0.22);
            th2 = th1 - midBend;
            liftAmt = 0;
        } else {
            // Fase mengayun: mengangkat kaki & melangkah ke depan
            const v = (p - stanceCut) / (Math.PI * 2 - stanceCut);
            const arc = Math.sin(v * Math.PI);
            th1 = (-0.5 + Math.pow(v, 0.8)) * swingSpan;
            const flex = arc * (hind ? 0.85 : 0.95);
            th2 = th1 - flex;
            liftAmt = arc * (hind ? 10.5 : 12.5);
        }

        const L1 = 32;
        const wTop = hind ? 12 : 10;
        const wMid = 6;

        const kx = hx - Math.sin(th1) * L1;
        const ky = hy + Math.cos(th1) * L1;

        const desiredFootY = effectiveGroundY - liftAmt;
        const dyNeeded = Math.max(15, desiredFootY - ky);
        const cos2 = Math.max(0.5, Math.cos(th2));
        const L2 = Math.max(18, Math.min(41, dyNeeded / cos2));

        const fx = kx - Math.sin(th2) * L2;
        const fy = ky + Math.cos(th2) * L2;

        const upCol = near ? goldBase : '#D79B30';
        const lowCol = near ? '#F7D27E' : '#D9B060';

        const seg = (x1, y1, x2, y2, w) => {
            ctx.lineWidth = w;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        };
        ctx.strokeStyle = outline;
        seg(hx, hy, kx, ky, wTop + 3.6);
        seg(kx, ky, fx, fy, wMid + 3.4);
        ctx.strokeStyle = upCol;
        seg(hx, hy, kx, ky, wTop);
        ctx.strokeStyle = lowCol;
        seg(kx, ky, fx, fy, wMid);

        ctx.strokeStyle = 'rgba(255, 244, 208, 0.5)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(hx - 2, hy + 4);
        ctx.lineTo(kx - 1.6, ky);
        ctx.lineTo(fx - 1.2, fy - 3);
        ctx.stroke();

        if (near) {
            const px = hx + (kx - hx) * 0.45, py = hy + (ky - hy) * 0.45;
            patch(px, py, hind ? 4.4 : 3.8, hind ? 21 : 33, th1);
            patch(hx + (kx - hx) * 0.82, hy + (ky - hy) * 0.82, 2.8, hind ? 22 : 34, th1);
        }

        ctx.fillStyle = near ? '#D9902A' : '#B97C24';
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(kx, ky, 4.4, 5.4, th1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(th2 * 0.35);
        ctx.fillStyle = hoofDark;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-4.2, -1);
        ctx.lineTo(4.2, -1);
        ctx.quadraticCurveTo(7, 3.5, 5.6, 6.2);
        ctx.lineTo(-5.4, 6.2);
        ctx.quadraticCurveTo(-7.4, 3.2, -4.2, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    };

    const pi2 = Math.PI * 2;
    drawLeg(30, 3 - lift, walkPhase, false, true);
    drawLeg(-22, 4 - lift, walkPhase + pi2 * 0.5, false, false);
    drawLeg(24, 3 - lift, walkPhase + pi2 * 0.25, true, true);
    drawLeg(-28, 4 - lift, walkPhase + pi2 * 0.75, true, false);

    // ===== Badan, leher, kepala (diangkat) =====
    ctx.save();
    ctx.translate(0, -lift);

    const P = [
        [-22, -6],
        [-29 + neckSway * 0.35, -50],
        [-42 + neckSway * 0.85, -78],
        [-50 + neckSway * 1.15, -100]
    ];
    const N = 22;
    const neckAt = f => {
        const x = bz(f, P[0][0], P[1][0], P[2][0], P[3][0]);
        const y = bz(f, P[0][1], P[1][1], P[2][1], P[3][1]);
        let tx = bzd(f, P[0][0], P[1][0], P[2][0], P[3][0]);
        let ty = bzd(f, P[0][1], P[1][1], P[2][1], P[3][1]);
        const len = Math.hypot(tx, ty) || 1;
        tx /= len; ty /= len;
        return { x, y, tx, ty, nx: -ty, ny: tx, w: 28 - 15.5 * Math.pow(f, 0.8) };
    };
    const nk = [];
    for (let i = 0; i <= N; i++) nk.push(neckAt(i / N));

    // Surai bergerigi di belakang leher
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
        const q = nk[i];
        const bx = q.x + q.nx * (q.w * 0.42), by = q.y + q.ny * (q.w * 0.42);
        if (i === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
    }
    for (let i = N; i >= 0; i--) {
        const q = nk[i];
        const sway = Math.sin(walkPhase * 0.5 + i * 0.7) * 0.9;
        const out = q.w * 0.5 + (i % 2 === 0 ? 5.6 : 3) - (i / N) * 1.4;
        ctx.lineTo(q.x + q.nx * out + sway, q.y + q.ny * out - (i % 2 === 0 ? 1.6 : 0));
    }
    ctx.closePath();
    ctx.fillStyle = maneDark;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Isi leher & bercak (menyatu ke dalam badan)
    const neckPath = () => {
        ctx.beginPath();
        nk.forEach((q, i) => {
            const px = q.x + q.nx * (q.w * 0.5), py = q.y + q.ny * (q.w * 0.5);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        for (let i = N; i >= 0; i--) {
            const q = nk[i];
            ctx.lineTo(q.x - q.nx * (q.w * 0.5), q.y - q.ny * (q.w * 0.5));
        }
        ctx.closePath();
    };

    ctx.save();
    neckPath();
    ctx.fillStyle = lineCream;
    ctx.fill();
    ctx.clip();
    for (let r = 0; r < 14; r++) {
        const f = 0.03 + r * 0.074;
        const q = neckAt(Math.min(f, 1));
        const R = q.w * 0.25 + 0.6;
        const offs = r % 2 === 0 ? [-0.27, 0.27] : [-0.52, 0, 0.52];
        offs.forEach((o, j) => {
            const sd = 100 + r * 11 + j * 3;
            patch(q.x + q.nx * o * q.w, q.y + q.ny * o * q.w, R, sd, r * 0.4);
        });
    }
    ctx.strokeStyle = 'rgba(255, 244, 208, 0.4)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x - q.nx * (q.w * 0.4), py = q.y - q.ny * (q.w * 0.4);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();

    // Outline leher hanya pada sisi kiri & kanan
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x + q.nx * (q.w * 0.5), py = q.y + q.ny * (q.w * 0.5);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.beginPath();
    nk.forEach((q, i) => {
        const px = q.x - q.nx * (q.w * 0.5), py = q.y - q.ny * (q.w * 0.5);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // Badan miring ke belakang
    const bodyPath = () => {
        ctx.beginPath();
        ctx.moveTo(-26, -25);
        ctx.bezierCurveTo(-12, -31, 6, -24, 28, -18);
        ctx.bezierCurveTo(38, -16, 44, -6, 41, 4);
        ctx.bezierCurveTo(39, 11, 32, 15, 24, 14);
        ctx.bezierCurveTo(10, 12, -6, 16, -20, 14);
        ctx.bezierCurveTo(-32, 12, -38, -2, -34, -14);
        ctx.bezierCurveTo(-32, -20, -29, -23, -26, -25);
        ctx.closePath();
    };

    ctx.save();
    bodyPath();
    ctx.fillStyle = lineCream;
    ctx.fill();
    ctx.clip();
    [-26, -14, -2, 9, 19].forEach((y, row) => {
        for (let x = -36 + (row % 2) * 7; x < 52; x += 14) {
            const sd = row * 17 + x * 0.37;
            patch(x + (hash(sd) - 0.5) * 3, y + (hash(sd + 5) - 0.5) * 3, 7.9, sd);
        }
    });
    const belly = ctx.createLinearGradient(0, -2, 0, 16);
    belly.addColorStop(0, 'rgba(251, 229, 166, 0)');
    belly.addColorStop(1, 'rgba(251, 229, 166, 0.8)');
    ctx.fillStyle = belly;
    ctx.fillRect(-45, -2, 100, 24);
    ctx.fillStyle = 'rgba(255, 244, 208, 0.22)';
    ctx.beginPath();
    ctx.ellipse(4, -24, 30, 3, 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    bodyPath();
    ctx.stroke();

    // ===== Kepala (tampak samping, satu mata, mulut & visual mata diperbaiki) =====
    ctx.save();
    ctx.translate(P[3][0] - 1, P[3][1] - 5);
    ctx.rotate(-0.14 + headNod);
    ctx.scale(1.04, 1.04);

    const drawOssicone = (x1, y1, x2, y2) => {
        ctx.strokeStyle = outline; ctx.lineWidth = 6.4;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = goldBase; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = maneDark; ctx.lineWidth = 1.6;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(x2 + i * 1.8, y2 - 4.2 + Math.abs(i) * 0.6);
            ctx.stroke();
        }
        ctx.fillStyle = maneDark;
        ctx.beginPath();
        ctx.arc(x2, y2, 2.6, 0, Math.PI * 2);
        ctx.fill();
    };
    drawOssicone(-3, -13, -6, -26);
    drawOssicone(6, -13, 9, -26);

    const drawEar = (x, y, rot, far) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = far ? '#DEA235' : goldBase;
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-6, 2);
        ctx.bezierCurveTo(-17, -5, -10, -19, 1, -24);
        ctx.bezierCurveTo(9, -17, 9, -5, 5, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = earInner;
        ctx.beginPath();
        ctx.moveTo(-3, 0);
        ctx.bezierCurveTo(-11, -5, -6, -15, 1, -19);
        ctx.bezierCurveTo(6, -14, 6, -5, 3, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    };
    drawEar(-7, -9, -1.0 - earFlick, true);
    drawEar(10, -9, 1.12 + earFlick, false);

    const headPath = () => {
        ctx.beginPath();
        ctx.moveTo(13, -8);
        ctx.bezierCurveTo(11, -17, -2, -20, -12, -15);
        ctx.bezierCurveTo(-22, -13, -34, -9, -40, -3);
        ctx.bezierCurveTo(-44, 2, -42, 10, -35, 13);
        ctx.bezierCurveTo(-26, 16, -16, 15, -8, 17);
        ctx.bezierCurveTo(2, 19, 12, 10, 14, 0);
        ctx.bezierCurveTo(15, -3, 14, -6, 13, -8);
        ctx.closePath();
    };

    ctx.save();
    headPath();
    ctx.fillStyle = goldBase;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = muzzleCol;
    ctx.beginPath();
    ctx.ellipse(-30, 5, 15, 11, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = noseCol;
    ctx.beginPath();
    ctx.ellipse(-40, 3, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    patch(3, -13, 3.6, 201);
    patch(-5, -14, 2.8, 202);
    patch(9, 0, 3, 203);
    ctx.restore();

    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.8;
    headPath();
    ctx.stroke();

    // Pipi merona halus
    ctx.fillStyle = '#F29A7E';
    ctx.globalAlpha = 0.52;
    ctx.beginPath();
    ctx.ellipse(-3, 7.5, 5.2, 3.1, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Lubang hidung
    ctx.fillStyle = maneDark;
    ctx.beginPath();
    ctx.ellipse(-40, 0, 1.8, 2.6, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Mulut tersenyum rapi (bibir atas melengkung ke senyum, rongga mulut & lidah halus)
    ctx.save();
    ctx.strokeStyle = outline;
    ctx.fillStyle = '#7A222E';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-37.5, 6.8);
    ctx.quadraticCurveTo(-27, 9.8, -16.5, 5.2);
    ctx.bezierCurveTo(-18, 9.2, -23, 11.2 + mouthOpen * 0.45, -29.5, 10.6 + mouthOpen * 0.4);
    ctx.quadraticCurveTo(-36.5, 10.0, -37.5, 6.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lidah merah muda di dalam mulut
    ctx.fillStyle = '#EE7B8A';
    ctx.beginPath();
    ctx.ellipse(-26.5, 9.4 + mouthOpen * 0.25, 5.2, 2.1, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Garis sudut senyum ke atas
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-16.5, 5.2);
    ctx.quadraticCurveTo(-14.2, 4.2, -13.6, 2.4);
    ctx.stroke();
    ctx.restore();

    // Visual mata cokelat besar tampak samping
    const drawEye = (x, y, r, lash) => {
        if (blink) {
            ctx.strokeStyle = outline;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(x - r * 0.95, y + 1);
            ctx.quadraticCurveTo(x, y + 4, x + r * 0.95, y + 1);
            ctx.stroke();
            return;
        }

        // Sclera putih
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.94, r * 1.12, -0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Iris cokelat hangat-ke-gelap dengan gradasi radial
        const irisX = x - r * 0.14;
        const irisY = y + r * 0.08;
        const ig = ctx.createRadialGradient(
            irisX - r * 0.25, irisY - r * 0.25, r * 0.08,
            irisX, irisY, r * 0.85
        );
        ig.addColorStop(0, '#7E4622');
        ig.addColorStop(0.55, '#4A2411');
        ig.addColorStop(1, '#241007');
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(irisX, irisY, r * 0.74, r * 0.88, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pupil pekat
        ctx.fillStyle = '#0B0604';
        ctx.beginPath();
        ctx.ellipse(irisX, irisY, r * 0.36, r * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();

        // Dua titik kilau (highlight) mata
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x - r * 0.36, y - r * 0.34, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + r * 0.24, y + r * 0.34, r * 0.12, 0, Math.PI * 2);
        ctx.fill();

        // Kelopak atas melengkung tegas
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2.7;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.96, r * 1.14, -0.06, Math.PI * 1.08, Math.PI * 1.96);
        ctx.stroke();

        // Bulu mata melengkung keluar
        if (lash) {
            ctx.strokeStyle = outline;
            ctx.lineWidth = 1.85;
            ctx.beginPath();
            ctx.moveTo(x - r * 0.78, y - r * 0.82);
            ctx.quadraticCurveTo(x - r * 1.25, y - r * 1.15, x - r * 1.55, y - r * 1.28);
            ctx.moveTo(x - r * 0.28, y - r * 1.08);
            ctx.quadraticCurveTo(x - r * 0.52, y - r * 1.55, x - r * 0.65, y - r * 1.82);
            ctx.moveTo(x + r * 0.28, y - r * 1.06);
            ctx.quadraticCurveTo(x + r * 0.45, y - r * 1.52, x + r * 0.56, y - r * 1.78);
            ctx.stroke();
        }
    };
    drawEye(-10, -5, 6.4, true);

    ctx.restore(); // kepala
    ctx.restore(); // angkat badan
    ctx.restore(); // skala, flip, dan bob

}

                // Efek visual tambahan untuk gerakan 'sleep' & 'eat'
                if (tr.activeMotion === 'sleep') {
                    this.drawSleepZ(ctx, t);
                } else if (tr.activeMotion === 'eat') {
                    this.drawEatCrumbs(ctx, t);
                }

                ctx.restore();
            }
        };

        class NumberCharacter {
            constructor(symbol, colorIndex) {
                this.symbol = symbol;
                this.palette = DIGIT_COLORS[Math.abs(colorIndex) % DIGIT_COLORS.length];
                this.isTwoDigit = typeof symbol === 'number' && symbol >= 10;
            }

            draw(ctx, pose) {
                const {
                    x = 0,
                    y = 0,
                    scaleX = 1,
                    scaleY = 1,
                    rotation = 0,
                    leftArmAngle = -0.5,
                    rightArmAngle = 0.5,
                    leftLegAngle = 0,
                    rightLegAngle = 0,
                    isSitting = false,
                    eyeLookX = 0,
                    eyeLookY = 0,
                    blinkAmount = 0,
                    expression = 'happy',
                    mouthTalkOpen = 0,
                    tearPhase = 0,
                    sleepZPhase = 0,
                    eyeFloatOffset = 0,
                    hasBalloon = false,
                    balloonColor = '#FF4757'
                } = pose;
                    const charScale = (typeof CharScaleState !== 'undefined' && CharScaleState.scale)
                ? CharScaleState.scale
                : 1.0;

                ctx.save();
                ctx.translate(x, y);
                ctx.scale(charScale, charScale);
                ctx.rotate(rotation);
                ctx.scale(scaleX, scaleY);

                // Bayangan lembut di lantai
                ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
                ctx.beginPath();
                ctx.ellipse(0, 134, 68, 16, 0, 0, Math.PI * 2);
                ctx.fill();

                // 0. Tali & Balon Glossy
                if (hasBalloon) {
                    const handX = (this.isTwoDigit ? 96 : 62) + Math.cos(rightArmAngle) * 54;
                    const handY = -4 + Math.sin(rightArmAngle) * 54;
                    const balX = handX + 16;
                    const balY = handY - 155;

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3.5;
                    ctx.beginPath();
                    ctx.moveTo(handX, handY);
                    ctx.quadraticCurveTo(handX - 12, handY - 75, balX, balY + 42);
                    ctx.stroke();

                    ctx.fillStyle = balloonColor;
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.ellipse(balX, balY, 36, 44, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = 'rgba(255,255,255,0.65)';
                    ctx.beginPath();
                    ctx.ellipse(balX - 11, balY - 14, 9, 16, -0.4, 0, Math.PI * 2);
                    ctx.fill();
                }

                // 1. KAKI TIPIS DENGAN SEPATU KUNING
                this._drawSkinnyLegs(ctx, leftLegAngle, rightLegAngle, isSitting);

                // 2. TANGAN TIPIS DENGAN SARUNG TANGAN PUTIH
                this._drawSkinnyArms(ctx, leftArmAngle, rightArmAngle);

                // 3. BADAN ANGKA/HURUF SUPER GENDUT & GEMES
                this._drawChubbyDigitBody(ctx);

                // 4. DUA MATA BESAR MENGAMBANG DI ATAS KARAKTER + MULUT BERDEKATAN
                this._drawFloatingFaceAboveDigit(ctx, {
                    eyeLookX,
                    eyeLookY,
                    blinkAmount,
                    expression,
                    mouthTalkOpen,
                    tearPhase,
                    sleepZPhase,
                    eyeFloatOffset
                });

                ctx.restore();
            }

            _drawSkinnyLegs(ctx, leftAngle, rightAngle, isSitting) {
                ctx.save();
                ctx.strokeStyle = '#1E293B';
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                const positions = [-26, 26];
                const angles = [leftAngle, rightAngle];

                positions.forEach((lx, i) => {
                    ctx.save();
                    ctx.translate(lx, 84);
                    ctx.rotate(isSitting ? -1.25 + angles[i] * 0.25 : angles[i]);

                    ctx.lineWidth = 7;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(0, 44);
                    ctx.stroke();

                    ctx.fillStyle = '#FFD000';
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.ellipse(6, 47, 17, 10.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = 'rgba(255,255,255,0.75)';
                    ctx.beginPath();
                    ctx.ellipse(3, 43, 6, 3, -0.2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                });

                ctx.restore();
            }

            _drawSkinnyArms(ctx, leftAngle, rightAngle) {
                ctx.save();
                ctx.strokeStyle = '#1E293B';
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                const armOffset = this.isTwoDigit ? 96 : 62;
                const arms = [
                    { x: -armOffset, angle: leftAngle, dir: -1 },
                    { x: armOffset,  angle: rightAngle, dir: 1 }
                ];

                arms.forEach((arm) => {
                    ctx.save();
                    ctx.translate(arm.x, -4);
                    ctx.rotate(arm.angle);

                    ctx.lineWidth = 6.5;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(arm.dir * 25, -7, arm.dir * 50, 0);
                    ctx.stroke();

                    ctx.fillStyle = '#FFFFFF';
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.arc(arm.dir * 55, 0, 11.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();
                });

                ctx.restore();
            }

            _drawChubbyDigitBody(ctx) {
                ctx.save();
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';

                const fontSize = this.isTwoDigit ? 205 : 245;
                ctx.font = `900 ${fontSize}px "Arial Rounded MT Bold", "Fredoka", "Trebuchet MS", sans-serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                const str = String(this.symbol);

                // Drop shadow kartun
                ctx.save();
                ctx.translate(0, 12);
                ctx.lineWidth = this.isTwoDigit ? 38 : 44;
                ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
                ctx.strokeText(str, 0, 4);
                ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
                ctx.fillText(str, 0, 4);
                ctx.restore();

                // Outline gelap terluar
                ctx.lineWidth = this.isTwoDigit ? 40 : 46;
                ctx.strokeStyle = '#1E293B';
                ctx.strokeText(str, 0, 4);

                // Shading tepi bawah
                ctx.lineWidth = this.isTwoDigit ? 30 : 34;
                ctx.strokeStyle = this.palette.dark;
                ctx.strokeText(str, 0, 6);

                // Isi utama warna cerah menggelembung
                const bodyGrad = ctx.createLinearGradient(0, -115, 0, 115);
                bodyGrad.addColorStop(0, this.palette.light);
                bodyGrad.addColorStop(0.45, this.palette.fill);
                bodyGrad.addColorStop(1, this.palette.dark);

                ctx.lineWidth = this.isTwoDigit ? 22 : 26;
                ctx.strokeStyle = bodyGrad;
                ctx.strokeText(str, 0, 3);
                ctx.fillStyle = bodyGrad;
                ctx.fillText(str, 0, 3);

                // Kilauan highlight glossy
                ctx.save();
                ctx.globalAlpha = 0.45;
                ctx.lineWidth = 9;
                ctx.strokeStyle = '#FFFFFF';
                ctx.strokeText(str, -4, -3);
                ctx.restore();

                ctx.restore();
            }

            _drawFloatingFaceAboveDigit(ctx, opts) {
                const {
                    eyeLookX,
                    eyeLookY,
                    blinkAmount,
                    expression,
                    mouthTalkOpen,
                    tearPhase,
                    sleepZPhase,
                    eyeFloatOffset
                } = opts;

                const eyeY = (this.isTwoDigit ? -128 : -144) - eyeFloatOffset;
                const mouthY = eyeY + 25;
                const eyeSpacing = 24;
                const radius = (expression === 'surprised' || expression === 'star_eyes') ? 22 : 18.5;

                ctx.save();

                // 1. Pipi merona bulat imut (dipertegas pada ekspresi super imut)
                const isSuperBlush = (expression === 'shy_blush' || expression === 'kawaii_sparkle' || expression === 'pouty_cute');
                ctx.fillStyle = expression === 'cry' ? '#7DD3FC' : (isSuperBlush ? '#FF6B9D' : this.palette.cheek);
                ctx.globalAlpha = isSuperBlush ? 0.98 : 0.85;
                const cheekRx = isSuperBlush ? 15 : 12;
                const cheekRy = isSuperBlush ? 9.5 : 8;
                ctx.beginPath();
                ctx.ellipse(-eyeSpacing - 16, eyeY + 16, cheekRx, cheekRy, 0, 0, Math.PI * 2);
                ctx.ellipse(eyeSpacing + 16, eyeY + 16, cheekRx, cheekRy, 0, 0, Math.PI * 2);
                ctx.fill();
                if (isSuperBlush) {
                    ctx.strokeStyle = 'rgba(225, 29, 72, 0.35)';
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.moveTo(-eyeSpacing - 21, eyeY + 13);
                    ctx.lineTo(-eyeSpacing - 17, eyeY + 19);
                    ctx.moveTo(-eyeSpacing - 14, eyeY + 13);
                    ctx.lineTo(-eyeSpacing - 10, eyeY + 19);
                    ctx.moveTo(eyeSpacing + 11, eyeY + 13);
                    ctx.lineTo(eyeSpacing + 15, eyeY + 19);
                    ctx.moveTo(eyeSpacing + 18, eyeY + 13);
                    ctx.lineTo(eyeSpacing + 22, eyeY + 19);
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;

                // Helper menggambar bintang 4/5 sudut untuk kawaii_sparkle & star_eyes
                const drawSparkleStar = (cx, cy, outerR, innerR, fillCol, strokeCol) => {
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.fillStyle = fillCol;
                    ctx.strokeStyle = strokeCol;
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    for (let i = 0; i < 8; i++) {
                        const r = i % 2 === 0 ? outerR : innerR;
                        const ang = (i * Math.PI) / 4;
                        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
                        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();
                };

                // 2. Dua mata besar mengambang di atas karakter
                [-eyeSpacing, eyeSpacing].forEach((ex, sideIdx) => {
                    const sideSign = sideIdx === 0 ? -1 : 1;
                    ctx.save();
                    ctx.translate(ex, eyeY);

                    // Alis ekspresif sesuai perasaan
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4.2;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    if (expression === 'angry' || expression === 'pouty_cute') {
                        ctx.moveTo(-10 * sideSign, -radius - 10);
                        ctx.lineTo(10 * sideSign, -radius - 3);
                    } else if (expression === 'cry' || expression === 'shy_blush') {
                        ctx.moveTo(-10 * sideSign, -radius - 2);
                        ctx.lineTo(10 * sideSign, -radius - 9);
                    } else if (expression === 'surprised' || expression === 'star_eyes') {
                        ctx.arc(0, -radius - 12, 10, Math.PI * 1.15, Math.PI * 1.85);
                    } else {
                        ctx.arc(0, -radius - 7, 10, Math.PI * 1.15, Math.PI * 1.85);
                    }
                    ctx.stroke();

                    // Gambar Bola Mata berdasarkan Ekspresi
                    if (expression === 'laugh') {
                        ctx.lineWidth = 6;
                        ctx.beginPath();
                        ctx.arc(0, 5, 14, Math.PI * 1.15, Math.PI * 1.85);
                        ctx.stroke();
                    } else if (expression === 'kawaii_sparkle') {
                        // Mata kawaii berbinar dengan kilau bintang & highlight ganda
                        ctx.fillStyle = '#0F172A';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.arc(0, 0, 17.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#38BDF8';
                        ctx.beginPath();
                        ctx.arc(0, 4, 11, 0, Math.PI * 2);
                        ctx.fill();

                        drawSparkleStar(-5, -5, 8.5, 3, '#FFFFFF', '#FFFFFF');
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(6, 5, 4, 0, Math.PI * 2);
                        ctx.fill();
                        drawSparkleStar(sideSign * 16, -14, 7, 2.5, '#FACC15', '#1E293B');
                    } else if (expression === 'wink_tongue') {
                        // Mata kanan berkedip imut, mata kiri berbinar lucu
                        if (sideIdx === 1) {
                            ctx.lineWidth = 5.5;
                            ctx.beginPath();
                            ctx.arc(0, 2, 13, Math.PI * 1.15, Math.PI * 1.85);
                            ctx.stroke();
                        } else {
                            ctx.fillStyle = '#FFFFFF';
                            ctx.strokeStyle = '#1E293B';
                            ctx.lineWidth = 5;
                            ctx.beginPath();
                            ctx.arc(0, 0, radius, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.stroke();

                            ctx.fillStyle = '#0F172A';
                            ctx.beginPath();
                            ctx.arc(2, 0, 9.5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.arc(-1, -3.5, 4.2, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    } else if (expression === 'star_eyes') {
                        // Mata kagum berbintang emas berkilau
                        ctx.fillStyle = '#FFFBEB';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 4.5;
                        ctx.beginPath();
                        ctx.arc(0, 0, radius + 1.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        drawSparkleStar(0, 0, 16, 6.5, '#FACC15', '#1E293B');
                    } else if (expression === 'shy_blush') {
                        // Mata malu-malu kucing menunduk manis
                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 4.5;
                        ctx.beginPath();
                        ctx.arc(0, 2, 16.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#0F172A';
                        ctx.beginPath();
                        ctx.arc(sideSign * 2, 6, 8.5, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(sideSign * 0.5, 3, 3.5, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (expression === 'silly_grin') {
                        // Mata cengiran menggemaskan (satu besar, satu agak sipit jenaka)
                        const rThis = sideIdx === 0 ? 20 : 15;
                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.arc(0, sideIdx === 0 ? -1 : 2, rThis, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#0F172A';
                        ctx.beginPath();
                        ctx.arc(sideSign * 3, sideIdx === 0 ? -1 : 2, rThis * 0.48, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(sideSign * 1, sideIdx === 0 ? -4 : 0, 3.5, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (expression === 'pouty_cute') {
                        // Mata pipi mochi mengembang (besar bulat manis)
                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.arc(0, 0, radius, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#0F172A';
                        ctx.beginPath();
                        ctx.arc(0, 1, 9.5, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(-3, -2.5, 4, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (expression === 'sleepy') {
                        ctx.lineWidth = 5.5;
                        ctx.beginPath();
                        ctx.arc(0, -2, 14, Math.PI * 0.15, Math.PI * 0.85);
                        ctx.stroke();
                    } else if (expression === 'love') {
                        ctx.fillStyle = '#F43F5E';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.moveTo(0, 12);
                        ctx.bezierCurveTo(-18, -2, -16, -18, 0, -8);
                        ctx.bezierCurveTo(16, -18, 18, -2, 0, 12);
                        ctx.fill();
                        ctx.stroke();
                    } else if (expression === 'cry') {
                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.arc(0, 0, 17, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        ctx.fillStyle = '#0F172A';
                        ctx.beginPath();
                        ctx.arc(0, 3, 8.5, 0, Math.PI * 2);
                        ctx.fill();

                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(-3, -1, 4, 0, Math.PI * 2);
                        ctx.fill();

                        const tearDropY = 16 + ((tearPhase + sideIdx * 0.4) % 1) * 28;
                        ctx.fillStyle = '#38BDF8';
                        ctx.beginPath();
                        ctx.arc(sideSign * 12, tearDropY, 5.5, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        const scaleY = Math.max(0.08, 1 - blinkAmount);
                        ctx.scale(1, scaleY);

                        ctx.fillStyle = '#FFFFFF';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.arc(0, 0, radius, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        if (blinkAmount < 0.7) {
                            const pupilR = expression === 'surprised' ? 7.5 : 9.5;
                            const px = MathUtil.clamp(eyeLookX * 6, -6, 6);
                            const py = MathUtil.clamp(eyeLookY * 6, -6, 6);

                            ctx.fillStyle = '#0F172A';
                            ctx.beginPath();
                            ctx.arc(px, py, pupilR, 0, Math.PI * 2);
                            ctx.fill();

                            ctx.fillStyle = '#FFFFFF';
                            ctx.beginPath();
                            ctx.arc(px - 3, py - 3, 3.8, 0, Math.PI * 2);
                            ctx.arc(px + 2.8, py + 2.5, 1.8, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }

                    ctx.restore();
                });

                // 3. Mulut ekspresif tepat berdekatan di bawah mata
                ctx.save();
                ctx.translate(0, mouthY);
                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 4.5;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                if (mouthTalkOpen > 0.1) {
                    ctx.fillStyle = '#E11D48';
                    ctx.beginPath();
                    ctx.ellipse(0, 1, 11, 4 + mouthTalkOpen * 8, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                } else if (expression === 'wink_tongue') {
                    // Senyum miring lucu + lidah merah muda menjulur menggemaskan
                    ctx.fillStyle = '#FB7185';
                    ctx.beginPath();
                    ctx.arc(5, 6, 8.5, 0, Math.PI, false);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.moveTo(-12, 1);
                    ctx.quadraticCurveTo(0, 6, 13, -1);
                    ctx.stroke();
                } else if (expression === 'pouty_cute') {
                    // Mulut cemberut mochi gemas ("o" kecil menggembung)
                    ctx.fillStyle = '#FB7185';
                    ctx.beginPath();
                    ctx.ellipse(0, 3, 7.5, 6.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                } else if (expression === 'shy_blush') {
                    // Senyum kecil pemalu
                    ctx.beginPath();
                    ctx.arc(0, -1, 8, Math.PI * 0.15, Math.PI * 0.85);
                    ctx.stroke();
                } else if (expression === 'silly_grin') {
                    // Cengiran lebar zig-zag / gigi lucu menggemaskan
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.roundRect(-14, -2, 28, 12, 6);
                    ctx.fill();
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(-5, -2);
                    ctx.lineTo(-5, 10);
                    ctx.moveTo(5, -2);
                    ctx.lineTo(5, 10);
                    ctx.stroke();
                } else if (expression === 'kawaii_sparkle' || expression === 'star_eyes' || expression === 'laugh' || expression === 'love') {
                    ctx.fillStyle = '#E11D48';
                    ctx.beginPath();
                    ctx.arc(0, -2, 13.5, 0, Math.PI, false);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FDA4AF';
                    ctx.beginPath();
                    ctx.arc(0, 6.5, 8, Math.PI, 0, false);
                    ctx.fill();
                } else if (expression === 'surprised') {
                    ctx.fillStyle = '#E11D48';
                    ctx.beginPath();
                    ctx.ellipse(0, 2, 8, 10, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                } else if (expression === 'cry' || expression === 'angry') {
                    ctx.beginPath();
                    ctx.arc(0, 9, 12, Math.PI * 1.15, Math.PI * 1.85);
                    ctx.stroke();
                } else if (expression === 'sleepy') {
                    ctx.fillStyle = '#FB7185';
                    ctx.beginPath();
                    ctx.arc(0, 2, 5.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, -3, 12, Math.PI * 0.15, Math.PI * 0.85);
                    ctx.stroke();
                }
                ctx.restore();

                // 4. Gelembung tidur "Zzz"
                if (expression === 'sleepy') {
                    for (let z = 0; z < 3; z++) {
                        const zp = (sleepZPhase + z * 0.33) % 1;
                        const zx = 45 + zp * 45;
                        const zy = eyeY - 25 - zp * 55;
                        const zs = 8 + zp * 8;
                        ctx.save();
                        ctx.globalAlpha = 1 - zp;
                        ctx.strokeStyle = '#38BDF8';
                        ctx.lineWidth = 3.5;
                        ctx.beginPath();
                        ctx.moveTo(zx - zs * 0.5, zy - zs * 0.5);
                        ctx.lineTo(zx + zs * 0.5, zy - zs * 0.5);
                        ctx.lineTo(zx - zs * 0.5, zy + zs * 0.5);
                        ctx.lineTo(zx + zs * 0.5, zy + zs * 0.5);
                        ctx.stroke();
                        ctx.restore();
                    }
                }

                ctx.restore();
            }
        }

        const characterPool = {};
        for (let d = 0; d <= 20; d++) {
            characterPool[d] = new NumberCharacter(d, d);
        }
        ALPHABET_CHARS.forEach((ch, idx) => {
            characterPool[ch] = new NumberCharacter(ch, idx + 3);
        });

        function getCharacterRenderer(symbol) {
            if (!characterPool[symbol]) {
                characterPool[symbol] = new NumberCharacter(symbol, String(symbol).charCodeAt(0) || 0);
            }
            return characterPool[symbol];
        }
