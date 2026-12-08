class CollageCicak {
    static draw(ctx, x, y, scale = 1, t = 0, beatInfo = null, action = 'idle') {
        const pulse = beatInfo ? (beatInfo.pulse || 0) : 0;

        let hopY = 0;
        let tilt = 0;
        let stretchX = 1;
        let stretchY = 1;

        if (action === 'jump') {
            const wave = Math.abs(Math.sin(t * 7));
            hopY = -wave * 58;
            stretchX = 1 - wave * 0.07;
            stretchY = 1 + wave * 0.08;
        } else if (action === 'dance') {
            hopY = -Math.abs(Math.cos(t * 6)) * 22;
            tilt = Math.sin(t * 6) * 0.14;
        } else if (action === 'celebrate') {
            hopY = -Math.abs(Math.sin(t * 8.5)) * 46;
            tilt = Math.sin(t * 9) * 0.12;
        } else {
            hopY = -pulse * 12;
            stretchX = 1 + pulse * 0.04;
            stretchY = 1 - pulse * 0.03;
        }

        ctx.save();
        ctx.translate(x, y + hopY);
        ctx.rotate(tilt);
        ctx.scale(scale * stretchX, scale * stretchY);

        // Bayangan lembut di bawah tubuh
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.beginPath();
        ctx.ellipse(0, 72 - hopY * 0.35, 118, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 8;

        // Ekor cicak melengkung & bergoyang di sisi kiri
        const tailWag = Math.sin(t * 5.2) * 18 + (action === 'dance' ? Math.cos(t * 8) * 14 : 0);
        ctx.save();
        ctx.strokeStyle = '#65A30D';
        ctx.lineWidth = 28;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-58, 22);
        ctx.bezierCurveTo(-125, 35, -165, -10 + tailWag * 0.5, -195, -42 + tailWag);
        ctx.stroke();

        // Garis tepi putih stiker pada ekor
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#ECFCCB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-64, 14);
        ctx.bezierCurveTo(-122, 24, -158, -16 + tailWag * 0.5, -188, -46 + tailWag);
        ctx.stroke();
        ctx.restore();

        // Kaki belakang & depan (4 kaki mungil)
        const legSwing = action === 'dance'
            ? Math.sin(t * 7) * 0.35
            : Math.sin(t * 3.5) * 0.12;

        const drawFoot = (fx, fy, angle, isFront = false) => {
            ctx.save();
            ctx.translate(fx, fy);
            ctx.rotate(angle);
            ctx.strokeStyle = '#4D7C0F';
            ctx.lineWidth = 14;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(isFront ? 14 : -10, 26);
            ctx.lineTo(isFront ? 28 : 4, 34);
            ctx.stroke();

            // Jari-jari mungil
            ctx.fillStyle = '#BEF264';
            for (let j = -1; j <= 1; j++) {
                ctx.beginPath();
                ctx.arc((isFront ? 30 : 6) + j * 4, 35 + Math.abs(j) * 2, 5.5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        };

        drawFoot(-36, 34, -legSwing, false);
        drawFoot(28, 34, legSwing, false);
        drawFoot(-14, 28, legSwing * 0.8, true);

        // Kaki depan kanan bisa melambai saat wave / celebrate
        if (action === 'wave' || action === 'celebrate') {
            const waveArm = -0.95 + Math.sin(t * 11) * 0.45;
            ctx.save();
            ctx.translate(44, 24);
            ctx.rotate(waveArm);
            ctx.strokeStyle = '#4D7C0F';
            ctx.lineWidth = 14;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(28, -24);
            ctx.stroke();

            ctx.fillStyle = '#BEF264';
            ctx.beginPath();
            ctx.arc(32, -27, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        } else {
            drawFoot(44, 28, -legSwing * 0.8, true);
        }

        // Badan cicak paper-cut
        ctx.fillStyle = '#84CC16';
        ctx.beginPath();
        ctx.ellipse(6, 16, 68, 42, -0.06, 0, Math.PI * 2);
        ctx.fill();

        // Motif bintik/punggung hangat
        ctx.fillStyle = '#BEF264';
        ctx.beginPath();
        ctx.ellipse(2, 12, 42, 20, -0.06, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FACC15';
        [[-22, 6, 8], [4, 14, 7], [24, 4, 8]].forEach(([sx, sy, sr]) => {
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
        });

        // Lidah menjulur lucu saat celebrate atau jump
        if (action === 'celebrate' || (action === 'jump' && Math.sin(t * 7) > 0.4)) {
            const tongueLen = 22 + Math.sin(t * 14) * 6;
            ctx.strokeStyle = '#FB7185';
            ctx.lineWidth = 8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(106, -4);
            ctx.quadraticCurveTo(106 + tongueLen * 0.6, -12, 106 + tongueLen, 2);
            ctx.stroke();
        }

        // Kepala cicak mengarah ke kanan
        ctx.fillStyle = '#84CC16';
        ctx.beginPath();
        ctx.ellipse(64, -12, 48, 36, 0.08, 0, Math.PI * 2);
        ctx.fill();

        // Pipi merona
        ctx.fillStyle = 'rgba(251, 113, 133, 0.5)';
        ctx.beginPath();
        ctx.ellipse(74, 2, 13, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Senyum ramah
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(76, -6, 14, 0.1 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();

        // Mata bulat menonjol khas cicak
        const blink = Math.sin(t * 2.5) > 0.97;
        const drawEye = (ex, ey, r) => {
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#1E293B';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(ex, ey, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            if (!blink) {
                ctx.fillStyle = '#0F172A';
                ctx.beginPath();
                ctx.arc(ex + 4, ey, r * 0.48, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(ex + 6, ey - r * 0.2, r * 0.18, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.beginPath();
                ctx.moveTo(ex - r * 0.6, ey);
                ctx.lineTo(ex + r * 0.6, ey);
                ctx.stroke();
            }
        };

        drawEye(54, -36, 16);
        drawEye(78, -32, 13);

        ctx.restore();
    }
}
