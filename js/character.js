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


        // Karakter Pendamping: Harimau Lincah bergaya Paper-Cut Collage (tampak samping) - VERSI DIPERBAIKI
//
// Cara pakai (API tetap sama):
//   CollageTiger.draw(ctx, x, y, t, hopPhase, scale = 1, facing = 1)
//   x, y     = titik tengah badan saat berdiri; telapak kaki menyentuh tanah di y + 82 * scale
//   t        = waktu (detik): ekor, kedipan mata, anggukan kepala
//   hopPhase = fase lompat; nilai bulat (0, 1, 2, ...) = di tanah, x.5 = puncak lompatan
//   facing   = 1 menghadap kanan, -1 menghadap kiri (cermin sempurna)
const CollageTiger = {
    OUTLINE: '#1E293B',
    ORANGE: '#F38A2E',
    ORANGE_DARK: '#D9532F',
    BELLY: '#FCD34D',
    CREAM: '#FFFBEB',
    PINK: '#E84A8A',
    HIP_Y: 30,   // tinggi pangkal kaki dari pusat badan
    LEG: 43,     // panjang kaki
    FOOT: 82,    // jarak pusat badan ke telapak kaki (HIP_Y + LEG + setengah tinggi telapak)

    // Persegi rounded (aman untuk browser lama yang belum punya ctx.roundRect)
    _rr(ctx, x, y, w, h, r) {
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(x, y, w, h, r);
        } else {
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }
    },

    // Satu kaki: berputar di pangkal (hx, hy); telapak krem + jari; loreng bila striped
    _leg(ctx, hx, hy, rot, len, fill, striped) {
        const T = CollageTiger;
        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(rot);
        ctx.lineWidth = 4;
        ctx.fillStyle = fill;
        T._rr(ctx, -15, -8, 30, len + 8, 14);
        ctx.fill(); ctx.stroke();
        if (striped) {
            ctx.fillStyle = T.OUTLINE;
            [8, 24].forEach(a => {
                ctx.beginPath();
                ctx.moveTo(-14, a); ctx.lineTo(-3, a + 3); ctx.lineTo(-14, a + 10);
                ctx.closePath(); ctx.fill();
            });
        }
        ctx.lineWidth = 4;
        ctx.fillStyle = T.CREAM;
        ctx.beginPath(); ctx.ellipse(5, len, 17, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(2, len - 3); ctx.lineTo(2, len + 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, len - 3); ctx.lineTo(10, len + 5); ctx.stroke();
        ctx.restore();
    },

    // Mata besar berbinar (menutup saat berkedip)
    _eye(ctx, ex, ey, rx, ry, blink) {
        const T = CollageTiger;
        ctx.lineWidth = 3;
        if (blink) {
            ctx.beginPath(); ctx.arc(ex, ey + ry * 0.3, rx, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke();
            return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = T.OUTLINE;
        ctx.beginPath(); ctx.ellipse(ex + rx * 0.25, ey + ry * 0.1, rx * 0.62, ry * 0.72, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex + rx * 0.5, ey - ry * 0.3, rx * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ex - rx * 0.05, ey + ry * 0.4, rx * 0.14, 0, Math.PI * 2); ctx.fill();
    },

    draw(ctx, x, y, t, hopPhase, scale = 1, facing = 1) {
        const T = CollageTiger;

        // ---------- 1. FISIKA ANIMASI ----------
        const p = hopPhase - Math.floor(hopPhase);          // 0..1 dalam satu lompatan
        const arc = Math.abs(Math.sin(hopPhase * Math.PI)); // 0 di tanah, 1 di puncak
        const lift = arc * 105 * scale;
        const footY = y + T.FOOT * scale;                   // garis tanah (tetap)
        const tilt = -Math.cos(p * Math.PI) * 0.16 * Math.min(1, arc / 0.25); // miring hanya saat di udara (kaki tidak menembus tanah)
        const squash = Math.max(0, 0.16 - arc) / 0.16;      // gepeng sebentar di tanah
        const stretchY = 1 + arc * 0.1 - squash * 0.07;
        const stretchX = 1 - arc * 0.06 + squash * 0.05;
        const wag = Math.sin(t * 7) * 0.16;
        const blink = Math.sin(t * 0.9) > 0.97;

        // ---------- 2. BAYANGAN (di ruang dunia: rata, tidak ikut miring/melar) ----------
        ctx.save();
        ctx.fillStyle = 'rgba(30, 41, 59, ' + (0.18 * (1 - arc * 0.5)) + ')';
        ctx.beginPath();
        ctx.ellipse(x, footY + 4 * scale, 92 * scale * (1 - arc * 0.3), 14 * scale * (1 - arc * 0.3), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // ---------- Transformasi: skala dari telapak kaki, rotasi di sekitar badan ----------
        ctx.save();
        ctx.translate(x, footY - lift);
        ctx.scale(facing * scale * stretchX, scale * stretchY);
        ctx.translate(0, -T.FOOT);       // titik asal = pusat badan (x, y)
        ctx.rotate(tilt);                // TANPA dikali facing: skala negatif sudah mencerminkan

        ctx.strokeStyle = T.OUTLINE;
        ctx.lineWidth = 4;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        // ---------- 3. EKOR (tebal, bergaris, ujung hitam menyatu) ----------
        ctx.save();
        ctx.translate(-78, -2);
        ctx.rotate(wag);
        const tailPath = () => {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-46, -14, -62, -70, -26, -88);
        };
        tailPath(); ctx.strokeStyle = T.OUTLINE; ctx.lineWidth = 22; ctx.stroke();
        tailPath(); ctx.strokeStyle = T.ORANGE;  ctx.lineWidth = 14; ctx.stroke();
        ctx.lineCap = 'butt';
        ctx.setLineDash([6, 13]);
        tailPath(); ctx.strokeStyle = T.OUTLINE; ctx.lineWidth = 14; ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineCap = 'round';
        ctx.fillStyle = T.OUTLINE;
        ctx.beginPath(); ctx.arc(-26, -88, 9, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = T.OUTLINE;

        // ---------- 4. KAKI SISI JAUH (lebih gelap) ----------
        // Di udara: kaki belakang menjejak ke belakang, kaki depan menjangkau ke depan
        const legLen = T.LEG * (1 - 0.08 * arc);
        T._leg(ctx, -48, T.HIP_Y, 0.95 * arc, legLen, T.ORANGE_DARK, true);
        T._leg(ctx, 44, T.HIP_Y, -0.85 * arc, legLen, T.ORANGE_DARK, true);

        // ---------- 5. BADAN ----------
        ctx.fillStyle = T.ORANGE;
        ctx.beginPath(); ctx.ellipse(-6, 4, 82, 48, -0.06, 0, Math.PI * 2); ctx.fill();

        ctx.save();
        ctx.beginPath(); ctx.ellipse(-6, 4, 80, 46, -0.06, 0, Math.PI * 2); ctx.clip();
        // patch perut kuning
        ctx.fillStyle = T.BELLY;
        ctx.beginPath(); ctx.ellipse(4, 36, 64, 24, -0.06, 0, Math.PI * 2); ctx.fill();
        // potongan bahu merah-oranye (gaya collage)
        ctx.fillStyle = T.ORANGE_DARK;
        ctx.beginPath(); ctx.arc(40, -22, 32, 0, Math.PI * 2); ctx.fill();
        // sorot cahaya di punggung
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.beginPath(); ctx.ellipse(-20, -36, 44, 6, -0.06, 0, Math.PI * 2); ctx.fill();
        // loreng segitiga hitam
        ctx.fillStyle = T.OUTLINE;
        [-62, -40, -18, 4].forEach((sx, i) => {
            const h = i % 2 === 0 ? 34 : 28;
            ctx.beginPath();
            ctx.moveTo(sx - 8, -50); ctx.lineTo(sx + 8, -50); ctx.lineTo(sx, -50 + h);
            ctx.closePath(); ctx.fill();
        });
        // loreng pinggul & perut
        [[-84, -6], [-84, 14]].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6); ctx.lineTo(sx + 20, sy);
            ctx.closePath(); ctx.fill();
        });
        ctx.restore();
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(-6, 4, 82, 48, -0.06, 0, Math.PI * 2); ctx.stroke();

        // ---------- 6. KAKI SISI DEKAT (orange terang) ----------
        T._leg(ctx, -34, T.HIP_Y + 2, 0.75 * arc, legLen, T.ORANGE, true);
        T._leg(ctx, 56, T.HIP_Y, -0.7 * arc, legLen, T.ORANGE, true);

        // ---------- 7. KEPALA (bergoyang mengangguk, mendongak saat di udara) ----------
        ctx.save();
        ctx.translate(40, -6);
        ctx.rotate(Math.sin(t * 4) * 0.04 - arc * 0.08);
        ctx.translate(-40, 6);

        // telinga (digambar dulu = di belakang kepala): jauh lebih kecil & gelap
        [[88, -66, 12, T.ORANGE_DARK], [46, -66, 15, T.ORANGE]].forEach(([ex, ey, r, col]) => {
            ctx.lineWidth = 4;
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = T.PINK;
            ctx.beginPath(); ctx.arc(ex, ey + 1, r * 0.5, 0, Math.PI * 2); ctx.fill();
        });

        // bentuk kepala (orange, sewarna badan)
        ctx.lineWidth = 4;
        ctx.fillStyle = T.ORANGE;
        ctx.beginPath(); ctx.arc(66, -28, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // loreng dahi + loreng pipi belakang
        ctx.fillStyle = T.OUTLINE;
        ctx.beginPath(); ctx.moveTo(60, -71); ctx.lineTo(72, -71); ctx.lineTo(66, -53); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(44, -63); ctx.lineTo(54, -68); ctx.lineTo(52, -53); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(28, -34); ctx.lineTo(28, -22); ctx.lineTo(46, -28); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(31, -18); ctx.lineTo(34, -8); ctx.lineTo(48, -15); ctx.closePath(); ctx.fill();

        // pipi merona
        ctx.fillStyle = 'rgba(251,113,133,0.75)';
        ctx.beginPath(); ctx.ellipse(56, -9, 9, 6, 0, 0, Math.PI * 2); ctx.fill();

        // moncong krem (sedikit menonjol keluar dari kepala)
        ctx.lineWidth = 4;
        ctx.fillStyle = T.CREAM;
        ctx.beginPath(); ctx.ellipse(96, -16, 20, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // mulut terbuka senang saat di udara
        if (arc > 0.35) {
            const open = Math.min(1, (arc - 0.35) / 0.4);
            ctx.fillStyle = '#BE123C';
            ctx.beginPath(); ctx.ellipse(106, -9, 7, 2 + open * 5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FB7185';
            ctx.beginPath(); ctx.ellipse(106, -6 + open * 2, 3.5, 1.5 + open * 1.5, 0, 0, Math.PI * 2); ctx.fill();
        }

        // mata: jauh (kecil, dekat tepi) dan dekat (besar)
        T._eye(ctx, 98, -40, 6, 8.5, blink);
        T._eye(ctx, 70, -38, 9, 10.5, blink);

        // hidung segitiga pink + garis ke mulut + senyum (dua busur terpisah)
        ctx.lineWidth = 3;
        ctx.fillStyle = T.PINK;
        ctx.beginPath(); ctx.moveTo(99, -26); ctx.lineTo(111, -26); ctx.lineTo(105, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(105, -18); ctx.lineTo(105, -14); ctx.stroke();
        ctx.beginPath(); ctx.arc(99, -14, 6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(111, -14, 6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();

        // kumis
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(108, -16); ctx.lineTo(136, -22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(108, -11); ctx.lineTo(136, -8); ctx.stroke();

        ctx.restore(); // kepala
        ctx.restore(); // seluruh karakter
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
                    // Apel Paper-Cut Collage Merah Cerah + Daun Hijau
                    ctx.fillStyle = '#EF4444';
                    ctx.beginPath();
                    ctx.moveTo(0, -34);
                    ctx.bezierCurveTo(-48, -56, -64, 18, -22, 46);
                    ctx.quadraticCurveTo(0, 54, 22, 46);
                    ctx.bezierCurveTo(64, 18, 48, -56, 0, -34);
                    ctx.fill();
                    ctx.stroke();

                    // Potongan collage pipi apel oranye-kuning
                    ctx.fillStyle = '#F97316';
                    ctx.beginPath();
                    ctx.arc(-18, 4, 18, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#FEF08A';
                    ctx.beginPath();
                    ctx.ellipse(-22, -12, 8, 15, -0.4, 0, Math.PI * 2);
                    ctx.fill();

                    // Tangkai & daun
                    ctx.strokeStyle = '#78350F';
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.moveTo(0, -34);
                    ctx.quadraticCurveTo(4, -56, 14, -62);
                    ctx.stroke();

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.fillStyle = '#22C55E';
                    ctx.beginPath();
                    ctx.ellipse(24, -48, 20, 10, -0.4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                } else if (id === 'bola') {
    // Bola Sepak Klasik: Putih, Pentagon Hitam & Garis Jahitan
    const ballRadius = 48;

    // Bola dasar putih
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(0, 0, ballRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Bayangan lembut di bagian bawah bola
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, ballRadius, 0, Math.PI * 2);
    ctx.clip();

    const shade = ctx.createRadialGradient(-14, -18, 6, 0, 0, ballRadius + 10);
    shade.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    shade.addColorStop(0.65, 'rgba(255, 255, 255, 0)');
    shade.addColorStop(1, 'rgba(15, 23, 42, 0.22)');

    ctx.fillStyle = shade;
    ctx.fillRect(-ballRadius, -ballRadius, ballRadius * 2, ballRadius * 2);

    // Pentagon hitam di tengah
    const drawPentagon = (cx, cy, radius, rotation = 0) => {
        ctx.beginPath();

        for (let p = 0; p < 5; p++) {
            const angle = rotation + (p * 2 * Math.PI) / 5 - Math.PI / 2;
            const px = cx + Math.cos(angle) * radius;
            const py = cy + Math.sin(angle) * radius;

            if (p === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }

        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    };

    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;

    drawPentagon(0, 0, 17);

    // Pentagon hitam di sekitar tengah
    drawPentagon(-34, -22, 12, Math.PI / 5);
    drawPentagon(34, -22, 12, Math.PI / 5);
    drawPentagon(-20, 34, 12, Math.PI / 5);
    drawPentagon(20, 34, 12, Math.PI / 5);
    drawPentagon(0, -42, 10, Math.PI / 5);

    // Garis penghubung antar pentagon
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3.5;
    ctx.beginPath();

    ctx.moveTo(0, -17);
    ctx.lineTo(0, -32);

    ctx.moveTo(-15, -9);
    ctx.lineTo(-27, -17);

    ctx.moveTo(15, -9);
    ctx.lineTo(27, -17);

    ctx.moveTo(-10, 15);
    ctx.lineTo(-18, 27);

    ctx.moveTo(10, 15);
    ctx.lineTo(18, 27);

    ctx.stroke();

    ctx.restore();

    // Garis luar bola digambar ulang agar tetap tegas
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, ballRadius, 0, Math.PI * 2);
    ctx.stroke();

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
    // Domba Awan Empuk Paper-Cut Collage (versi lucu)
    const shape = (fill, fn) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        fn();
        ctx.fill();
        ctx.stroke();
    };
    const blink = (Date.now() % 3200) > 3050;
    const ear = Math.sin(Date.now() / 450) * 0.12;

    // Kaki
    [[-28, 36], [-12, 38], [18, 38], [34, 36]].forEach(([lx, ly]) => {
        ctx.fillStyle = '#334155';
        ctx.fillRect(lx - 6, ly - 18, 12, 34);
        ctx.strokeRect(lx - 6, ly - 18, 12, 34);
    });

    // Ekor
    shape('#FFFBEB', () => ctx.arc(-44, 4, 9, 0, Math.PI * 2));

    // Bulu awan
    [[0, 0, 38], [-28, 4, 26], [28, 4, 26], [-18, -22, 24], [18, -22, 24], [0, 18, 26]].forEach(([bx, by, r]) => {
        shape('#FFFBEB', () => ctx.arc(bx, by, r, 0, Math.PI * 2));
    });

    // Telinga (bergoyang pelan)
    ctx.save();
    ctx.translate(36, -20);
    ctx.rotate(-0.6 + ear);
    shape('#64748B', () => ctx.ellipse(-8, 0, 12, 6, 0, 0, Math.PI * 2));
    ctx.restore();
    ctx.save();
    ctx.translate(58, -20);
    ctx.rotate(0.55 - ear);
    shape('#64748B', () => ctx.ellipse(8, 0, 12, 6, 0, 0, Math.PI * 2));
    ctx.restore();

    // Kepala
    shape('#475569', () => ctx.ellipse(46, -6, 22, 18, 0.15, 0, Math.PI * 2));

    // Jambul bulu
    [[40, -22, 8], [48, -24, 9], [56, -20, 7]].forEach(([jx, jy, r]) => {
        shape('#FFFBEB', () => ctx.arc(jx, jy, r, 0, Math.PI * 2));
    });

    // Mata (berkedip)
    [[38, -9], [54, -9]].forEach(([ex, ey]) => {
        if (blink) {
            ctx.beginPath();
            ctx.moveTo(ex - 5, ey);
            ctx.lineTo(ex + 5, ey);
            ctx.stroke();
        } else {
            shape('#FFFFFF', () => ctx.arc(ex, ey, 6, 0, Math.PI * 2));
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(ex + 1, ey + 1, 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(ex + 2.5, ey - 0.5, 1.2, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    // Pipi merona
    ctx.fillStyle = 'rgba(251,146,160,0.85)';
    [[32, 1], [60, 1]].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
    });

    // Hidung & senyum
    shape('#FBA5B3', () => ctx.ellipse(46, 0, 3.5, 2.5, 0, 0, Math.PI * 2));
    ctx.beginPath();
    ctx.moveTo(40, 5);
    ctx.quadraticCurveTo(46, 11, 52, 5);
    ctx.stroke();

                } else if (id === 'elang') {
                    // Elang Perkasa Paper-Cut Collage
                    const flap = Math.sin(t * 10) * 0.45;
                    ctx.save();
                    ctx.rotate(-flap);
                    ctx.fillStyle = '#92400E';
                    ctx.beginPath();
                    ctx.moveTo(-10, -8);
                    ctx.quadraticCurveTo(-55, -68, -95, -26);
                    ctx.quadraticCurveTo(-48, -6, -10, 8);
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    ctx.fillStyle = '#78350F';
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 48, 26, -0.15, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Kepala putih & paruh kuning melengkung
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(44, -14, 22, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FACC15';
                    ctx.beginPath();
                    ctx.moveTo(62, -16);
                    ctx.quadraticCurveTo(84, -14, 76, 2);
                    ctx.lineTo(60, -4);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#0F172A';
                    ctx.beginPath();
                    ctx.arc(48, -18, 4, 0, Math.PI * 2);
                    ctx.fill();

                } else if (id === 'bingkai_foto') {
                    // Bingkai Foto Collage Warna-Warni
                    ctx.fillStyle = '#F59E0B';
                    ctx.beginPath();
                    ctx.roundRect(-62, -52, 124, 104, 12);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#BAE6FD';
                    ctx.fillRect(-46, -36, 92, 72);
                    ctx.strokeRect(-46, -36, 92, 72);

                    // Gunung & matahari mini di dalam foto
                    ctx.fillStyle = '#FACC15';
                    ctx.beginPath();
                    ctx.arc(-22, -16, 10, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#22C55E';
                    ctx.beginPath();
                    ctx.moveTo(-46, 36);
                    ctx.lineTo(-10, -2);
                    ctx.lineTo(20, 36);
                    ctx.moveTo(0, 36);
                    ctx.lineTo(26, 4);
                    ctx.lineTo(46, 36);
                    ctx.fill();

                } else if (id === 'ikan') {
                    // Ikan Tropis Collage
                    const tailWag = Math.sin(t * 9) * 0.25;
                    ctx.save();
                    ctx.translate(-42, 0);
                    ctx.rotate(tailWag);
                    ctx.fillStyle = '#F43F5E';
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(-28, -24);
                    ctx.lineTo(-28, 24);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    ctx.fillStyle = '#38BDF8';
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 44, 28, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FACC15';
                    ctx.beginPath();
                    ctx.arc(-4, 0, 16, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(24, -6, 8, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#0F172A';
                    ctx.beginPath();
                    ctx.arc(26, -6, 4, 0, Math.PI * 2);
                    ctx.fill();

                } else if (id === 'jeruk') {
                    // Jeruk Segar Collage
                    ctx.fillStyle = '#FB923C';
                    ctx.beginPath();
                    ctx.arc(0, 4, 44, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FDBA74';
                    ctx.beginPath();
                    ctx.arc(-14, -10, 14, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#16A34A';
                    ctx.beginPath();
                    ctx.ellipse(10, -44, 18, 9, -0.35, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                } else if (id === 'kucing') {
                    // Kucing Lucu Paper-Cut Collage
                    ctx.strokeStyle = '#F97316';
                    ctx.lineWidth = 10;
                    ctx.beginPath();
                    ctx.moveTo(-34, 18);
                    ctx.quadraticCurveTo(-68, -10, -48, -36);
                    ctx.stroke();

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.fillStyle = '#FB923C';
                    ctx.beginPath();
                    ctx.ellipse(-6, 14, 34, 28, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Kepala & telinga segitiga
                    ctx.fillStyle = '#FDBA74';
                    ctx.beginPath();
                    ctx.arc(26, -16, 26, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    [[10, -34, 16, -56, 26, -38], [28, -38, 38, -56, 44, -34]].forEach(([x1, y1, x2, y2, x3, y3]) => {
                        ctx.fillStyle = '#FB923C';
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(x2, y2);
                        ctx.lineTo(x3, y3);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                    });

                    ctx.fillStyle = '#0F172A';
                    ctx.beginPath();
                    ctx.arc(20, -18, 3.5, 0, Math.PI * 2);
                    ctx.arc(36, -18, 3.5, 0, Math.PI * 2);
                    ctx.fill();

                } else if (id === 'lampu') {
                    // Lampu Bohlam dengan Efek Menyala
                    const isLit = tr.activeMotion === 'glow' || motion === 'glow' || !motion || motion === 'auto';
                    if (isLit) {
                        const glowAlpha = 0.45 + Math.sin(t * 6) * 0.2;
                        const rad = ctx.createRadialGradient(0, -10, 10, 0, -10, 115);
                        rad.addColorStop(0, `rgba(254, 240, 138, ${glowAlpha + 0.35})`);
                        rad.addColorStop(1, 'rgba(254, 240, 138, 0)');
                        ctx.fillStyle = rad;
                        ctx.beginPath();
                        ctx.arc(0, -10, 115, 0, Math.PI * 2);
                        ctx.fill();

                        // Sinar garis di sekeliling lampu
                        ctx.strokeStyle = '#FACC15';
                        ctx.lineWidth = 4;
                        for (let r = 0; r < 8; r++) {
                            const a = (r / 8) * Math.PI * 2 + t * 0.8;
                            ctx.beginPath();
                            ctx.moveTo(Math.cos(a) * 52, -12 + Math.sin(a) * 52);
                            ctx.lineTo(Math.cos(a) * 72, -12 + Math.sin(a) * 72);
                            ctx.stroke();
                        }
                    }

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.fillStyle = isLit ? '#FEF08A' : '#CBD5E1';
                    ctx.beginPath();
                    ctx.arc(0, -14, 36, Math.PI * 0.78, Math.PI * 0.22, false);
                    ctx.lineTo(16, 26);
                    ctx.lineTo(-16, 26);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#64748B';
                    ctx.fillRect(-15, 26, 30, 18);
                    ctx.strokeRect(-15, 26, 30, 18);

                } else if (id === 'mobil') {
                    // Mobil Ceria Collage
                    ctx.fillStyle = '#EF4444';
                    ctx.beginPath();
                    ctx.roundRect(-64, -8, 128, 38, 14);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#F87171';
                    ctx.beginPath();
                    ctx.roundRect(-36, -38, 74, 34, 14);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#BAE6FD';
                    ctx.fillRect(-26, -31, 24, 20);
                    ctx.fillRect(4, -31, 24, 20);

                    // Roda berputar
                    [-36, 36].forEach((wx) => {
                        ctx.fillStyle = '#1E293B';
                        ctx.beginPath();
                        ctx.arc(wx, 32, 18, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.fillStyle = '#FACC15';
                        ctx.beginPath();
                        ctx.arc(wx, 32, 7, 0, Math.PI * 2);
                        ctx.fill();
                    });

                } else if (id === 'nanas') {
                    // Nanas Tropis Collage
                    ctx.fillStyle = '#16A34A';
                    [[-14, -44, -0.4], [0, -52, 0], [14, -44, 0.4]].forEach(([lx, ly, rotL]) => {
                        ctx.save();
                        ctx.translate(lx, ly);
                        ctx.rotate(rotL);
                        ctx.beginPath();
                        ctx.ellipse(0, -16, 10, 26, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        ctx.restore();
                    });

                    ctx.fillStyle = '#FACC15';
                    ctx.beginPath();
                    ctx.ellipse(0, 8, 36, 48, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Garis silang nanas
                    ctx.strokeStyle = '#B45309';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-22, -16); ctx.lineTo(22, 28);
                    ctx.moveTo(-26, 6); ctx.lineTo(14, 44);
                    ctx.moveTo(22, -16); ctx.lineTo(-22, 28);
                    ctx.moveTo(26, 6); ctx.lineTo(-14, 44);
                    ctx.stroke();

                } else if (id === 'ombak_laut') {
                    // Ombak Laut Collage Berlapis
                    ctx.fillStyle = '#0284C7';
                    ctx.beginPath();
                    ctx.moveTo(-130, 35);
                    for (let wx = -130; wx <= 130; wx += 26) {
                        ctx.lineTo(wx, -10 + Math.sin(wx * 0.05 + t * 5) * 14);
                    }
                    ctx.lineTo(130, 35);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#38BDF8';
                    ctx.beginPath();
                    ctx.moveTo(-130, 35);
                    for (let wx = -130; wx <= 130; wx += 26) {
                        ctx.lineTo(wx, 6 + Math.cos(wx * 0.05 + t * 6) * 12);
                    }
                    ctx.lineTo(130, 35);
                    ctx.closePath();
                    ctx.fill();

                } else if (id === 'pelangi') {
                    // Pelangi Collage 6 Warna + Awan di Ujung
                    const rbCols = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#38BDF8', '#A855F7'];
                    rbCols.forEach((col, i) => {
                        ctx.strokeStyle = col;
                        ctx.lineWidth = 11;
                        ctx.beginPath();
                        ctx.arc(0, 32, 118 - i * 11, Math.PI, 0);
                        ctx.stroke();
                    });
                    ctx.fillStyle = '#FFFFFF';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3.5;
                    [-105, 105].forEach((cx) => {
                        ctx.beginPath();
                        ctx.arc(cx - 14, 34, 18, 0, Math.PI * 2);
                        ctx.arc(cx + 14, 34, 18, 0, Math.PI * 2);
                        ctx.arc(cx, 22, 22, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                    });

                } else if (id === 'alquran') {
                    // Mushaf Al-Quran Terbuka di Atas Rehal Kayu
                    ctx.strokeStyle = '#78350F';
                    ctx.lineWidth = 8;
                    ctx.beginPath();
                    ctx.moveTo(-42, 46); ctx.lineTo(36, 4);
                    ctx.moveTo(42, 46); ctx.lineTo(-36, 4);
                    ctx.stroke();

                    // Sampul hijau zamrud & halaman krem
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.fillStyle = '#047857';
                    ctx.beginPath();
                    ctx.roundRect(-56, -28, 112, 44, 6);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FEFCE8';
                    ctx.beginPath();
                    ctx.moveTo(0, -24);
                    ctx.quadraticCurveTo(-26, -36, -50, -24);
                    ctx.lineTo(-50, 10);
                    ctx.quadraticCurveTo(-26, -2, 0, 10);
                    ctx.quadraticCurveTo(26, -2, 50, 10);
                    ctx.lineTo(50, -24);
                    ctx.quadraticCurveTo(26, -36, 0, -24);
                    ctx.fill();
                    ctx.stroke();

                    // Garis kaligrafi dekoratif
                    ctx.strokeStyle = '#D97706';
                    ctx.lineWidth = 2.5;
                    [-16, -8, 0].forEach((ly) => {
                        ctx.beginPath();
                        ctx.moveTo(-40, ly); ctx.lineTo(-10, ly);
                        ctx.moveTo(10, ly); ctx.lineTo(40, ly);
                        ctx.stroke();
                    });

                } else if (id === 'rusa') {
                    // Rusa Cokelat Bercak + Tanduk Bercabang
                    [[-24, 34], [24, 34]].forEach(([lx]) => {
                        ctx.fillStyle = '#92400E';
                        ctx.fillRect(lx - 6, 10, 12, 38);
                        ctx.strokeRect(lx - 6, 10, 12, 38);
                    });
                    ctx.fillStyle = '#B45309';
                    ctx.beginPath();
                    ctx.ellipse(-4, 4, 38, 24, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FEF3C7';
                    ctx.beginPath();
                    ctx.arc(-14, 0, 5, 0, Math.PI * 2);
                    ctx.arc(4, -4, 5, 0, Math.PI * 2);
                    ctx.fill();

                    // Leher & Kepala
                    ctx.fillStyle = '#D97706';
                    ctx.beginPath();
                    ctx.arc(34, -26, 20, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Tanduk rusa
                    ctx.strokeStyle = '#78350F';
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.moveTo(28, -44); ctx.lineTo(20, -68);
                    ctx.moveTo(24, -56); ctx.lineTo(12, -62);
                    ctx.moveTo(38, -44); ctx.lineTo(46, -68);
                    ctx.moveTo(42, -56); ctx.lineTo(54, -62);
                    ctx.stroke();

                } else if (id === 'sapi') {
                    // Sapi Perah Putih-Hitam Collage
                    [[-28, 34], [28, 34]].forEach(([lx]) => {
                        ctx.fillStyle = '#1E293B';
                        ctx.fillRect(lx - 7, 10, 14, 38);
                    });
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.ellipse(-4, 4, 44, 28, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#1E293B';
                    ctx.beginPath();
                    ctx.arc(-14, -2, 13, 0, Math.PI * 2);
                    ctx.arc(10, 10, 10, 0, Math.PI * 2);
                    ctx.fill();

                    // Kepala & Moncong Pink
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath();
                    ctx.arc(40, -14, 22, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.fillStyle = '#FBCFE8';
                    ctx.beginPath();
                    ctx.ellipse(46, -6, 14, 10, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                } else if (id === 'topi') {
                    // Topi Sulap / Pesta Collage
                    ctx.fillStyle = '#7C3AED';
                    ctx.beginPath();
                    ctx.ellipse(0, 22, 54, 14, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#8B5CF6';
                    ctx.beginPath();
                    ctx.roundRect(-32, -32, 64, 54, 8);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FACC15';
                    ctx.fillRect(-32, 4, 64, 12);
                    ctx.strokeRect(-32, 4, 64, 12);

                } else if (id === 'ular') {
                    // Ular Lucu Bergaya Seni Kolase Tambal Sulam (Cute Collage Snake)
                    const wave = Math.sin(t * 5.2) * 8;
                    const wave2 = Math.cos(t * 5.2) * 6;
                    const blinkCycle = (t * 0.7) % 1;
                    const isBlinking = blinkCycle > 0.93;
                    const tongueOut = Math.max(0, Math.sin(t * 4.5));

                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';

                    // 1. Bayangan lembut di bawah ular
                    ctx.fillStyle = 'rgba(30, 41, 59, 0.14)';
                    ctx.beginPath();
                    ctx.ellipse(-6, 32, 62, 10, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // 2. Jalur kurva tubuh ular berbentuk S yang meliuk dinamis
                    const drawSnakeCurve = () => {
                        ctx.beginPath();
                        ctx.moveTo(-66, 16 + wave2 * 0.4);
                        ctx.bezierCurveTo(
                            -44, -22 + wave,
                            -14, 34 - wave,
                            14, 2 + wave * 0.8
                        );
                        ctx.quadraticCurveTo(26, -8 + wave, 36, -2 + wave);
                    };

                    // Lapisan dasar tubuh ular (Hijau Sage Kolase)
                    drawSnakeCurve();
                    ctx.strokeStyle = '#4E9A6E';
                    ctx.lineWidth = 22;
                    ctx.stroke();

                    // Segmen motif kolase tambal sulam (Patchwork) di sepanjang badan
                    const patches = [
                        { x: -50, y: 2 + wave * 0.45, r: 9.5, col: '#8CC665', rot: 0.3 },
                        { x: -32, y: -4 + wave * 0.65, r: 10.5, col: '#F7C948', rot: -0.4 },
                        { x: -16, y: 12 - wave * 0.45, r: 10.5, col: '#3B9AB2', rot: 0.5 },
                        { x: 2,   y: 13 - wave * 0.25, r: 10,   col: '#74C69D', rot: -0.2 },
                        { x: 18,  y: 1 + wave * 0.75,  r: 9.5,  col: '#E9C46A', rot: 0.4 }
                    ];

                    patches.forEach((p, idx) => {
                        ctx.save();
                        ctx.translate(p.x, p.y);
                        ctx.rotate(p.rot);
                        ctx.fillStyle = p.col;
                        ctx.beginPath();
                        ctx.ellipse(0, 0, p.r, p.r * 0.78, 0, 0, Math.PI * 2);
                        ctx.fill();

                        // Tekstur garis jahitan/arsir kertas kolase halus
                        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
                        ctx.lineWidth = 1.6;
                        ctx.beginPath();
                        if (idx % 2 === 0) {
                            ctx.moveTo(-4, -3); ctx.lineTo(4, 3);
                            ctx.moveTo(-4, 3);  ctx.lineTo(4, -3);
                        } else {
                            ctx.arc(0, 0, p.r * 0.45, 0, Math.PI * 1.4);
                        }
                        ctx.stroke();
                        ctx.restore();
                    });

                    // Garis tepi (outline) halus menyatukan lekukan badan
                    drawSnakeCurve();
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3.2;
                    ctx.stroke();

                    // 3. Kepala Ular Lucu (Ekspresif & Menggemaskan)
                    const headX = 38;
                    const headY = -3 + wave;
                    ctx.save();
                    ctx.translate(headX, headY);
                    ctx.rotate(Math.cos(t * 5.2) * 0.12);

                    // Bentuk kepala membulat
                    ctx.fillStyle = '#52B788';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 3.5;
                    ctx.beginPath();
                    ctx.ellipse(2, 0, 21, 15.5, -0.08, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    // Potongan kolase kuning-toska di bagian atas kepala
                    ctx.fillStyle = '#95D5B2';
                    ctx.beginPath();
                    ctx.ellipse(0, -5, 14, 7, -0.1, 0, Math.PI * 2);
                    ctx.fill();

                    // Pipi merona merah muda lembut
                    ctx.fillStyle = '#FF9AA2';
                    ctx.beginPath();
                    ctx.ellipse(6, 6, 4.5, 3, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Mata bulat besar yang bisa berkedip
                    ctx.fillStyle = '#FFFFFF';
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 2.8;
                    ctx.beginPath();
                    ctx.ellipse(7, -4, 6.2, isBlinking ? 1 : 6.2, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    if (!isBlinking) {
                        ctx.fillStyle = '#1E293B';
                        ctx.beginPath();
                        ctx.arc(8.5, -4, 3.2, 0, Math.PI * 2);
                        ctx.fill();

                        // Kilauan mata putih
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(7.2, -5.5, 1.4, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    // Senyum mungil & lubang hidung
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 2.4;
                    ctx.beginPath();
                    ctx.arc(13, 3, 5.5, 0.25, Math.PI * 0.85);
                    ctx.stroke();

                    ctx.fillStyle = '#1E293B';
                    ctx.beginPath();
                    ctx.arc(17, -2, 1.5, 0, Math.PI * 2);
                    ctx.fill();

                    // 4. Lidah merah bercabang yang menjulur lincah
                    if (tongueOut > 0.15) {
                        const len = 10 + tongueOut * 9;
                        ctx.strokeStyle = '#EF4444';
                        ctx.lineWidth = 2.8;
                        ctx.beginPath();
                        ctx.moveTo(21, 3);
                        ctx.lineTo(21 + len, 3);
                        ctx.moveTo(21 + len, 3);
                        ctx.lineTo(21 + len + 5, -1.5);
                        ctx.moveTo(21 + len, 3);
                        ctx.lineTo(21 + len + 5, 7.5);
                        ctx.stroke();
                    }

                    ctx.restore();
                    ctx.restore();

                } else if (id === 'vas') {
                    // Vas Keramik Collage + Bunga
                    ctx.strokeStyle = '#15803D';
                    ctx.lineWidth = 5;
                    ctx.beginPath();
                    ctx.moveTo(0, -18); ctx.lineTo(-14, -54);
                    ctx.moveTo(0, -18); ctx.lineTo(14, -54);
                    ctx.stroke();

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    [[-14, -56, '#F43F5E'], [14, -56, '#FACC15']].forEach(([fx, fy, col]) => {
                        ctx.fillStyle = col;
                        ctx.beginPath();
                        ctx.arc(fx, fy, 12, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                    });

                    ctx.fillStyle = '#0EA5E9';
                    ctx.beginPath();
                    ctx.moveTo(-20, -24);
                    ctx.bezierCurveTo(-42, 4, -34, 42, -18, 46);
                    ctx.lineTo(18, 46);
                    ctx.bezierCurveTo(34, 42, 42, 4, 20, -24);
                    ctx.closePath();
                    ctx.fill();
                    ctx.stroke();

                } else if (id === 'wortel') {
    // Wortel Oranye Segar Collage (versi lucu)
    const now = Date.now();
    const blink = (now % 3400) > 3250;

    // Daun hijau (bergoyang pelan)
    [[-10, -42, -0.35], [0, -48, 0], [10, -42, 0.35]].forEach(([lx, ly, rL], i) => {
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rL + Math.sin(now / 500 + i * 1.3) * 0.08);
        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.ellipse(0, -14, 7, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Tulang daun
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, -28);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.restore();
    });

    // Badan wortel
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.moveTo(-24, -32);
    ctx.quadraticCurveTo(0, -40, 24, -32);
    ctx.lineTo(0, 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Kilau di sisi kiri
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-18, -26);
    ctx.lineTo(-7, 8);
    ctx.stroke();

    // Garis lekuk wortel
    ctx.strokeStyle = '#C2410C';
    ctx.lineWidth = 2;
    [[14, 10], [26, 6], [36, 3]].forEach(([ly, w]) => {
        ctx.beginPath();
        ctx.moveTo(-w / 2 - 2, ly);
        ctx.lineTo(-w / 2 + 4, ly + 1);
        ctx.moveTo(w / 2 + 2, ly - 4);
        ctx.lineTo(w / 2 - 4, ly - 3);
        ctx.stroke();
    });
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1E293B';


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
                    // Tali & Yoyo Berputar
                    ctx.strokeStyle = '#F8FAFC';
                    ctx.lineWidth = 3.5;
                    ctx.beginPath();
                    ctx.moveTo(0, -28);
                    ctx.lineTo(0, -240);
                    ctx.stroke();

                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 4;
                    ctx.fillStyle = '#EC4899';
                    ctx.beginPath();
                    ctx.arc(0, 0, 32, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                    ctx.fillStyle = '#FACC15';
                    ctx.beginPath();
                    ctx.arc(0, 0, 14, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();

                } else if (id === 'zebra') {
    // Zebra Belang Hitam-Putih Collage (versi lucu)
    const shape = (fill, fn) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        fn();
        ctx.fill();
        ctx.stroke();
    };
    const blink = (Date.now() % 3200) > 3050;
    const ear = Math.sin(Date.now() / 450) * 0.12;
    const sway = Math.sin(Date.now() / 350) * 0.25;

    // Ekor (bergoyang)
    ctx.save();
    ctx.translate(-42, -2);
    ctx.rotate(sway);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-10, 12);
    ctx.stroke();
    shape('#1E293B', () => ctx.ellipse(-12, 16, 5, 8, 0.4, 0, Math.PI * 2));
    ctx.restore();

    // Kaki putih + kuku hitam
    [[-26, 34], [26, 34]].forEach(([lx]) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(lx - 6, 10, 12, 38);
        ctx.strokeRect(lx - 6, 10, 12, 38);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(lx - 6, 38, 12, 10);
        ctx.fillRect(lx - 6, 22, 12, 4);
    });

    // Badan, belang dipotong mengikuti bentuk badan
    shape('#FFFFFF', () => ctx.ellipse(-4, 4, 40, 24, 0, 0, Math.PI * 2));
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(-4, 4, 40, 24, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#1E293B';
    [-30, -16, -2, 12, 26].forEach((sx) => {
        ctx.fillRect(sx, -22, 6, 52);
    });
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(-4, 4, 40, 24, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Surai
    [[26, -38], [32, -42], [38, -44]].forEach(([mx, my]) => {
        shape('#1E293B', () => ctx.ellipse(mx - 6, my + 6, 5, 9, -0.3, 0, Math.PI * 2));
    });

    // Telinga
    ctx.save();
    ctx.translate(30, -38);
    ctx.rotate(-0.25 + ear);
    shape('#FFFFFF', () => ctx.ellipse(0, -6, 5, 10, 0, 0, Math.PI * 2));
    shape('#FBA5B3', () => ctx.ellipse(0, -5, 2.5, 6, 0, 0, Math.PI * 2));
    ctx.restore();
    ctx.save();
    ctx.translate(46, -38);
    ctx.rotate(0.25 - ear);
    shape('#FFFFFF', () => ctx.ellipse(0, -6, 5, 10, 0, 0, Math.PI * 2));
    shape('#FBA5B3', () => ctx.ellipse(0, -5, 2.5, 6, 0, 0, Math.PI * 2));
    ctx.restore();

    // Kepala
    shape('#FFFFFF', () => ctx.ellipse(38, -22, 22, 18, 0, 0, Math.PI * 2));
    ctx.fillStyle = '#1E293B';
    [[34, -38], [42, -38]].forEach(([fx, fy]) => {
        ctx.beginPath();
        ctx.ellipse(fx, fy + 4, 2.2, 5, 0, 0, Math.PI * 2);
        ctx.fill();
    });

    // Moncong
    shape('#94A3B8', () => ctx.ellipse(52, -14, 10, 8, 0, 0, Math.PI * 2));
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(55, -15, 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Mata (berkedip)
    [[32, -24], [46, -24]].forEach(([ex, ey]) => {
        if (blink) {
            ctx.beginPath();
            ctx.moveTo(ex - 4, ey);
            ctx.lineTo(ex + 4, ey);
            ctx.stroke();
        } else {
            shape('#FFFFFF', () => ctx.arc(ex, ey, 5.5, 0, Math.PI * 2));
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(ex + 1, ey + 1, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(ex + 2.2, ey - 0.6, 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    // Pipi merona & senyum
    ctx.fillStyle = 'rgba(251,146,160,0.85)';
    ctx.beginPath();
    ctx.ellipse(34, -12, 4.5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(48, -8);
    ctx.quadraticCurveTo(53, -4, 58, -8);
    ctx.stroke();

} else if (id === 'jerapah') {
    // Jerapah Leher Tinggi Collage (versi lucu)
    const shape = (fill, fn) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        fn();
        ctx.fill();
        ctx.stroke();
    };
    const blink = (Date.now() % 3600) > 3450;
    const ear = Math.sin(Date.now() / 500) * 0.15;
    const sway = Math.sin(Date.now() / 380) * 0.25;

    // Ekor dengan jumbai cokelat
    ctx.save();
    ctx.translate(-38, 2);
    ctx.rotate(sway);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-8, 14);
    ctx.stroke();
    shape('#92400E', () => ctx.ellipse(-9, 17, 4, 6, 0.4, 0, Math.PI * 2));
    ctx.restore();

    // Leher panjang (digambar dulu, badan menutup pangkalnya)
    shape('#FBBF24', () => ctx.roundRect(16, -78, 22, 86, 10));

    // Kaki + kuku cokelat
    [[-22, 36], [22, 36]].forEach(([lx]) => {
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(lx - 6, 10, 12, 42);
        ctx.strokeRect(lx - 6, 10, 12, 42);
        ctx.fillStyle = '#92400E';
        ctx.fillRect(lx - 6, 42, 12, 10);
    });

    // Badan
    shape('#FBBF24', () => ctx.ellipse(-4, 6, 36, 22, 0, 0, Math.PI * 2));

    // Bercak cokelat
    ctx.fillStyle = '#92400E';
    [[-14, 2, 6], [2, 12, 5], [-4, -8, 4.5], [27, -22, 5.5], [27, -46, 5.5], [27, -64, 4.5]].forEach(([px, py, r]) => {
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
    });

    // Tanduk kecil berbola
    [[30, -98], [44, -98]].forEach(([hx, hy]) => {
        ctx.beginPath();
        ctx.moveTo(hx, hy + 6);
        ctx.lineTo(hx, hy - 6);
        ctx.stroke();
        shape('#92400E', () => ctx.arc(hx, hy - 8, 3.5, 0, Math.PI * 2));
    });

    // Telinga
    ctx.save();
    ctx.translate(18, -88);
    ctx.rotate(-0.5 + ear);
    shape('#FBBF24', () => ctx.ellipse(-6, 0, 9, 5, 0, 0, Math.PI * 2));
    ctx.restore();
    ctx.save();
    ctx.translate(54, -90);
    ctx.rotate(0.5 - ear);
    shape('#FBBF24', () => ctx.ellipse(6, 0, 9, 5, 0, 0, Math.PI * 2));
    ctx.restore();

    // Kepala
    shape('#FBBF24', () => ctx.ellipse(36, -84, 22, 17, 0.1, 0, Math.PI * 2));

    // Moncong
    shape('#FDE68A', () => ctx.ellipse(52, -78, 10, 8, 0, 0, Math.PI * 2));
    ctx.fillStyle = '#92400E';
    ctx.beginPath();
    ctx.arc(55, -80, 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Mata (berkedip)
    [[30, -88], [44, -88]].forEach(([ex, ey]) => {
        if (blink) {
            ctx.beginPath();
            ctx.moveTo(ex - 4, ey);
            ctx.lineTo(ex + 4, ey);
            ctx.stroke();
        } else {
            shape('#FFFFFF', () => ctx.arc(ex, ey, 5.5, 0, Math.PI * 2));
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(ex + 1, ey + 1, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(ex + 2.2, ey - 0.6, 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    // Pipi merona & senyum
    ctx.fillStyle = 'rgba(251,146,160,0.85)';
    ctx.beginPath();
    ctx.ellipse(32, -76, 4.5, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(47, -72);
    ctx.quadraticCurveTo(52, -68, 57, -72);
    ctx.stroke();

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

                ctx.save();
                ctx.translate(x, y);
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
