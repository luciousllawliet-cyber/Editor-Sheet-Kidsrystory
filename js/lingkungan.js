/**
         * =========================================================================
         * (E) SCENE BUILDER — 30 ENVIRONMENT CERAH & ANIMASI BERGERAK
         * =========================================================================
         */
        const EnvironmentCache = (() => {
            const bgSprites = new Map();
            const MAX_BG = 24;
        
            function getBackgroundSprite(key, width, height, drawFn) {
                if (bgSprites.has(key)) {
                    return bgSprites.get(key);
                }
                const off = document.createElement('canvas');
                off.width = width;
                off.height = height;
                const octx = off.getContext('2d');
                octx.imageSmoothingEnabled = true;
                octx.imageSmoothingQuality = 'high';
                drawFn(octx, width, height);
        
                if (bgSprites.size >= MAX_BG) {
                    const oldestKey = bgSprites.keys().next().value;
                    bgSprites.delete(oldestKey);
                }
                bgSprites.set(key, off);
                return off;
            }
        
            function clear() {
                bgSprites.clear();
            }
        
            return { getBackgroundSprite, clear };
        })();

        const SceneBuilder = {
            drawBackground(ctx, sceneName, t, beatInfo, camState) {
                const parallax = camState.targetX - CANVAS_W / 2;
                const pulse = beatInfo.beatPulse;
                ctx.save();

                if (sceneName === 'meadow_collage') {
                    // 1. Padang Bunga Paper-Cut Collage Hangat
                    const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
                    bgGrad.addColorStop(0, '#FDF8EE');
                    bgGrad.addColorStop(0.65, '#FAF1DF');
                    bgGrad.addColorStop(1, '#F5E6CA');
                    ctx.fillStyle = bgGrad;
                    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

                    ctx.save();
                    ctx.translate(CANVAS_W - 140 - parallax * 0.1, 90);
                    ctx.fillStyle = '#F7C948';
                    ctx.beginPath();
                    ctx.arc(0, 0, 145, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#F38A2E';
                    ctx.beginPath();
                    ctx.arc(-85, 35, 85, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#7CC6FE';
                    ctx.beginPath();
                    ctx.arc(-25, 95, 95, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    const sunScale = 1 + pulse * 0.08;
                    ctx.save();
                    ctx.translate(220 - parallax * 0.08, 165);
                    ctx.scale(sunScale, sunScale);
                    ctx.fillStyle = 'rgba(247, 201, 72, 0.35)';
                    ctx.beginPath();
                    ctx.arc(0, 0, 96, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#F7C948';
                    ctx.beginPath();
                    ctx.arc(0, 0, 64, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();

                    for (let c = 0; c < 4; c++) {
                        const cx = ((c * 520 + t * 38 - parallax * 0.14) % (CANVAS_W + 460) + (CANVAS_W + 460)) % (CANVAS_W + 460) - 230;
                        const cy = 140 + (c % 2) * 65;
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(cx, cy, 44, 0, Math.PI * 2);
                        ctx.arc(cx + 38, cy - 10, 52, 0, Math.PI * 2);
                        ctx.arc(cx + 78, cy, 40, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    const midOff = -parallax * 0.35;
                    const fgOff = -parallax * 0.65;

                    ctx.fillStyle = '#E84A8A';
                    ctx.beginPath();
                    ctx.moveTo(-600, 720);
                    for (let hx = -600; hx <= CANVAS_W + 600; hx += 360) {
                        ctx.quadraticCurveTo(hx + 180 + midOff * 0.2, 620 + Math.sin(hx * 0.01) * 45, hx + 360, 710);
                    }
                    ctx.lineTo(CANVAS_W + 600, 1150);
                    ctx.lineTo(-600, 1150);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#5B4B8A';
                    ctx.beginPath();
                    ctx.moveTo(-600, 815);
                    for (let hx = -600; hx <= CANVAS_W + 600; hx += 380) {
                        ctx.quadraticCurveTo(hx + 190 + fgOff * 0.25, 730, hx + 380, 825);
                    }
                    ctx.lineTo(CANVAS_W + 600, 1150);
                    ctx.lineTo(-600, 1150);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#A3D944';
                    ctx.fillRect(-600, 815, CANVAS_W + 1200, 350);

                    const dotCols = ['#E84A8A', '#F38A2E', '#F7C948', '#1D7896', '#FFFFFF'];
                    for (let f = 0; f < 16; f++) {
                        const fx = -150 + f * 155 + fgOff * 0.45;
                        const fy = 855 + (f % 3) * 58 + Math.sin(t * 4 + f) * 4;
                        ctx.fillStyle = dotCols[f % dotCols.length];
                        ctx.beginPath();
                        ctx.arc(fx, fy, 12 + (f % 3) * 4, 0, Math.PI * 2);
                        ctx.fill();
                    }
                } else if (sceneName === 'disco') {
                    // 2. Panggung Disko Lampu Sorot
                    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
                    grad.addColorStop(0, '#1E1B4B');
                    grad.addColorStop(0.55, '#4C1D95');
                    grad.addColorStop(1, '#831843');
                    ctx.fillStyle = grad;
                    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

                    for (let s = 0; s < 4; s++) {
                        const beamAngle = Math.sin(t * 1.8 + s * 1.55) * 0.45;
                        ctx.save();
                        ctx.translate(320 + s * 420, -40);
                        ctx.rotate(beamAngle);
                        const bg = ctx.createLinearGradient(0, 0, 0, 1200);
                        const cols = ['rgba(56,189,248,0.32)', 'rgba(244,114,182,0.32)', 'rgba(250,204,21,0.32)', 'rgba(74,222,128,0.32)'];
                        bg.addColorStop(0, cols[s]);
                        bg.addColorStop(1, 'rgba(255,255,255,0)');
                        ctx.fillStyle = bg;
                        ctx.beginPath();
                        ctx.moveTo(-40, 0);
                        ctx.lineTo(40, 0);
                        ctx.lineTo(250, 1200);
                        ctx.lineTo(-250, 1200);
                        ctx.closePath();
                        ctx.fill();
                        ctx.restore();
                    }

                    const fgOffset = -parallax * 0.75;
                    const tileCols = ['#EC4899', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B'];
                    for (let col = -2; col < 14; col++) {
                        ctx.fillStyle = tileCols[(col + beatInfo.beatIndex + 10) % tileCols.length];
                        ctx.fillRect(col * 160 + fgOffset * 0.3, 815, 156, 280);
                    }
                    ctx.strokeStyle = '#1E293B';
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.moveTo(-600, 815);
                    ctx.lineTo(CANVAS_W + 600, 815);
                    ctx.stroke();
                } else if (sceneName === 'beach') {
    // 3. Pantai Ceria: Langit, Awan, Laut, Ombak, Pasir & Pohon Kelapa
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 640);
    skyGrad.addColorStop(0, '#0EA5E9');
    skyGrad.addColorStop(0.55, '#7DD3FC');
    skyGrad.addColorStop(1, '#FEF3C7');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1140);

    // Matahari
    const sunX = 320 - parallax * 0.08;
    const sunY = 175;

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 190);
    sunGlow.addColorStop(0, 'rgba(253, 224, 71, 0.55)');
    sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 190, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 74 + pulse * 6, 0, Math.PI * 2);
    ctx.fill();

    // Awan
    const drawCloud = (cx, cy, scale) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.beginPath();
        ctx.arc(cx, cy, 34 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 34 * scale, cy - 12 * scale, 26 * scale, 0, Math.PI * 2);
        ctx.arc(cx + 66 * scale, cy, 30 * scale, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillRect(cx - 30 * scale, cy, 100 * scale, 22 * scale);
    };

    drawCloud(180 - parallax * 0.1, 130, 1);
    drawCloud(760 - parallax * 0.14, 200, 0.8);
    drawCloud(1240 - parallax * 0.12, 105, 1.1);

    // Burung laut
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    const drawSeagull = (bx, by, size, flap) => {
        ctx.beginPath();
        ctx.moveTo(bx - 20 * size, by);
        ctx.quadraticCurveTo(bx - 10 * size, by - 10 * size - flap, bx, by);
        ctx.quadraticCurveTo(bx + 10 * size, by - 10 * size - flap, bx + 20 * size, by);
        ctx.stroke();
    };

    drawSeagull(430 - parallax * 0.18, 240, 1, Math.sin(t * 7) * 6);
    drawSeagull(520 - parallax * 0.18, 300, 0.75, Math.sin(t * 7 + 1) * 5);
    drawSeagull(1090 - parallax * 0.2, 190, 0.9, Math.sin(t * 6 + 2) * 6);

    // Pulau kecil di kejauhan
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.ellipse(1180 - parallax * 0.1, 630, 130, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.ellipse(1180 - parallax * 0.1, 615, 105, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Laut
    const seaGrad = ctx.createLinearGradient(0, 600, 0, 810);
    seaGrad.addColorStop(0, '#0C4A6E');
    seaGrad.addColorStop(0.45, '#0284C7');
    seaGrad.addColorStop(1, '#38BDF8');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(-500, 600, CANVAS_W + 1000, 220);

    // Kilau matahari di laut
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#FEF9C3';
    for (let gl = 0; gl < 9; gl++) {
        const shineX = sunX - 130 + gl * 32;
        const shineY = 625 + (gl % 3) * 18 + Math.sin(t * 3 + gl) * 3;
        ctx.beginPath();
        ctx.ellipse(shineX, shineY, 26, 5, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Ombak berlapis
    const drawWave = (waveY, amplitude, color, speed, alpha) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(-500, CANVAS_H + 100);

        for (let wx = -500; wx <= CANVAS_W + 500; wx += 40) {
            const waveX = wx - parallax * 0.35;
            const waveYValue = waveY + Math.sin(waveX * 0.012 + t * speed) * amplitude;
            ctx.lineTo(wx, waveYValue);
        }

        ctx.lineTo(CANVAS_W + 500, CANVAS_H + 100);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
    };

    drawWave(660, 14, '#0EA5E9', 2.2, 0.55);
    drawWave(695, 18, '#38BDF8', 2.8, 0.65);
    drawWave(730, 22, '#E0F2FE', 3.4, 0.85);

    // Pasir pantai
    const sandGrad = ctx.createLinearGradient(0, 760, 0, CANVAS_H + 100);
    sandGrad.addColorStop(0, '#FDE68A');
    sandGrad.addColorStop(1, '#F59E0B');
    ctx.fillStyle = sandGrad;
    ctx.fillRect(-500, 760, CANVAS_W + 1000, CANVAS_H + 200);

    // Busa ombak di tepi pasir
    ctx.fillStyle =! 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 100);

    for (let fx = -500; fx <= CANVAS_W + 500; fx += 35) {
        const foamX = fx - parallax * 0.45;
        const foamY = 775 + Math.sin(foamX * 0.02 + t * 4) * 12;
        ctx.lineTo(fx, foamY);
    }

    ctx.lineTo(CANVAS_W + 500, CANVAS_H + 100);
    ctx.closePath();
    ctx.fill();

    // Bintang laut dan kerang di pasir
    const drawStarfish = (sx, sy, scale, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();

        for (let point = 0; point < 10; point++) {
            const angle = (point / 10) * Math.PI * 2 - Math.PI / 2;
            const radius = point % 2 === 0 ? 22 * scale : 9 * scale;
            const px = sx + Math.cos(angle) * radius;
            const py = sy + Math.sin(angle) * radius;

            if (point === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }

        ctx.closePath();
        ctx.fill();
    };

    drawStarfish(360 - parallax * 0.5, 950, 1, '#FB7185');
    drawStarfish(940 - parallax * 0.5, 1030, 0.8, '#F97316');

    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(620 - parallax * 0.5, 1080, 26, 16, 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(600 - parallax * 0.5, 1080);
    ctx.lineTo(640 - parallax * 0.5, 1080);
    ctx.stroke();

    // Pohon kelapa
const drawPalmTree = (px, py, scale, lean) => {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    ctx.rotate(lean);

    // 1. Batang Pohon Beruas & Mengerucut
    const segments = 14;
    const topX = 45;
    const topY = -250;
    const ctrlX = 15;
    const ctrlY = -125;

    // Fungsi bantu mencari titik di kurva Bezier kuadratik
    const getCurvePoint = (t) => {
        const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * ctrlX + t * t * topX;
        const y = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * ctrlY + t * t * topY;
        return { x, y };
    };

    for (let i = 0; i < segments; i++) {
        const t1 = i / segments;
        const t2 = (i + 1) / segments;
        const p1 = getCurvePoint(t1);
        const p2 = getCurvePoint(t2);

        // Lebar batang mengecil ke atas (dari 15px di bawah ke 6px di atas)
        const w1 = 15 * (1 - t1 * 0.6);
        const w2 = 15 * (1 - t2 * 0.6);

        // Warna berselang-seling untuk efek ruas batang kelapa
        ctx.fillStyle = i % 2 === 0 ? '#78350F' : '#854D0E';
        ctx.beginPath();
        ctx.moveTo(p1.x - w1, p1.y);
        ctx.lineTo(p1.x + w1, p1.y);
        ctx.lineTo(p2.x + w2, p2.y);
        ctx.lineTo(p2.x - w2, p2.y);
        ctx.closePath();
        ctx.fill();
    }

    // Pindah ke puncak batang
    ctx.translate(topX, topY);

    // 2. Daun Kelapa Melengkung dengan Helai Daun (Fronds)
    const leafAngles = [-2.7, -2.1, -1.5, -0.9, -0.3, 0.3, 0.9, 2.2]; // Sudut menyebar & menjuntai ke bawah
    
    leafAngles.forEach((angle, index) => {
        ctx.save();
        ctx.rotate(angle);

        const length = 95 + (index % 2) * 15; // Variasi panjang daun
        const droop = 35; // Efek daun melengkung turun karena gravitasi

        // Pelepah / Tulang daun utama
        ctx.strokeStyle = index % 2 === 0 ? '#15803D' : '#16A34A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(length * 0.5, -15, length, droop);
        ctx.stroke();

        // Helai-helai daun (leaflets) di sepanjang pelepah
        ctx.fillStyle = index % 2 === 0 ? '#16A34A' : '#22C55E';
        for (let j = 10; j < length; j += 7) {
            const t = j / length;
            // Titik koordinat di sepanjang tulang daun
            const bx = 2 * (1 - t) * t * (length * 0.5) + t * t * length;
            const by = 2 * (1 - t) * t * (-15) + t * t * droop;
            
            // Ukuran helai mengecil di pangkal dan ujung
            const bladeLen = Math.sin(t * Math.PI) * 26;

            // Helai daun menjuntai ke bawah
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + 4, by + bladeLen);
            ctx.lineTo(bx + 8, by + 2);
            ctx.closePath();
            ctx.fill();

            // Helai daun bagian atas (lebih pendek)
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + 3, by - bladeLen * 0.5);
            ctx.lineTo(bx + 7, by - 1);
            ctx.closePath();
            ctx.fill();
        }

        ctx.restore();
    });

    // 3. Sekelompok Buah Kelapa di Puncak
    const coconuts = [
        { x: -7, y: 4, r: 7, color: '#65A30D' }, // Kelapa hijau muda
        { x: 6, y: 5, r: 7.5, color: '#854D0E' }, // Kelapa tua coklat
        { x: 0, y: 10, r: 7, color: '#A16207' }
    ];

    coconuts.forEach(c => {
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        
        // Sedikit kilauan cahaya pada buah kelapa
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.arc(c.x - 2, c.y - 2, c.r * 0.35, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.restore();
};

    drawPalmTree(120 - parallax * 0.55, 900, 1.15, -0.12);
    drawPalmTree(1620 - parallax * 0.55, 930, 1.3, 0.16);

   
    

                } else if (sceneName === 'space') {
                    // 4. Luar Angkasa, Bintang Berkedip & Planet Cincin
                    const spaceGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
                    spaceGrad.addColorStop(0, '#020617');
                    spaceGrad.addColorStop(0.6, '#0F172A');
                    spaceGrad.addColorStop(1, '#1E1B4B');
                    ctx.fillStyle = spaceGrad;
                    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

                    for (let st = 0; st < 45; st++) {
                        const sx = ((st * 293 - parallax * 0.15) % (CANVAS_W + 400) + (CANVAS_W + 400)) % (CANVAS_W + 400) - 200;
                        const sy = (st * 179) % 760;
                        const sr = 2.5 + (st % 3) * 1.5 + Math.sin(t * 5 + st) * 1.2;
                        ctx.fillStyle = st % 4 === 0 ? '#FDE047' : '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(sx, sy, Math.max(1, sr), 0, Math.PI * 2);
                        ctx.fill();
                    }

                    ctx.save();
                    ctx.translate(1520 - parallax * 0.12, 220 + Math.sin(t * 1.4) * 10);
                    ctx.fillStyle = '#F59E0B';
                    ctx.beginPath();
                    ctx.arc(0, 0, 78, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#FDE68A';
                    ctx.lineWidth = 14;
                    ctx.beginPath();
                    ctx.ellipse(0, 0, 145, 32, -0.25, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.restore();

                    ctx.fillStyle = '#475569';
                    ctx.fillRect(-500, 805, CANVAS_W + 1000, 350);
                    ctx.fillStyle = '#334155';
                    for (let cr = 0; cr < 8; cr++) {
                        ctx.beginPath();
                        ctx.ellipse(-100 + cr * 290 - parallax * 0.5, 875 + (cr % 2) * 45, 55, 18, 0, 0, Math.PI * 2);
                        ctx.fill();
                    }
               } else if (sceneName === 'classroom') {
    // 5. Ruang Kelas Belajar Ceria & Papan Tulis
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

    const boardX = CANVAS_W / 2 - parallax * 0.25;

    // Dinding belakang
    ctx.fillStyle = '#FDE68A';
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 810);

    // Lantai: warna dasar
    ctx.fillStyle = '#D97706';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 350);

    // Garis lantai menuju titik tengah bawah (kesan ruangan)
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 1;

    const floorCenterX = CANVAS_W / 2;
    const floorCenterY = CANVAS_H + 40;

    for (let lx = -500; lx < CANVAS_W + 500; lx += 180) {
        ctx.beginPath();
        ctx.moveTo(lx - parallax * 0.6, 805);
        ctx.lineTo(floorCenterX + (lx - floorCenterX) * 0.35, floorCenterY);
        ctx.stroke();
    }

    // Garis horizontal lantai
    for (let fy = 830; fy < CANVAS_H + 50; fy += 55) {
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.moveTo(-500, fy);
        ctx.lineTo(CANVAS_W + 500, fy);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Papan tulis
    ctx.fillStyle = '#14532D';
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.roundRect(boardX - 560, 140, 1120, 490, 16);
    ctx.fill();
    ctx.stroke();

    // Penghapus dan spidol
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(boardX - 120, 590, 90, 26);

    ctx.fillStyle = '#2563EB';
    ctx.fillRect(boardX + 40, 590, 110, 14);

    // Jam dinding
    const clockX = boardX + 760;
    const clockY = 250;
    const clockR = 62;

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#1F2937';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX, clockY - 34);
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + 22, clockY + 8);
    ctx.stroke();

    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Jendela kiri dan kanan
    const drawWindow = (wx) => {
        ctx.fillStyle = '#93C5FD';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.roundRect(wx, 190, 260, 300, 12);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(wx + 130, 190);
        ctx.lineTo(wx + 130, 490);
        ctx.moveTo(wx, 340);
        ctx.lineTo(wx + 260, 340);
        ctx.stroke();

    };

    drawWindow(boardX - 980);
    drawWindow(boardX + 620);

    // Pintu kelas di kanan
    ctx.fillStyle = '#B45309';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(boardX + 980, 330, 230, 480, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FCD34D';
    ctx.beginPath();
    ctx.arc(boardX + 1160, 580, 12, 0, Math.PI * 2);
    ctx.fill();


    // Meja dan kursi siswa
    const drawStudentDesk = (deskX, deskY, scale) => {
        const deskW = 180 * scale;
        const deskH = 22 * scale;
        const legH = 70 * scale;

        // Meja
        ctx.fillStyle = '#B45309';
        ctx.beginPath();
        ctx.roundRect(deskX, deskY, deskW, deskH, 6 * scale);
        ctx.fill();

        // Kaki meja
        ctx.fillStyle = '#78350F';
        ctx.fillRect(deskX + 14 * scale, deskY + deskH, 12 * scale, legH);
        ctx.fillRect(deskX + deskW - 26 * scale, deskY + deskH, 12 * scale, legH);

        // Buku di atas meja
        ctx.fillStyle = '#3B82F6';
        ctx.fillRect(deskX + 30 * scale, deskY - 16 * scale, 55 * scale, 16 * scale);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(deskX + 95 * scale, deskY - 13 * scale, 45 * scale, 13 * scale);
    };

    // Baris belakang: lebih kecil agar terlihat jauh
    drawStudentDesk(boardX - 620, 640, 0.78);
    drawStudentDesk(boardX - 260, 640, 0.78);
    drawStudentDesk(boardX + 100, 640, 0.78);
    drawStudentDesk(boardX + 460, 640, 0.78);

    // Baris depan: lebih besar agar terlihat dekat
    drawStudentDesk(boardX - 680, 800, 1.05);
    drawStudentDesk(boardX - 280, 800, 1.05);
    drawStudentDesk(boardX + 120, 800, 1.05);
    drawStudentDesk(boardX + 520, 800, 1.05);

                } else if (sceneName === 'magic_forest') {
    // =====================================================================
    // 11. HUTAN DONGENG PAPERCUT 3D (Super Lengkap & Ajaib - Optimized)
    // =====================================================================

    // [ADDED / OPTIMIZED] Helper offscreen canvas untuk cache layer statis/berulang
    const createOffscreen = (w, h) => {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(w));
        c.height = Math.max(1, Math.ceil(h));
        return c;
    };

    // [ADDED / OPTIMIZED] Cache 1: Langit gradien + Pegunungan + Siluet Cemara (tanpa shadowBlur tiap frame)
    const pSky = Math.round(parallax * 0.05);
    const pPine = Math.round(parallax * 0.08);
    const bgLayer = EnvironmentCache.getOrCreate(
        `magic_forest_bg_${CANVAS_W}_${CANVAS_H}_${pSky}_${pPine}`,
        () => {
            const off = createOffscreen(CANVAS_W, CANVAS_H);
            const octx = off.getContext('2d');

            const bgGrad = octx.createLinearGradient(0, 0, 0, CANVAS_H);
            bgGrad.addColorStop(0, '#2E1065');
            bgGrad.addColorStop(0.4, '#831843');
            bgGrad.addColorStop(0.8, '#0F766E');
            bgGrad.addColorStop(1, '#064E3B');
            octx.fillStyle = bgGrad;
            octx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            // Pegunungan (digambar sekali ke cache)
            octx.save();
            octx.fillStyle = '#4C1D95';
            octx.beginPath();
            octx.moveTo(-100, CANVAS_H);
            octx.bezierCurveTo(200, 600, 400, 400 - pSky, 700, 600);
            octx.bezierCurveTo(900, 750, 1100, 450 - pSky, 1400, 600);
            octx.bezierCurveTo(1700, 750, 1900, 500, 2100, CANVAS_H);
            octx.closePath();
            octx.fill();
            octx.restore();

            // Siluet Cemara (digambar sekali ke cache)
            for (let p = 0; p < 14; p++) {
                const px = p * 150 - 60 - pPine;
                const py = 760 + (p % 3) * 20;
                const h = 150 + (p % 4) * 30;
                octx.fillStyle = p % 2 === 0 ? '#3B0764' : '#4A044E';
                octx.beginPath();
                octx.moveTo(px - 45, py);
                octx.lineTo(px, py - h);
                octx.lineTo(px + 45, py);
                octx.closePath();
                octx.fill();
            }

            return off;
        }
    );
    if (bgLayer) {
        ctx.drawImage(bgLayer, 0, 0);
    }

    // [FIX E2] Bintang Kertas Berkedip (tanpa shadowBlur per bintang agar tetap halus)
    ctx.save();
    ctx.fillStyle = '#FDE047';
    for (let i = 0; i < 15; i++) {
        const sx = (i * 157 + Math.sin(t * 0.5 + i) * 20) % CANVAS_W;
        const sy = 50 + (i * 83) % 300;
        ctx.globalAlpha = 0.5 + Math.sin(t * 3 + i) * 0.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 10);
        ctx.quadraticCurveTo(sx, sy, sx + 10, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + 10);
        ctx.quadraticCurveTo(sx, sy, sx - 10, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - 10);
        ctx.fill();
    }
    ctx.restore();

    // --- TAMBAHAN [A1]: BULAN TIDUR LUCU ---
    {
        const mX = 1500 - parallax * 0.02, mY = 170;
        // [ADDED / OPTIMIZED] Cache sprite bulan tidur lucu
        const moonSprite = EnvironmentCache.getOrCreate('magic_forest_moon_sprite', () => {
            const off = createOffscreen(600, 600);
            const octx = off.getContext('2d');
            const cx = 300, cy = 300;

            const glow = octx.createRadialGradient(cx, cy, 40, cx, cy, 280);
            glow.addColorStop(0, 'rgba(254,249,195,0.55)');
            glow.addColorStop(1, 'rgba(254,249,195,0)');
            octx.fillStyle = glow;
            octx.beginPath();
            octx.arc(cx, cy, 280, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#FEF9C3';
            octx.beginPath();
            octx.arc(cx, cy, 95, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#FDE68A';
            octx.beginPath();
            octx.arc(cx + 35, cy - 40, 14, 0, Math.PI * 2);
            octx.arc(cx - 45, cy + 30, 10, 0, Math.PI * 2);
            octx.fill();

            octx.strokeStyle = '#B45309';
            octx.lineWidth = 5;
            octx.lineCap = 'round';
            octx.beginPath();
            octx.arc(cx - 30, cy - 5, 12, 0.1 * Math.PI, 0.9 * Math.PI);
            octx.stroke();
            octx.beginPath();
            octx.arc(cx + 30, cy - 5, 12, 0.1 * Math.PI, 0.9 * Math.PI);
            octx.stroke();
            octx.beginPath();
            octx.arc(cx, cy + 18, 14, 0.15 * Math.PI, 0.85 * Math.PI);
            octx.stroke();

            octx.fillStyle = 'rgba(251,113,133,0.55)';
            octx.beginPath();
            octx.arc(cx - 52, cy + 15, 11, 0, Math.PI * 2);
            octx.arc(cx + 52, cy + 15, 11, 0, Math.PI * 2);
            octx.fill();

            return off;
        });

        if (moonSprite) {
            ctx.drawImage(moonSprite, mX - 300, mY - 300);
        }
    }

    // --- TAMBAHAN [A2]: AWAN KERTAS BERGERAK ---
    // [ADDED / OPTIMIZED] Cache 2 variasi sprite awan agar tidak loop path + shadowBlur tiap frame
    const cloudSprites = [0, 1].map((idx) =>
        EnvironmentCache.getOrCreate(`magic_forest_cloud_${idx}`, () => {
            const off = createOffscreen(260, 140);
            const octx = off.getContext('2d');
            octx.fillStyle = idx === 0 ? '#F5D0FE' : '#FBCFE8';
            [[80, 70, 38], [125, 56, 48], [175, 70, 38], [128, 84, 40]].forEach(([x, y, r]) => {
                octx.beginPath();
                octx.arc(x, y, r, 0, Math.PI * 2);
                octx.fill();
            });
            return off;
        })
    );

    for (let c = 0; c < 4; c++) {
        const cw = CANVAS_W + 500;
        const cx = ((c * 520 + t * 12 - parallax * 0.04) % cw + cw) % cw - 250;
        const cy = 120 + (c % 2) * 90 + Math.sin(t * 0.6 + c) * 6;
        const s = 0.9 + (c % 3) * 0.2;
        const sprite = cloudSprites[c % 2];
        if (sprite) {
            ctx.drawImage(sprite, cx - 125 * s, cy - 70 * s, 260 * s, 140 * s);
        }
    }

    // --- LAYER 3: POHON LUCU (BACKGROUND, MIDGROUND & FOREGROUND) ---
    // [ADDED / OPTIMIZED] Cache tiap tipe pohon menjadi sprite agar sway tinggal menggeser X saja (tanpa shadowBlur tiap frame)
    function getCuteTreeSprite(key, scale, baseColor, leafColor1, leafColor2) {
        return EnvironmentCache.getOrCreate(key, () => {
            const pad = Math.ceil(160 * scale);
            const w = pad * 2;
            const h = Math.ceil(260 * scale) + pad;
            const off = createOffscreen(w, h);
            const octx = off.getContext('2d');
            const ox = pad;
            const oy = h - pad;

            octx.fillStyle = baseColor;
            octx.beginPath();
            octx.moveTo(ox - 20 * scale, oy);
            octx.quadraticCurveTo(ox - 10 * scale, oy - 100 * scale, ox, oy - 150 * scale);
            octx.quadraticCurveTo(ox + 10 * scale, oy - 100 * scale, ox + 20 * scale, oy);
            octx.fill();

            octx.beginPath();
            octx.moveTo(ox - 10 * scale, oy - 80 * scale);
            octx.quadraticCurveTo(ox - 40 * scale, oy - 110 * scale, ox - 60 * scale, oy - 130 * scale);
            octx.lineTo(ox - 50 * scale, oy - 140 * scale);
            octx.quadraticCurveTo(ox - 30 * scale, oy - 120 * scale, ox - 5 * scale, oy - 90 * scale);
            octx.fill();

            octx.beginPath();
            octx.moveTo(ox + 10 * scale, oy - 100 * scale);
            octx.quadraticCurveTo(ox + 40 * scale, oy - 120 * scale, ox + 60 * scale, oy - 160 * scale);
            octx.lineTo(ox + 50 * scale, oy - 170 * scale);
            octx.quadraticCurveTo(ox + 30 * scale, oy - 130 * scale, ox + 5 * scale, oy - 110 * scale);
            octx.fill();

            octx.fillStyle = leafColor1;
            octx.beginPath();
            octx.arc(ox, oy - 160 * scale, 65 * scale, 0, Math.PI * 2);
            octx.arc(ox - 55 * scale, oy - 130 * scale, 45 * scale, 0, Math.PI * 2);
            octx.arc(ox + 55 * scale, oy - 140 * scale, 50 * scale, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = leafColor2;
            octx.beginPath();
            octx.arc(ox - 25 * scale, oy - 180 * scale, 45 * scale, 0, Math.PI * 2);
            octx.arc(ox + 30 * scale, oy - 190 * scale, 50 * scale, 0, Math.PI * 2);
            octx.arc(ox, oy - 150 * scale, 55 * scale, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#FDE047';
            octx.beginPath();
            octx.arc(ox - 35 * scale, oy - 110 * scale, 8 * scale, 0, Math.PI * 2);
            octx.arc(ox + 45 * scale, oy - 100 * scale, 10 * scale, 0, Math.PI * 2);
            octx.arc(ox + 15 * scale, oy - 130 * scale, 7 * scale, 0, Math.PI * 2);
            octx.fill();

            return { off, ox, oy };
        });
    }

    function drawCuteTree(tx, ty, scale, baseColor, leafColor1, leafColor2, swayOffset) {
        const sway = Math.sin(t * 2 + swayOffset) * 8;
        const key = `tree_${scale}_${baseColor}_${leafColor1}_${leafColor2}`;
        const sprite = getCuteTreeSprite(key, scale, baseColor, leafColor1, leafColor2);
        if (sprite) {
            ctx.drawImage(sprite.off, tx + sway - sprite.ox, ty - sprite.oy);
        }
    }

    // 1. POHON LATAR BELAKANG
    drawCuteTree(350 - parallax * 0.15, 780, 0.6, '#4C1D95', '#7E22CE', '#A855F7', 0.5);
    drawCuteTree(650 - parallax * 0.15, 770, 0.7, '#831843', '#BE185D', '#F472B6', 1.2);
    drawCuteTree(950 - parallax * 0.15, 790, 0.65, '#0F766E', '#0D9488', '#14B8A6', 2.8);
    drawCuteTree(1250 - parallax * 0.15, 780, 0.75, '#064E3B', '#047857', '#10B981', 3.5);

    // 2. POHON TENGAH
    drawCuteTree(150 - parallax * 0.3, 850, 1.1, '#9D174D', '#D946EF', '#F0ABFC', 4.0);
    drawCuteTree(550 - parallax * 0.28, 820, 0.9, '#065F46', '#059669', '#34D399', 5.0);
    drawCuteTree(800 - parallax * 0.3, 880, 1.0, '#0F766E', '#06B6D4', '#67E8F9', 1.5);
    drawCuteTree(1050 - parallax * 0.25, 810, 0.85, '#4C1D95', '#6D28D9', '#A78BFA', 6.5);
    drawCuteTree(1250 - parallax * 0.3, 860, 1.05, '#831843', '#EC4899', '#FBCFE8', 7.2);

    // 3. POHON LATAR DEPAN
    drawCuteTree(-150 - parallax * 0.6, 1050, 1.6, '#831843', '#BE185D', '#F472B6', 8.0);
    drawCuteTree(2000 - parallax * 0.6, 1080, 1.7, '#064E3B', '#047857', '#10B981', 9.1);

    // --- TAMBAHAN [B1]: SINAR BULAN (GOD RAYS) ---
    ctx.save();
    ctx.globalAlpha = 0.10 + Math.sin(t * 0.8) * 0.03;
    for (let r = 0; r < 5; r++) {
        const baseX = 1500 - parallax * 0.02;
        const gx = baseX - 420 + r * 180;
        const g = ctx.createLinearGradient(baseX, 200, gx, 950);
        g.addColorStop(0, '#FEF9C3');
        g.addColorStop(1, 'rgba(254,249,195,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(baseX - 25, 220);
        ctx.lineTo(baseX + 25, 220);
        ctx.lineTo(gx + 70, 950);
        ctx.lineTo(gx - 70, 950);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();

    // --- TAMBAHAN [B2]: BURUNG HANTU LUCU ---
    // [ADDED / OPTIMIZED] Cache 2 state burung hantu (mata terbuka & berkedip)
    function getOwlSprite(isBlink) {
        return EnvironmentCache.getOrCreate(`magic_forest_owl_${isBlink ? 'blink' : 'open'}`, () => {
            const off = createOffscreen(160, 180);
            const octx = off.getContext('2d');
            const ox = 80, oy = 95;

            octx.fillStyle = '#92400E';
            octx.beginPath();
            octx.ellipse(ox, oy, 38, 48, 0, 0, Math.PI * 2);
            octx.fill();
            octx.beginPath();
            octx.moveTo(ox - 34, oy - 30);
            octx.lineTo(ox - 30, oy - 62);
            octx.lineTo(ox - 10, oy - 42);
            octx.fill();
            octx.beginPath();
            octx.moveTo(ox + 34, oy - 30);
            octx.lineTo(ox + 30, oy - 62);
            octx.lineTo(ox + 10, oy - 42);
            octx.fill();

            octx.fillStyle = '#FDE68A';
            octx.beginPath();
            octx.ellipse(ox, oy + 14, 24, 30, 0, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#FFFFFF';
            octx.beginPath();
            octx.arc(ox - 17, oy - 16, 15, 0, Math.PI * 2);
            octx.arc(ox + 17, oy - 16, 15, 0, Math.PI * 2);
            octx.fill();

            if (isBlink) {
                octx.strokeStyle = '#451A03';
                octx.lineWidth = 4;
                octx.lineCap = 'round';
                octx.beginPath();
                octx.moveTo(ox - 26, oy - 16);
                octx.lineTo(ox - 8, oy - 16);
                octx.moveTo(ox + 8, oy - 16);
                octx.lineTo(ox + 26, oy - 16);
                octx.stroke();
            } else {
                octx.fillStyle = '#1E1B4B';
                octx.beginPath();
                octx.arc(ox - 17, oy - 16, 8, 0, Math.PI * 2);
                octx.arc(ox + 17, oy - 16, 8, 0, Math.PI * 2);
                octx.fill();

                octx.fillStyle = '#FFFFFF';
                octx.beginPath();
                octx.arc(ox - 14, oy - 19, 3, 0, Math.PI * 2);
                octx.arc(ox + 20, oy - 19, 3, 0, Math.PI * 2);
                octx.fill();
            }

            octx.fillStyle = '#F97316';
            octx.beginPath();
            octx.moveTo(ox - 7, oy - 4);
            octx.lineTo(ox + 7, oy - 4);
            octx.lineTo(ox, oy + 9);
            octx.fill();

            return { off, ox, oy };
        });
    }

    function drawOwl(ox, oy, s) {
        const blink = Math.sin(t * 0.9) > 0.96;
        const tilt = Math.sin(t * 1.2) * 0.08;
        const sprite = getOwlSprite(blink);
        if (sprite) {
            ctx.save();
            ctx.translate(ox, oy);
            ctx.rotate(tilt);
            ctx.scale(s, s);
            ctx.drawImage(sprite.off, -sprite.ox, -sprite.oy);
            ctx.restore();
        }
    }
    drawOwl(640 - parallax * 0.2, 640, 0.9);

    // --- LAYER 4: BUKIT RUMPUT DEPAN ---
    ctx.save();
    ctx.fillStyle = '#065F46';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 500);
    ctx.lineTo(-500, 880);
    ctx.quadraticCurveTo(300, 820 + Math.sin(t) * 5, 700, 900);
    ctx.quadraticCurveTo(1200, 800 + Math.cos(t) * 5, 2000, 880);
    ctx.lineTo(2000, CANVAS_H + 500);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#059669';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 500);
    ctx.lineTo(-500, 950);
    ctx.quadraticCurveTo(400, 880 + Math.sin(t * 1.2) * 8, 900, 980);
    ctx.quadraticCurveTo(1400, 920 + Math.cos(t * 1.2) * 8, 2000, 950);
    ctx.lineTo(2000, CANVAS_H + 500);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // --- JAMUR AJAIB UTAMA [FIX E1: Wrap coordinate] ---
    // [ADDED / OPTIMIZED] Cache 2 sprite jamur (merah & biru) tanpa shadowBlur 30 tiap frame
    const mushroomSprites = [0, 1].map((idx) =>
        EnvironmentCache.getOrCreate(`magic_forest_mushroom_${idx}`, () => {
            const off = createOffscreen(180, 210);
            const octx = off.getContext('2d');
            const mx = 90, my = 185;

            octx.fillStyle = '#FEF3C7';
            octx.beginPath();
            octx.moveTo(mx - 15, my);
            octx.quadraticCurveTo(mx - 10, my - 40, mx - 20, my - 70);
            octx.lineTo(mx + 20, my - 70);
            octx.quadraticCurveTo(mx + 10, my - 40, mx + 15, my);
            octx.fill();

            octx.fillStyle = idx === 0 ? '#E11D48' : '#0284C7';
            octx.beginPath();
            octx.moveTo(mx - 70, my - 60);
            octx.quadraticCurveTo(mx, my - 170, mx + 70, my - 60);
            octx.quadraticCurveTo(mx, my - 40, mx - 70, my - 60);
            octx.fill();

            octx.fillStyle = idx === 0 ? '#FB7185' : '#38BDF8';
            octx.beginPath();
            octx.moveTo(mx - 45, my - 70);
            octx.quadraticCurveTo(mx, my - 140, mx + 25, my - 80);
            octx.quadraticCurveTo(mx - 10, my - 60, mx - 45, my - 70);
            octx.fill();

            octx.fillStyle = '#FFFFFF';
            octx.beginPath();
            octx.arc(mx - 30, my - 80, 8, 0, Math.PI * 2);
            octx.arc(mx + 25, my - 95, 12, 0, Math.PI * 2);
            octx.arc(mx + 5, my - 65, 6, 0, Math.PI * 2);
            octx.fill();

            return { off, mx, my };
        })
    );

    const mw = CANVAS_W + 300;
    for (let m = 0; m < 5; m++) {
        const mx = (((200 + m * 400 - parallax * 0.8) % mw) + mw) % mw - 150;
        const my = 980 + (m % 2) * 30 + Math.sin(t * 3 + m) * 5;
        const sprite = mushroomSprites[m % 2];
        if (sprite) {
            ctx.drawImage(sprite.off, mx - sprite.mx, my - sprite.my);
        }
    }

    // --- TAMBAHAN [C1]: BUNGA & RUMPUT KERTAS ---
    // [ADDED / OPTIMIZED] Cache 4 warna kepala bunga agar tidak menggambar 5 kelopak + shadow tiap frame
    const flowerHeadSprites = ['#FBCFE8', '#FDE047', '#C4B5FD', '#7DD3FC'].map((col, idx) =>
        EnvironmentCache.getOrCreate(`magic_forest_flower_${idx}`, () => {
            const off = createOffscreen(48, 48);
            const octx = off.getContext('2d');
            const fx = 24, fy = 24;
            octx.fillStyle = col;
            for (let pt = 0; pt < 5; pt++) {
                const a = (pt / 5) * Math.PI * 2;
                octx.beginPath();
                octx.arc(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 8, 0, Math.PI * 2);
                octx.fill();
            }
            octx.fillStyle = '#F59E0B';
            octx.beginPath();
            octx.arc(fx, fy, 6, 0, Math.PI * 2);
            octx.fill();
            return off;
        })
    );

    ctx.save();
    ctx.strokeStyle = '#047857';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let f = 0; f < 18; f++) {
        const fw = CANVAS_W + 200;
        const fx = ((f * 113 - parallax * 0.9) % fw + fw) % fw - 100;
        const fy = 1000 + (f % 3) * 28;
        const sw = Math.sin(t * 2 + f) * 4;

        ctx.beginPath();
        ctx.moveTo(fx, fy + 40);
        ctx.quadraticCurveTo(fx + sw, fy + 15, fx + sw, fy);
        ctx.stroke();

        const head = flowerHeadSprites[f % 4];
        if (head) {
            ctx.drawImage(head, fx + sw - 24, fy - 24);
        }
    }
    ctx.restore();

    // --- TAMBAHAN [C2]: KUPU-KUPU BERKEPAK ---
    for (let b = 0; b < 4; b++) {
        const bw = CANVAS_W + 300;
        const bx = ((b * 480 + t * 40 - parallax * 0.3) % bw + bw) % bw - 150;
        const by = 420 + b * 70 + Math.sin(t * 2 + b * 2) * 40;
        const flap = Math.abs(Math.sin(t * 9 + b));
        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = b % 2 === 0 ? '#F472B6' : '#38BDF8';
        ctx.beginPath();
        ctx.ellipse(-14 * flap, -6, 16 * flap + 2, 20, -0.4, 0, Math.PI * 2);
        ctx.ellipse(14 * flap, -6, 16 * flap + 2, 20, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4C1D95';
        ctx.fillRect(-2, -16, 4, 26);
        ctx.restore();
    }

    // --- LAYER 5: KUNANG-KUNANG (Fireflies) ---
    // [ADDED / OPTIMIZED] Cache 2 sprite kunang-kunang (kuning & pink) tanpa shadowBlur 40x per frame
    const fireflySprites = ['#FEF08A', '#FBCFE8'].map((col, idx) =>
        EnvironmentCache.getOrCreate(`magic_forest_firefly_${idx}`, () => {
            const off = createOffscreen(44, 44);
            const octx = off.getContext('2d');
            const grad = octx.createRadialGradient(22, 22, 1, 22, 22, 18);
            grad.addColorStop(0, col);
            grad.addColorStop(0.5, 'rgba(253, 224, 71, 0.45)');
            grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
            octx.fillStyle = grad;
            octx.beginPath();
            octx.arc(22, 22, 18, 0, Math.PI * 2);
            octx.fill();
            return off;
        })
    );

    for (let k = 0; k < 40; k++) {
        const kx = ((k * 173 + Math.sin(t * 1.2 + k) * 80 - parallax * 0.1) % (CANVAS_W + 300) + (CANVAS_W + 300)) % (CANVAS_W + 300) - 150;
        const ky = 200 + ((k * 97 + Math.cos(t * 1.8 + k) * 40 + t * 20) % 750);
        const pulseScale = 0.75 + Math.sin(t * 8 + k) * 0.35;
        const sprite = fireflySprites[k % 3 === 0 ? 1 : 0];
        if (sprite) {
            const sz = 44 * pulseScale;
            ctx.drawImage(sprite, kx - sz / 2, ky - sz / 2, sz, sz);
        }
    }
              } else if (sceneName === 'underwater') {
    // =====================================================================
    // 12. BAWAH LAUT PAPERCUT (Versi Lengkap - Optimized)
    // =====================================================================

    // [ADDED / OPTIMIZED] Helper offscreen canvas untuk cache layer/sprite
    const createUnderwaterOffscreen = (w, h) => {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(w));
        c.height = Math.max(1, Math.ceil(h));
        return c;
    };

    // [ADDED / OPTIMIZED] Cache 1: Gradien laut + siluet batu karang jauh
    const pDeep = Math.round(parallax * 0.05);
    const deepBgLayer = EnvironmentCache.getOrCreate(
        `underwater_deep_bg_${CANVAS_W}_${CANVAS_H}_${pDeep}`,
        () => {
            const off = createUnderwaterOffscreen(CANVAS_W, CANVAS_H);
            const octx = off.getContext('2d');

            const g = octx.createLinearGradient(0, 0, 0, CANVAS_H);
            g.addColorStop(0, '#06B6D4');
            g.addColorStop(0.6, '#0284C7');
            g.addColorStop(1, '#1E3A8A');
            octx.fillStyle = g;
            octx.fillRect(0, 0, CANVAS_W, CANVAS_H);

            octx.fillStyle = 'rgba(30, 58, 138, 0.55)';
            for (let k = 0; k < 6; k++) {
                const kx = k * 360 - 80 - pDeep;
                octx.beginPath();
                octx.moveTo(kx, 830);
                octx.quadraticCurveTo(kx + 60, 640 - (k % 3) * 50, kx + 120, 830);
                octx.fill();
            }

            return off;
        }
    );
    if (deepBgLayer) {
        ctx.drawImage(deepBgLayer, 0, 0);
    }

    // 2. PERMUKAAN AIR (pita terang bergelombang di atas)
    ctx.save();
    ctx.fillStyle = 'rgba(165, 243, 252, 0.45)';
    ctx.beginPath();
    ctx.moveTo(-100, 0);
    for (let x = -100; x <= CANVAS_W + 100; x += 60) {
        ctx.lineTo(x, 40 + Math.sin(x * 0.012 + t * 1.5) * 14);
    }
    ctx.lineTo(CANVAS_W + 100, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.moveTo(-100, 0);
    for (let x = -100; x <= CANVAS_W + 100; x += 60) {
        ctx.lineTo(x, 20 + Math.sin(x * 0.015 + t * 2 + 1) * 9);
    }
    ctx.lineTo(CANVAS_W + 100, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. SINAR MATAHARI menembus air
    // [ADDED / OPTIMIZED] Cache 1 berkas sinar matahari agar tidak createLinearGradient 7x tiap frame
    const raySprite = EnvironmentCache.getOrCreate('underwater_sun_ray', () => {
        const off = createUnderwaterOffscreen(420, 850);
        const octx = off.getContext('2d');
        const rg = octx.createLinearGradient(260, 0, 120, 850);
        rg.addColorStop(0, 'rgba(255,255,255,0.13)');
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        octx.fillStyle = rg;
        octx.beginPath();
        octx.moveTo(210, 0);
        octx.lineTo(310, 0);
        octx.lineTo(140, 850);
        octx.lineTo(-60, 850);
        octx.closePath();
        octx.fill();
        return off;
    });

    if (raySprite) {
        for (let r = 0; r < 7; r++) {
            const topX = r * 300 - 100 + Math.sin(t * 0.6 + r) * 30 - parallax * 0.05;
            ctx.drawImage(raySprite, topX - 260, 0);
        }
    }

    // 4B. KAWANAN IKAN SAMAR
    ctx.save();
    ctx.fillStyle = 'rgba(165, 243, 252, 0.35)';
    for (let s = 0; s < 8; s++) {
        const sw = CANVAS_W + 200;
        const sx = ((t * 40 + s * 70 - parallax * 0.05) % sw + sw) % sw - 100;
        const sy = 430 + Math.sin(t * 2 + s) * 20 + (s % 3) * 25;
        ctx.beginPath();
        ctx.ellipse(sx, sy, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(sx - 12, sy);
        ctx.lineTo(sx - 22, sy - 7);
        ctx.lineTo(sx - 22, sy + 7);
        ctx.fill();
    }
    ctx.restore();

    // 5. GELEMBUNG UDARA NAIK (berkilau)
    // [ADDED / OPTIMIZED] Cache 4 ukuran gelembung agar tidak loop path berkilau 24x tiap frame
    const bubbleSprites = [0, 1, 2, 3].map((idx) =>
        EnvironmentCache.getOrCreate(`underwater_bubble_${idx}`, () => {
            const br = 10 + idx * 7;
            const pad = 6;
            const sz = (br + pad) * 2;
            const off = createUnderwaterOffscreen(sz, sz);
            const octx = off.getContext('2d');
            const cx = sz / 2, cy = sz / 2;

            octx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
            octx.lineWidth = 3;
            octx.beginPath();
            octx.arc(cx, cy, br, 0, Math.PI * 2);
            octx.stroke();

            octx.fillStyle = 'rgba(255,255,255,0.5)';
            octx.beginPath();
            octx.arc(cx - br * 0.35, cy - br * 0.35, br * 0.2, 0, Math.PI * 2);
            octx.fill();

            return { off, half: sz / 2 };
        })
    );

    for (let b = 0; b < 24; b++) {
        const by = CANVAS_H - (((t * 110 + b * 85) % (CANVAS_H + 120)));
        const bx = ((b * 197 + Math.sin(t * 2 + b) * (20 + by * 0.02)) % (CANVAS_W + 200) + (CANVAS_W + 200)) % (CANVAS_W + 200) - 100;
        const sprite = bubbleSprites[b % 4];
        if (sprite) {
            ctx.drawImage(sprite.off, bx - sprite.half, by - sprite.half);
        }
    }

    // 6. IKAN LUCU
    // [ADDED / OPTIMIZED] Cache badan ikan tanpa shadowBlur; ekor tetap mengibas halus
    const fishColors = ['#FB923C', '#FACC15', '#F472B6', '#4ADE80', '#38BDF8'];
    const finColors = ['#EA580C', '#CA8A04', '#DB2777', '#16A34A', '#0284C7'];

    function getFishBodySprite(idx) {
        return EnvironmentCache.getOrCreate(`underwater_fish_body_${idx}`, () => {
            const off = createUnderwaterOffscreen(120, 90);
            const octx = off.getContext('2d');
            const fx = 55, fy = 48;
            const color = fishColors[idx];
            const finColor = finColors[idx];

            octx.fillStyle = finColor;
            octx.beginPath();
            octx.moveTo(fx - 10, fy - 15);
            octx.quadraticCurveTo(fx + 5, fy - 38, fx + 18, fy - 14);
            octx.fill();

            octx.fillStyle = color;
            octx.beginPath();
            octx.ellipse(fx, fy, 34, 20, 0, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = 'rgba(255,255,255,0.55)';
            octx.beginPath();
            octx.ellipse(fx - 6, fy, 5, 17, 0, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#FFFFFF';
            octx.beginPath();
            octx.arc(fx + 18, fy - 5, 7, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#0F172A';
            octx.beginPath();
            octx.arc(fx + 20, fy - 5, 3.5, 0, Math.PI * 2);
            octx.fill();

            octx.strokeStyle = '#0F172A';
            octx.lineWidth = 2;
            octx.lineCap = 'round';
            octx.beginPath();
            octx.arc(fx + 24, fy + 5, 6, 0.1 * Math.PI, 0.6 * Math.PI);
            octx.stroke();

            return { off, fx, fy };
        });
    }

    function drawFish(fx, fy, s, finColor, phase, idx) {
        const wag = Math.sin(t * 9 + phase) * 6 * s;
        ctx.save();
        ctx.fillStyle = finColor;
        ctx.beginPath();
        ctx.moveTo(fx - 26 * s, fy);
        ctx.lineTo(fx - 50 * s, fy - 18 * s + wag);
        ctx.lineTo(fx - 50 * s, fy + 18 * s + wag);
        ctx.closePath();
        ctx.fill();

        const body = getFishBodySprite(idx);
        if (body) {
            ctx.drawImage(body.off, fx - body.fx * s, fy - body.fy * s, 120 * s, 90 * s);
        }
        ctx.restore();
    }

    for (let fi = 0; fi < 5; fi++) {
        const fw = CANVAS_W + 300;
        const fx = ((t * (160 + fi * 25) + fi * 420 - parallax * 0.3) % fw + fw) % fw - 150;
        const fy = 220 + fi * 95 + Math.sin(t * 4 + fi) * 18;
        drawFish(fx, fy, 1.0 + (fi % 2) * 0.25, finColors[fi], fi, fi);
    }

    // 7. UBUR-UBUR BERCAHAYA
    // [ADDED / OPTIMIZED] Cache kepala & mata ubur-ubur tanpa shadowBlur 30 tiap frame
    function getJellyCapSprite(idx, color) {
        return EnvironmentCache.getOrCreate(`underwater_jelly_cap_${idx}`, () => {
            const off = createUnderwaterOffscreen(140, 100);
            const octx = off.getContext('2d');
            const cx = 70, cy = 65;

            octx.globalAlpha = 0.9;
            octx.fillStyle = color;
            octx.beginPath();
            octx.arc(cx, cy, 50, Math.PI, 0);
            octx.quadraticCurveTo(cx, cy + 14, cx - 50, cy);
            octx.fill();

            octx.globalAlpha = 1;
            octx.fillStyle = '#FFFFFF';
            octx.beginPath();
            octx.arc(cx - 16, cy - 14, 7, 0, Math.PI * 2);
            octx.arc(cx + 16, cy - 14, 7, 0, Math.PI * 2);
            octx.fill();

            octx.fillStyle = '#1E1B4B';
            octx.beginPath();
            octx.arc(cx - 15, cy - 13, 3.5, 0, Math.PI * 2);
            octx.arc(cx + 17, cy - 13, 3.5, 0, Math.PI * 2);
            octx.fill();

            return { off, cx, cy };
        });
    }

    function drawJelly(jx, jy, s, color, ph, idx) {
        const bob = Math.sin(t * 1.6 + ph) * 25;
        const pulse = 1 + Math.sin(t * 3 + ph) * 0.06;
        ctx.save();
        ctx.translate(jx, jy + bob);
        ctx.scale(s, s * pulse);

        ctx.strokeStyle = color;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.globalAlpha = 0.8;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 15, 0);
            for (let y = 15; y <= 90; y += 15) {
                ctx.lineTo(i * 15 + Math.sin(t * 3 + y * 0.1 + i + ph) * 7, y);
            }
            ctx.stroke();
        }

        const cap = getJellyCapSprite(idx, color);
        if (cap) {
            ctx.drawImage(cap.off, -cap.cx, -cap.cy);
        }
        ctx.restore();
    }

    drawJelly(1500 - parallax * 0.2, 280, 1.0, '#F0ABFC', 0, 0);
    drawJelly(300 - parallax * 0.2, 420, 0.7, '#A5B4FC', 2, 1);

    // 8. PENYU BERENANG PELAN
    // [ADDED / OPTIMIZED] Cache tempurung + kepala penyu; sirip depan tetap mengepak
    const turtleShellSprite = EnvironmentCache.getOrCreate('underwater_turtle_shell', () => {
        const off = createUnderwaterOffscreen(240, 120);
        const octx = off.getContext('2d');
        const tx = 110, ty = 60;

        octx.fillStyle = '#86EFAC';
        octx.beginPath();
        octx.ellipse(tx - 50, ty - 22, 22, 10, 0.5, 0, Math.PI * 2);
        octx.ellipse(tx - 50, ty + 22, 22, 10, -0.5, 0, Math.PI * 2);
        octx.arc(tx + 78, ty - 4, 22, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#16A34A';
        octx.beginPath();
        octx.ellipse(tx, ty, 65, 44, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#4ADE80';
        [[-25, 0], [10, -14], [10, 14], [38, 0]].forEach(([px, py]) => {
            octx.beginPath();
            octx.arc(tx + px, ty + py, 13, 0, Math.PI * 2);
            octx.fill();
        });

        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.arc(tx + 86, ty - 10, 6, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#0F172A';
        octx.beginPath();
        octx.arc(tx + 88, ty - 10, 3, 0, Math.PI * 2);
        octx.fill();

        octx.strokeStyle = '#0F172A';
        octx.lineWidth = 2.5;
        octx.lineCap = 'round';
        octx.beginPath();
        octx.arc(tx + 88, ty, 8, 0.1 * Math.PI, 0.6 * Math.PI);
        octx.stroke();

        return { off, tx, ty };
    });

    {
        const tw = CANVAS_W + 500;
        const tx = ((t * 55 + 200 - parallax * 0.15) % tw + tw) % tw - 250;
        const ty = 560 + Math.sin(t * 1.2) * 20;
        const flap = Math.sin(t * 3) * 0.45;
        ctx.save();
        ctx.translate(tx, ty);

        ctx.fillStyle = '#86EFAC';
        ctx.save();
        ctx.rotate(-0.5 + flap);
        ctx.beginPath();
        ctx.ellipse(25, -30, 42, 14, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.rotate(0.5 - flap);
        ctx.beginPath();
        ctx.ellipse(25, 30, 42, 14, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (turtleShellSprite) {
            ctx.drawImage(turtleShellSprite.off, -turtleShellSprite.tx, -turtleShellSprite.ty);
        }
        ctx.restore();
    }

    // 9. PASIR BERBUKIT 2 LAPIS
    // [ADDED / OPTIMIZED] Cache 2 lapis pasir dasar laut tanpa shadowBlur tiap frame
    const sandLayer = EnvironmentCache.getOrCreate(
        `underwater_sand_${CANVAS_W}_${CANVAS_H}`,
        () => {
            const off = createUnderwaterOffscreen(CANVAS_W + 1000, CANVAS_H + 500);
            const octx = off.getContext('2d');
            octx.translate(500, 0);

            octx.fillStyle = '#FCD34D';
            octx.beginPath();
            octx.moveTo(-500, CANVAS_H + 500);
            octx.lineTo(-500, 850);
            octx.quadraticCurveTo(300, 790, 800, 850);
            octx.quadraticCurveTo(1300, 905, 2000, 830);
            octx.lineTo(2000, CANVAS_H + 500);
            octx.closePath();
            octx.fill();

            octx.fillStyle = '#FDE68A';
            octx.beginPath();
            octx.moveTo(-500, CANVAS_H + 500);
            octx.lineTo(-500, 930);
            octx.quadraticCurveTo(400, 880, 900, 950);
            octx.quadraticCurveTo(1500, 1000, 2000, 920);
            octx.lineTo(2000, CANVAS_H + 500);
            octx.closePath();
            octx.fill();

            return off;
        }
    );
    if (sandLayer) {
        ctx.drawImage(sandLayer, -500, 0);
    }

    // 10. RUMPUT LAUT BERGOYANG
    function drawSeaweed(x, baseY, h, color, ph) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        for (let i = 1; i <= 7; i++) {
            ctx.lineTo(x + Math.sin(t * 2 + ph + i * 0.7) * i * 5, baseY - (i * h) / 7);
        }
        ctx.stroke();
        ctx.restore();
    }
    for (let w = 0; w < 9; w++) {
        drawSeaweed(120 + w * 210 - parallax * 0.5, 900, 150 + (w % 3) * 50,
            w % 2 === 0 ? '#16A34A' : '#22C55E', w * 1.3);
    }

    // 11. KARANG BERCABANG + KARANG OTAK
    // [ADDED / OPTIMIZED] Cache karang cabang (depth dikurangi ke 4 agar tidak eksponensial) & karang otak
    function getBranchCoralSprite(key, color) {
        return EnvironmentCache.getOrCreate(key, () => {
            const off = createUnderwaterOffscreen(340, 300);
            const octx = off.getContext('2d');
            const ox = 170, oy = 270;
            octx.strokeStyle = color;
            octx.fillStyle = color;
            octx.lineCap = 'round';

            function branch(x, y, len, ang, depth) {
                if (depth === 0) return;
                const x2 = x + Math.cos(ang) * len;
                const y2 = y + Math.sin(ang) * len;
                octx.lineWidth = depth * 4 + 3;
                octx.beginPath();
                octx.moveTo(x, y);
                octx.lineTo(x2, y2);
                octx.stroke();
                if (depth === 1) {
                    octx.beginPath();
                    octx.arc(x2, y2, 7, 0, Math.PI * 2);
                    octx.fill();
                }
                branch(x2, y2, len * 0.75, ang - 0.5, depth - 1);
                branch(x2, y2, len * 0.75, ang + 0.5, depth - 1);
            }

            branch(ox, oy, 55, -Math.PI / 2, 4);
            return { off, ox, oy };
        });
    }

    function getBrainCoralSprite(idx, color) {
        return EnvironmentCache.getOrCreate(`underwater_brain_coral_${idx}`, () => {
            const off = createUnderwaterOffscreen(140, 90);
            const octx = off.getContext('2d');
            const bx = 70, by = 75;

            octx.fillStyle = color;
            octx.beginPath();
            octx.arc(bx, by, 55, Math.PI, 0);
            octx.fill();

            octx.strokeStyle = 'rgba(255,255,255,0.4)';
            octx.lineWidth = 4;
            octx.lineCap = 'round';
            for (let r = 15; r <= 45; r += 15) {
                octx.beginPath();
                octx.arc(bx, by, r, Math.PI * 1.1, Math.PI * 1.9);
                octx.stroke();
            }

            return { off, bx, by };
        });
    }

    function drawCoral(cx, cy, color, s, ph, keySuffix) {
        const sprite = getBranchCoralSprite(`underwater_coral_${keySuffix}`, color);
        if (sprite) {
            const sway = Math.sin(t * 1.5 + ph) * 0.025;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(sway);
            ctx.scale(s, s);
            ctx.drawImage(sprite.off, -sprite.ox, -sprite.oy);
            ctx.restore();
        }
    }

    function drawBrainCoral(bx, by, color, idx) {
        const sprite = getBrainCoralSprite(idx, color);
        if (sprite) {
            ctx.drawImage(sprite.off, bx - sprite.bx, by - sprite.by);
        }
    }

    drawCoral(260 - parallax * 0.6, 925, '#FB7185', 1.2, 0, 'pink1');
    drawCoral(700 - parallax * 0.6, 940, '#F97316', 1.0, 2, 'orange');
    drawCoral(1250 - parallax * 0.6, 935, '#C084FC', 1.3, 4, 'purple');
    drawCoral(1700 - parallax * 0.6, 930, '#FB7185', 1.0, 6, 'pink2');
    drawBrainCoral(480 - parallax * 0.6, 950, '#F472B6', 0);
    drawBrainCoral(1480 - parallax * 0.6, 955, '#FDBA74', 1);

    // 12. BINTANG LAUT
    // [ADDED / OPTIMIZED] Cache bintang laut tanpa shadowBlur tiap frame
    function getStarfishSprite(idx, color) {
        return EnvironmentCache.getOrCreate(`underwater_starfish_${idx}`, () => {
            const off = createUnderwaterOffscreen(110, 110);
            const octx = off.getContext('2d');
            const sx = 55, sy = 55;

            octx.save();
            octx.translate(sx, sy);
            octx.rotate(0.3);
            octx.fillStyle = color;
            octx.beginPath();
            for (let i = 0; i < 10; i++) {
                const a = -Math.PI / 2 + (i * Math.PI) / 5;
                const r = i % 2 === 0 ? 40 : 17;
                octx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            octx.closePath();
            octx.fill();

            octx.fillStyle = 'rgba(255,255,255,0.6)';
            for (let i = 0; i < 5; i++) {
                const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
                octx.beginPath();
                octx.arc(Math.cos(a) * 20, Math.sin(a) * 20, 3.5, 0, Math.PI * 2);
                octx.fill();
            }
            octx.restore();

            return { off, sx, sy };
        });
    }

    function drawStarfish(sx, sy, s, color, idx) {
        const sprite = getStarfishSprite(idx, color);
        if (sprite) {
            ctx.drawImage(sprite.off, sx - sprite.sx * s, sy - sprite.sy * s, 110 * s, 110 * s);
        }
    }

    drawStarfish(580 - parallax * 0.8, 1005, 1.0, '#FB923C', 0);
    drawStarfish(1330 - parallax * 0.8, 1020, 0.8, '#F43F5E', 1);

    // 13. KEPITING LUCU BERJALAN MENYAMPING
    // [ADDED / OPTIMIZED] Cache badan & mata kepiting; kaki dan capit tetap bergerak
    const crabBodySprite = EnvironmentCache.getOrCreate('underwater_crab_body', () => {
        const off = createUnderwaterOffscreen(120, 110);
        const octx = off.getContext('2d');
        const cx = 60, cy = 65;

        octx.fillStyle = '#EF4444';
        octx.beginPath();
        octx.ellipse(cx, cy, 38, 26, 0, 0, Math.PI * 2);
        octx.fill();

        octx.strokeStyle = '#B91C1C';
        octx.lineWidth = 4;
        octx.beginPath();
        octx.moveTo(cx - 12, cy - 20);
        octx.lineTo(cx - 12, cy - 34);
        octx.moveTo(cx + 12, cy - 20);
        octx.lineTo(cx + 12, cy - 34);
        octx.stroke();

        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.arc(cx - 12, cy - 38, 8, 0, Math.PI * 2);
        octx.arc(cx + 12, cy - 38, 8, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#0F172A';
        octx.beginPath();
        octx.arc(cx - 11, cy - 37, 4, 0, Math.PI * 2);
        octx.arc(cx + 13, cy - 37, 4, 0, Math.PI * 2);
        octx.fill();

        octx.strokeStyle = '#7F1D1D';
        octx.lineWidth = 3;
        octx.beginPath();
        octx.arc(cx, cy + 2, 10, 0.15 * Math.PI, 0.85 * Math.PI);
        octx.stroke();

        return { off, cx, cy };
    });

    {
        const cx = 950 + Math.sin(t * 0.8) * 160 - parallax * 0.8;
        const cy = 1000;
        const step = Math.sin(t * 10) * 4;
        ctx.save();
        ctx.translate(cx, cy);

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        for (let l = 0; l < 3; l++) {
            ctx.beginPath();
            ctx.moveTo(-25, 8 + l * 6);
            ctx.lineTo(-52, 22 + l * 7 + step * (l % 2 ? 1 : -1));
            ctx.moveTo(25, 8 + l * 6);
            ctx.lineTo(52, 22 + l * 7 - step * (l % 2 ? 1 : -1));
            ctx.stroke();
        }

        const lift = Math.sin(t * 4) * 8;
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(-52, -14 + lift, 15, 0, Math.PI * 2);
        ctx.arc(52, -14 - lift, 15, 0, Math.PI * 2);
        ctx.fill();

        if (crabBodySprite) {
            ctx.drawImage(crabBodySprite.off, -crabBodySprite.cx, -crabBodySprite.cy);
        }
        ctx.restore();
    }
                    
              } else if (sceneName === 'apple_orchard') {
    // =====================================================================
    // 13. KEBUN APEL PAPERCUT (Versi Lengkap)
    // Pohon apel rimbun, 5 apel per pohon (bisa dihitung), matahari tersenyum,
    // bukit berlapis, pagar, bunga, keranjang apel, lebah, burung
    // =====================================================================

    // helper: posisi berulang mulus saat parallax bergeser
    const wrapX = (x, span, off) => ((x % span) + span) % span - off;

    // 1. LANGIT
    const sky = ctx.createLinearGradient(0, 0, 0, 810);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(1, '#FEF9C3');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1400);

    // 2. MATAHARI TERSENYUM (sinar berputar pelan)
    {
        const sx = 300 - parallax * 0.02, sy = 170;
        ctx.save();
        const glow = ctx.createRadialGradient(sx, sy, 60, sx, sy, 320);
        glow.addColorStop(0, 'rgba(254,240,138,0.6)');
        glow.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(sx, sy, 320, 0, Math.PI * 2); ctx.fill();

        ctx.translate(sx, sy);
        ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
        ctx.fillStyle = '#FACC15';
        for (let r = 0; r < 14; r++) {
            ctx.save();
            ctx.rotate(r * Math.PI * 2 / 14 + t * 0.15);
            ctx.beginPath();
            ctx.moveTo(-16, -92); ctx.lineTo(0, -150); ctx.lineTo(16, -92);
            ctx.closePath(); ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FDE047';
        ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fill();
        ctx.shadowColor = 'transparent';
        // wajah
        ctx.strokeStyle = '#B45309'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(-30, -10, 12, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(30, -10, 12, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 10, 32, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.fillStyle = 'rgba(251,113,133,0.55)';
        ctx.beginPath(); ctx.arc(-52, 18, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(52, 18, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // 3. AWAN KERTAS
    for (let c = 0; c < 4; c++) {
        const cw = CANVAS_W + 500;
        const cx = wrapX(c * 560 + t * 14 - parallax * 0.04, cw, 250);
        const cy = 110 + (c % 2) * 100 + Math.sin(t * 0.6 + c) * 6;
        const s = 0.9 + (c % 3) * 0.2;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.15)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 8;
        ctx.fillStyle = '#FFFFFF';
        [[0, 0, 38], [45, -14, 48], [95, 0, 38], [48, 14, 40]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
    }

    // 4. BURUNG TERBANG
    ctx.save();
    ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < 3; i++) {
        const bw = CANVAS_W + 300;
        const bx = wrapX(t * 70 + i * 600 - parallax * 0.05, bw, 150);
        const by = 190 + i * 70 + Math.sin(t * 2 + i) * 15;
        const wing = Math.sin(t * 10 + i) * 12;
        ctx.beginPath();
        ctx.moveTo(bx - 22, by + wing);
        ctx.quadraticCurveTo(bx - 10, by - 12, bx, by);
        ctx.quadraticCurveTo(bx + 10, by - 12, bx + 22, by + wing);
        ctx.stroke();
    }
    ctx.restore();

    // 5. BUKIT JAUH (2 lapis) + pohon kecil di kejauhan
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 15; ctx.shadowOffsetY = -6;
    ctx.fillStyle = '#BBF7D0';
    ctx.beginPath();
    ctx.moveTo(-500, 900); ctx.lineTo(-500, 700);
    ctx.bezierCurveTo(100, 560 - parallax * 0.01, 400, 640, 800, 690);
    ctx.bezierCurveTo(1200, 740, 1500, 560, 2000, 680);
    ctx.lineTo(2000, 900); ctx.fill();
    ctx.shadowColor = 'transparent';
    for (let d = 0; d < 9; d++) {
        const dx = wrapX(d * 230 + 60 - parallax * 0.1, CANVAS_W + 300, 150);
        const dy = 690 - Math.abs(Math.sin(d * 1.3)) * 60;
        ctx.fillStyle = '#92400E'; ctx.fillRect(dx - 5, dy, 10, 28);
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath(); ctx.arc(dx, dy - 6, 24, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 15; ctx.shadowOffsetY = -8;
    ctx.fillStyle = '#86EFAC';
    ctx.beginPath();
    ctx.moveTo(-500, 900); ctx.lineTo(-500, 770);
    ctx.bezierCurveTo(200, 700, 600, 800, 1000, 760);
    ctx.bezierCurveTo(1400, 720, 1700, 800, 2000, 740);
    ctx.lineTo(2000, 900); ctx.fill();
    ctx.restore();

    // 6. PAGAR KAYU
    {
        const fSpan = Math.ceil((CANVAS_W + 200) / 70) * 70;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 5;
        ctx.fillStyle = '#FDE68A';
        ctx.fillRect(-500, 738, CANVAS_W + 1000, 12);
        ctx.fillRect(-500, 772, CANVAS_W + 1000, 12);
        ctx.fillStyle = '#FEF3C7';
        for (let i = 0; i < fSpan / 70; i++) {
            const px = wrapX(i * 70 - parallax * 0.5, fSpan, 100);
            ctx.beginPath();
            ctx.moveTo(px - 15, 815); ctx.lineTo(px - 15, 725);
            ctx.lineTo(px, 705); ctx.lineTo(px + 15, 725); ctx.lineTo(px + 15, 815);
            ctx.closePath(); ctx.fill();
        }
        ctx.restore();
    }

    // 7. TANAH DEPAN (tempat pohon berdiri)
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 15; ctx.shadowOffsetY = -8;
    ctx.fillStyle = '#4ADE80';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 500); ctx.lineTo(-500, 815);
    ctx.quadraticCurveTo(300, 790 + Math.sin(t) * 3, 800, 820);
    ctx.quadraticCurveTo(1300, 850 + Math.cos(t) * 3, 2000, 810);
    ctx.lineTo(2000, CANVAS_H + 500); ctx.fill();
    ctx.restore();

    // 8. POHON APEL (rimbun, batang melengkung, 5 apel per pohon)
    function drawApple(ax, ay, r) {
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 4;
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(ax - r * 0.35, ay, r * 0.75, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ax + r * 0.35, ay, r * 0.75, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(ax, ay + r * 0.1, r * 0.8, 0, Math.PI * 2); ctx.fill();
        ctx.shadowColor = 'transparent';
        // sorot cahaya
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.ellipse(ax - r * 0.4, ay - r * 0.25, r * 0.2, r * 0.32, -0.5, 0, Math.PI * 2); ctx.fill();
        // tangkai
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(ax, ay - r * 0.55); ctx.quadraticCurveTo(ax + 2, ay - r * 1.0, ax + 6, ay - r * 1.15); ctx.stroke();
        // daun
        ctx.fillStyle = '#16A34A';
        ctx.beginPath(); ctx.ellipse(ax + r * 0.5, ay - r * 0.95, r * 0.45, r * 0.2, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function drawAppleTree(tx, ph) {
        const sway = Math.sin(t * 1.5 + ph) * 6;
        const baseY = 845;

        // bayangan di tanah
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.beginPath(); ctx.ellipse(tx + 30, baseY + 8, 150, 24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 15; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 10;

        // batang melengkung
        ctx.fillStyle = '#92400E';
        ctx.beginPath();
        ctx.moveTo(tx - 34, baseY);
        ctx.quadraticCurveTo(tx - 18, 650, tx - 20 + sway * 0.3, 480);
        ctx.lineTo(tx + 20 + sway * 0.3, 480);
        ctx.quadraticCurveTo(tx + 18, 650, tx + 34, baseY);
        ctx.closePath(); ctx.fill();

        // ranting kiri & kanan
        ctx.beginPath();
        ctx.moveTo(tx - 8, 570);
        ctx.quadraticCurveTo(tx - 60, 530, tx - 95 + sway * 0.5, 470);
        ctx.lineTo(tx - 80 + sway * 0.5, 455);
        ctx.quadraticCurveTo(tx - 48, 510, tx + 4, 545);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(tx + 8, 590);
        ctx.quadraticCurveTo(tx + 60, 550, tx + 98 + sway * 0.5, 480);
        ctx.lineTo(tx + 82 + sway * 0.5, 466);
        ctx.quadraticCurveTo(tx + 48, 525, tx - 4, 560);
        ctx.fill();

        // daun belakang (gelap)
        ctx.fillStyle = '#15803D';
        [[0, 400, 120], [-90, 445, 80], [90, 440, 85], [-50, 340, 72], [55, 335, 76]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(tx + dx + sway, dy, r, 0, Math.PI * 2); ctx.fill();
        });
        // daun depan (terang)
        ctx.fillStyle = '#22C55E';
        [[-45, 415, 82], [45, 405, 86], [0, 350, 76], [-85, 380, 55], [88, 375, 58]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(tx + dx + sway, dy, r, 0, Math.PI * 2); ctx.fill();
        });
        // sorot daun
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#4ADE80';
        [[-60, 360, 28], [30, 330, 24], [75, 380, 20]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(tx + dx + sway, dy, r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();

        // 5 apel yang berayun
        const apples = [[-75, 395], [-25, 345], [38, 372], [80, 420], [-5, 430]];
        apples.forEach(([dx, dy], i) => {
            const ax = tx + dx + sway + Math.sin(t * 3.5 + i + ph) * 3;
            const ay = dy + Math.sin(t * 3.5 + i + ph) * 5;
            drawApple(ax, ay, 20);
        });
    }

    {
        const span = Math.ceil((CANVAS_W + 420) / 390) * 390;
        for (let tr = 0; tr < span / 390; tr++) {
            const tx = wrapX(180 + tr * 390 - parallax * 0.4, span, 210);
            drawAppleTree(tx, tr * 1.7);
        }
    }

    // 9. TANAH DEPAN PALING DEPAN (lebih gelap) + rumput
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = -12;
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 500); ctx.lineTo(-500, 940);
    ctx.quadraticCurveTo(400, 905 + Math.sin(t * 1.2) * 4, 900, 945);
    ctx.quadraticCurveTo(1450, 985 + Math.cos(t * 1.2) * 4, 2000, 930);
    ctx.lineTo(2000, CANVAS_H + 500); ctx.fill();
    ctx.restore();

    // helai rumput di tepi bukit depan
    ctx.save();
    ctx.fillStyle = '#16A34A';
    for (let i = 0; i < 60; i++) {
        const gx = wrapX(i * 34 - parallax * 0.9, CANVAS_W + 100, 50);
        const gy = 945 + Math.sin(gx * 0.004) * 8;
        const h = 28 + (i % 3) * 10;
        const sw = Math.sin(t * 2.5 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(gx - 7, gy + 6); ctx.lineTo(gx + sw, gy - h); ctx.lineTo(gx + 7, gy + 6);
        ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // 10. BUNGA DAISY KERTAS
    for (let f = 0; f < 20; f++) {
        const fx = wrapX(f * 107 - parallax * 0.9, CANVAS_W + 200, 100);
        const fy = 975 + (f % 4) * 28;
        const sw = Math.sin(t * 2 + f) * 4;
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
        ctx.strokeStyle = '#15803D'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(fx, fy + 35); ctx.quadraticCurveTo(fx + sw, fy + 15, fx + sw, fy); ctx.stroke();
        ctx.fillStyle = f % 3 === 0 ? '#FBCFE8' : '#FFFFFF';
        for (let p = 0; p < 6; p++) {
            const a = p / 6 * Math.PI * 2;
            ctx.beginPath(); ctx.arc(fx + sw + Math.cos(a) * 10, fy + Math.sin(a) * 10, 7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#FACC15';
        ctx.beginPath(); ctx.arc(fx + sw, fy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // 11. APEL JATUH DI RUMPUT
    [[350, 1010], [1250, 1035], [1700, 1005]].forEach(([ax, ay]) => {
        drawApple(wrapX(ax - parallax * 0.9, CANVAS_W + 200, 100), ay, 20);
    });

    // 12. KERANJANG ANYAM BERISI APEL
    {
        const bx = wrapX(900 - parallax * 0.9, CANVAS_W + 500, 250);
        const by = 1020;
        // 3 apel di dalam keranjang
        drawApple(bx - 40, by - 55, 24);
        drawApple(bx + 38, by - 52, 24);
        drawApple(bx, by - 78, 24);
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 8;
        // gagang
        ctx.strokeStyle = '#92400E'; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(bx, by - 40, 78, Math.PI, 0); ctx.stroke();
        // badan keranjang
        ctx.fillStyle = '#B45309';
        ctx.beginPath();
        ctx.moveTo(bx - 85, by - 45); ctx.lineTo(bx + 85, by - 45);
        ctx.lineTo(bx + 65, by + 30); ctx.lineTo(bx - 65, by + 30);
        ctx.closePath(); ctx.fill();
        ctx.shadowColor = 'transparent';
        // anyaman
        ctx.strokeStyle = '#D97706'; ctx.lineWidth = 4;
        for (let r = 0; r < 3; r++) {
            ctx.beginPath(); ctx.moveTo(bx - 80 + r * 6, by - 30 + r * 22); ctx.lineTo(bx + 80 - r * 6, by - 30 + r * 22); ctx.stroke();
        }
        for (let c = -3; c <= 3; c++) {
            ctx.beginPath(); ctx.moveTo(bx + c * 24, by - 45); ctx.lineTo(bx + c * 19, by + 30); ctx.stroke();
        }
        // bibir keranjang
        ctx.fillStyle = '#92400E';
        ctx.fillRect(bx - 90, by - 52, 180, 12);
        ctx.restore();
    }

    // 13. LEBAH TERBANG
    for (let b = 0; b < 3; b++) {
        const bw = CANVAS_W + 300;
        const bx = wrapX(400 + b * 620 + Math.sin(t * 1.3 + b) * 120 - parallax * 0.5, bw, 150);
        const by = 560 + b * 60 + Math.cos(t * 2 + b) * 40;
        const flap = Math.abs(Math.sin(t * 25 + b));
        ctx.save();
        ctx.translate(bx, by);
        ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath(); ctx.ellipse(-4, -12, 9, 6 + flap * 8, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(6, -12, 9, 6 + flap * 8, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#1F2937';
        ctx.fillRect(-6, -11, 4, 22); ctx.fillRect(3, -11, 4, 22);
        ctx.beginPath(); ctx.arc(15, -2, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // 14. CAHAYA HANGAT MATAHARI + VINYET LEMBUT
    {
        ctx.save();
        const sx = 300 - parallax * 0.02;
        const wg = ctx.createRadialGradient(sx, 170, 100, sx, 170, CANVAS_H * 1.1);
        wg.addColorStop(0, 'rgba(254,240,138,0.18)');
        wg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = wg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        const vg = ctx.createRadialGradient(CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.55,
                                            CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 1.05);
        vg.addColorStop(0, 'rgba(0,0,0,0)');
        vg.addColorStop(1, 'rgba(20,83,45,0.3)');
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        ctx.restore();
    }
               } else if (sceneName === 'savanna') {
    // =====================================================================
    // 14. PADANG SAVANA PAPERCUT (Versi Lengkap - Optimized)
    // =====================================================================

    const wrapX = (x, span, off) => ((x % span) + span) % span - off;
    const sunPulse = (typeof pulse === 'number') ? pulse : Math.sin(t * 2);
    const sunX = 1520 - parallax * 0.1, sunY = 250 + sunPulse * 8;

    // [ADDED / OPTIMIZED] Helper offscreen canvas untuk cache layer & sprite savana
    const createSavannaOffscreen = (w, h) => {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(w));
        c.height = Math.max(1, Math.ceil(h));
        return c;
    };

    // [ADDED / OPTIMIZED] Cache 1: Langit senja + pegunungan + bukit jauh + tanah belakang
    const pHill = Math.round(parallax * 0.01);
    const savannaBgLayer = EnvironmentCache.getOrCreate(
        `savanna_bg_${CANVAS_W}_${CANVAS_H}_${pHill}`,
        () => {
            const off = createSavannaOffscreen(CANVAS_W + 1000, CANVAS_H + 500);
            const octx = off.getContext('2d');
            octx.translate(500, 0);

            const sky = octx.createLinearGradient(0, 0, 0, 820);
            sky.addColorStop(0, '#F97316');
            sky.addColorStop(0.55, '#FACC15');
            sky.addColorStop(1, '#FEF08A');
            octx.fillStyle = sky;
            octx.fillRect(-500, 0, CANVAS_W + 1000, 860);

            octx.fillStyle = 'rgba(234,88,12,0.55)';
            octx.beginPath();
            octx.moveTo(-500, 900);
            octx.lineTo(-500, 700);
            octx.bezierCurveTo(100, 600 - pHill, 300, 640, 600, 690);
            octx.bezierCurveTo(850, 730, 1000, 610, 1300, 660);
            octx.bezierCurveTo(1600, 710, 1800, 620, 2000, 680);
            octx.lineTo(2000, 900);
            octx.closePath();
            octx.fill();

            octx.fillStyle = 'rgba(194,65,12,0.65)';
            octx.beginPath();
            octx.moveTo(-500, 900);
            octx.lineTo(-500, 760);
            octx.bezierCurveTo(200, 700, 500, 780, 900, 745);
            octx.bezierCurveTo(1300, 710, 1600, 790, 2000, 740);
            octx.lineTo(2000, 900);
            octx.closePath();
            octx.fill();

            octx.fillStyle = '#FACC15';
            octx.beginPath();
            octx.moveTo(-500, CANVAS_H + 500);
            octx.lineTo(-500, 810);
            octx.quadraticCurveTo(400, 785, 900, 815);
            octx.quadraticCurveTo(1400, 845, 2000, 800);
            octx.lineTo(2000, CANVAS_H + 500);
            octx.closePath();
            octx.fill();

            return off;
        }
    );
    if (savannaBgLayer) {
        ctx.drawImage(savannaBgLayer, -500, 0);
    }

    // [ADDED / OPTIMIZED] Cache 2: Glow matahari + piringan papercut
    const sunSprite = EnvironmentCache.getOrCreate('savanna_sun_disc', () => {
        const off = createSavannaOffscreen(1040, 1040);
        const octx = off.getContext('2d');
        const cx = 520, cy = 520;

        const glow = octx.createRadialGradient(cx, cy, 60, cx, cy, 520);
        glow.addColorStop(0, 'rgba(255,247,237,0.75)');
        glow.addColorStop(0.4, 'rgba(253,186,116,0.35)');
        glow.addColorStop(1, 'rgba(253,186,116,0)');
        octx.fillStyle = glow;
        octx.beginPath();
        octx.arc(cx, cy, 520, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#FED7AA';
        octx.beginPath();
        octx.arc(cx, cy, 112, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#FFF7ED';
        octx.beginPath();
        octx.arc(cx, cy, 95, 0, Math.PI * 2);
        octx.fill();

        return off;
    });

    // [ADDED / OPTIMIZED] Cache 3: 12 sinar matahari agar rotasi tinggal ctx.rotate saja
    const sunRaysSprite = EnvironmentCache.getOrCreate('savanna_sun_rays', () => {
        const off = createSavannaOffscreen(960, 960);
        const octx = off.getContext('2d');
        octx.translate(480, 480);
        octx.fillStyle = 'rgba(255,247,237,0.12)';
        for (let r = 0; r < 12; r++) {
            octx.save();
            octx.rotate((r * Math.PI * 2) / 12);
            octx.beginPath();
            octx.moveTo(-30, -110);
            octx.lineTo(0, -480);
            octx.lineTo(30, -110);
            octx.closePath();
            octx.fill();
            octx.restore();
        }
        return off;
    });

    {
        if (sunSprite) {
            ctx.drawImage(sunSprite, sunX - 520, sunY - 520);
        }
        if (sunRaysSprite) {
            ctx.save();
            ctx.translate(sunX, sunY);
            ctx.rotate(t * 0.05);
            ctx.drawImage(sunRaysSprite, -480, -480);
            ctx.restore();
        }
    }

    // 3. AWAN SENJA
    // [ADDED / OPTIMIZED] Cache 2 variasi awan senja tanpa shadowBlur tiap frame
    const savannaCloudSprites = [0, 1].map((idx) =>
        EnvironmentCache.getOrCreate(`savanna_cloud_${idx}`, () => {
            const off = createSavannaOffscreen(560, 90);
            const octx = off.getContext('2d');
            octx.fillStyle = idx === 0 ? 'rgba(251,113,133,0.55)' : 'rgba(253,186,116,0.85)';
            octx.beginPath();
            octx.ellipse(230, 50, 170, 16, 0, 0, Math.PI * 2);
            octx.ellipse(300, 36, 110, 12, 0, 0, Math.PI * 2);
            octx.fill();
            return off;
        })
    );

    for (let c = 0; c < 5; c++) {
        const cw = CANVAS_W + 600;
        const cx = wrapX(c * 480 + t * 10 - parallax * 0.03, cw, 300);
        const cy = 110 + c * 62 + Math.sin(t * 0.5 + c) * 5;
        const s = 0.8 + (c % 3) * 0.25;
        const sprite = savannaCloudSprites[c % 2];
        if (sprite) {
            ctx.drawImage(sprite, cx - 230 * s, cy - 45 * s, 560 * s, 90 * s);
        }
    }

    // 4. KAWANAN BURUNG TERBANG
    ctx.save();
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    {
        const flockX = wrapX(t * 55 - parallax * 0.05, CANVAS_W + 500, 250);
        for (let i = 0; i < 7; i++) {
            const bx = flockX + i * 42;
            const by = 330 + Math.abs(i - 3) * 16 + Math.sin(t * 2) * 8;
            const wing = Math.sin(t * 9 + i) * 9;
            ctx.beginPath();
            ctx.moveTo(bx - 18, by + wing);
            ctx.quadraticCurveTo(bx - 8, by - 10, bx, by);
            ctx.quadraticCurveTo(bx + 8, by - 10, bx + 18, by + wing);
            ctx.stroke();
        }
    }
    ctx.restore();

    // 5B. AKASIA KECIL DI KEJAUHAN
    // [ADDED / OPTIMIZED] Cache sprite akasia kecil kejauhan
    const distantAcaciaSprite = EnvironmentCache.getOrCreate('savanna_distant_acacia', () => {
        const off = createSavannaOffscreen(90, 70);
        const octx = off.getContext('2d');
        octx.fillStyle = '#9A3412';
        octx.fillRect(42, 24, 6, 42);
        octx.beginPath();
        octx.ellipse(45, 20, 36, 10, 0, 0, Math.PI * 2);
        octx.fill();
        return off;
    });

    if (distantAcaciaSprite) {
        for (let d = 0; d < 8; d++) {
            const dx = wrapX(d * 260 + 80 - parallax * 0.12, CANVAS_W + 300, 150);
            const dy = 762 - Math.abs(Math.sin(d * 1.7)) * 24;
            ctx.drawImage(distantAcaciaSprite, dx - 45, dy - 64);
        }
    }

    // 7. POHON AKASIA (payung datar, batang bercabang)
    // [ADDED / OPTIMIZED] Cache sprite pohon akasia tanpa shadowBlur tiap frame
    const acaciaSprite = EnvironmentCache.getOrCreate('savanna_acacia_tree', () => {
        const off = createSavannaOffscreen(420, 410);
        const octx = off.getContext('2d');
        const ox = 210, oy = 385;

        octx.fillStyle = 'rgba(120,53,15,0.22)';
        octx.beginPath();
        octx.ellipse(ox + 30, oy + 8, 160, 20, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#713F12';
        octx.beginPath();
        octx.moveTo(ox - 24, oy);
        octx.quadraticCurveTo(ox - 10, oy - 130, ox - 6, oy - 250);
        octx.lineTo(ox + 14, oy - 250);
        octx.quadraticCurveTo(ox + 20, oy - 130, ox + 28, oy);
        octx.closePath();
        octx.fill();

        octx.beginPath();
        octx.moveTo(ox - 6, oy - 200);
        octx.quadraticCurveTo(ox - 60, oy - 250, ox - 100, oy - 290);
        octx.lineTo(ox - 86, oy - 304);
        octx.quadraticCurveTo(ox - 40, oy - 262, ox + 8, oy - 228);
        octx.fill();

        octx.beginPath();
        octx.moveTo(ox + 10, oy - 210);
        octx.quadraticCurveTo(ox + 70, oy - 260, ox + 115, oy - 300);
        octx.lineTo(ox + 101, oy - 314);
        octx.quadraticCurveTo(ox + 55, oy - 270, ox, oy - 238);
        octx.fill();

        octx.fillStyle = '#4D7C0F';
        [[0, -300, 150, 36], [-95, -285, 80, 26], [100, -290, 85, 28]].forEach(([dx, dy, rx, ry]) => {
            octx.beginPath();
            octx.ellipse(ox + dx, oy + dy, rx, ry, 0, 0, Math.PI * 2);
            octx.fill();
        });

        octx.fillStyle = '#65A30D';
        [[0, -314, 135, 32], [-65, -328, 80, 24], [70, -330, 85, 26]].forEach(([dx, dy, rx, ry]) => {
            octx.beginPath();
            octx.ellipse(ox + dx, oy + dy, rx, ry, 0, 0, Math.PI * 2);
            octx.fill();
        });

        octx.fillStyle = 'rgba(190,242,100,0.8)';
        octx.beginPath();
        octx.ellipse(ox - 10, oy - 340, 70, 10, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = 'rgba(251,146,60,0.4)';
        octx.beginPath();
        octx.ellipse(ox + 70, oy - 338, 70, 9, 0, 0, Math.PI * 2);
        octx.fill();

        return { off, ox, oy };
    });

    function drawAcacia(ax, baseY, s, ph) {
        if (!acaciaSprite) return;
        const sway = Math.sin(t * 1.2 + ph) * 4;
        ctx.save();
        ctx.translate(ax + sway * 0.5 * s, baseY);
        ctx.scale(s, s);
        ctx.drawImage(acaciaSprite.off, -acaciaSprite.ox, -acaciaSprite.oy);
        ctx.restore();
    }

    {
        const span = Math.ceil((CANVAS_W + 500) / 480) * 480;
        for (let tr = 0; tr < span / 480; tr++) {
            const ax = wrapX(240 + tr * 480 - parallax * 0.35, span, 250);
            drawAcacia(ax, 835, 0.85 + (tr % 3) * 0.15, tr * 1.9);
        }
    }

    // 8. HEWAN: JERAPAH, ZEBRA, GAJAH
    // [ADDED / OPTIMIZED] Cache tubuh jerapah agar kaki dan ekor saja yang beranimasi
    const giraffeBodySprite = EnvironmentCache.getOrCreate('savanna_giraffe_body', () => {
        const off = createSavannaOffscreen(260, 460);
        const octx = off.getContext('2d');
        const gx = 100, gy = 435;

        octx.fillStyle = 'rgba(120,53,15,0.25)';
        octx.beginPath();
        octx.ellipse(gx, gy + 8, 105, 16, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#FBBF24';
        octx.beginPath();
        octx.ellipse(gx, gy - 190, 78, 46, 0, 0, Math.PI * 2);
        octx.beginPath();
        octx.moveTo(gx + 35, gy - 230);
        octx.lineTo(gx + 90, gy - 402);
        octx.lineTo(gx + 124, gy - 388);
        octx.lineTo(gx + 86, gy - 205);
        octx.closePath();
        octx.fill();

        octx.fillStyle = '#B45309';
        [[-40, -200, 13], [10, -215, 15], [35, -180, 11], [-10, -168, 10], [-58, -172, 9],
         [52, -300, 11], [72, -350, 9], [62, -258, 10], [88, -382, 7]].forEach(([px, py, r]) => {
            octx.beginPath();
            octx.arc(gx + px, gy + py, r, 0, Math.PI * 2);
            octx.fill();
        });

        octx.save();
        octx.translate(gx + 120, gy - 402);
        octx.rotate(0.35);
        octx.fillStyle = '#FBBF24';
        octx.beginPath();
        octx.ellipse(0, 0, 34, 21, 0, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#FDE68A';
        octx.beginPath();
        octx.ellipse(28, 4, 17, 14, 0, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#78350F';
        octx.beginPath();
        octx.arc(38, 0, 3, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#FBBF24';
        octx.beginPath();
        octx.ellipse(-20, -12, 7, 14, -0.6, 0, Math.PI * 2);
        octx.fill();
        octx.strokeStyle = '#B45309';
        octx.lineWidth = 5;
        octx.lineCap = 'round';
        octx.beginPath();
        octx.moveTo(-6, -18);
        octx.lineTo(-10, -38);
        octx.moveTo(8, -19);
        octx.lineTo(8, -40);
        octx.stroke();
        octx.fillStyle = '#78350F';
        octx.beginPath();
        octx.arc(-10, -40, 6, 0, Math.PI * 2);
        octx.arc(8, -42, 6, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.arc(8, -6, 7, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#1F2937';
        octx.beginPath();
        octx.arc(10, -6, 3.5, 0, Math.PI * 2);
        octx.fill();
        octx.strokeStyle = '#78350F';
        octx.lineWidth = 2.5;
        octx.beginPath();
        octx.arc(26, 8, 8, 0.1 * Math.PI, 0.7 * Math.PI);
        octx.stroke();
        octx.restore();

        return { off, gx, gy };
    });

    function drawGiraffe(gx, gy, s, ph) {
        const sw0 = t * 3 + ph;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.scale(s, s);

        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        [[-52, 0], [-30, Math.PI], [36, Math.PI], [58, 0]].forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 12;
            ctx.beginPath();
            ctx.moveTo(lx, -160);
            ctx.lineTo(lx + sw, -12);
            ctx.stroke();
        });

        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-72, -200);
        ctx.quadraticCurveTo(-98, -170 + Math.sin(sw0 * 1.5) * 8, -94, -122);
        ctx.stroke();

        ctx.fillStyle = '#78350F';
        [[-52, 0], [-30, Math.PI], [36, Math.PI], [58, 0]].forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 12;
            ctx.beginPath();
            ctx.arc(lx + sw, -10, 9, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.beginPath();
        ctx.arc(-94, -118, 8, 0, Math.PI * 2);
        ctx.fill();

        if (giraffeBodySprite) {
            ctx.drawImage(giraffeBodySprite.off, -giraffeBodySprite.gx, -giraffeBodySprite.gy);
        }
        ctx.restore();
    }

    // [ADDED / OPTIMIZED] Cache tubuh zebra agar kaki dan ekor saja yang beranimasi
    const zebraBodySprite = EnvironmentCache.getOrCreate('savanna_zebra_body', () => {
        const off = createSavannaOffscreen(220, 230);
        const octx = off.getContext('2d');
        const zx = 85, zy = 210;

        octx.fillStyle = 'rgba(120,53,15,0.25)';
        octx.beginPath();
        octx.ellipse(zx, zy + 6, 82, 12, 0, 0, Math.PI * 2);
        octx.fill();

        octx.save();
        octx.beginPath();
        octx.ellipse(zx, zy - 105, 62, 34, 0, 0, Math.PI * 2);
        octx.clip();
        octx.fillStyle = '#FFFFFF';
        octx.fillRect(zx - 70, zy - 145, 140, 80);
        octx.fillStyle = '#1F2937';
        for (let k = -3; k <= 3; k++) {
            octx.beginPath();
            octx.moveTo(zx + k * 17 - 5, zy - 145);
            octx.lineTo(zx + k * 17 + 5, zy - 145);
            octx.lineTo(zx + k * 17 + 2, zy - 65);
            octx.lineTo(zx + k * 17 - 10, zy - 65);
            octx.fill();
        }
        octx.restore();

        octx.save();
        octx.beginPath();
        octx.moveTo(zx + 35, zy - 122);
        octx.lineTo(zx + 62, zy - 180);
        octx.lineTo(zx + 90, zy - 168);
        octx.lineTo(zx + 60, zy - 100);
        octx.closePath();
        octx.clip();
        octx.fillStyle = '#FFFFFF';
        octx.fillRect(zx + 30, zy - 185, 70, 90);
        octx.fillStyle = '#1F2937';
        for (let k = 0; k < 4; k++) {
            octx.beginPath();
            octx.moveTo(zx + 34 + k * 12, zy - 105 - k * 14);
            octx.lineTo(zx + 66 + k * 12, zy - 118 - k * 14);
            octx.lineTo(zx + 66 + k * 12, zy - 110 - k * 14);
            octx.lineTo(zx + 34 + k * 12, zy - 97 - k * 14);
            octx.fill();
        }
        octx.restore();

        octx.fillStyle = '#1F2937';
        for (let k = 0; k < 5; k++) {
            octx.beginPath();
            octx.moveTo(zx + 36 + k * 6, zy - 124 - k * 12);
            octx.lineTo(zx + 28 + k * 6, zy - 122 - k * 12);
            octx.lineTo(zx + 40 + k * 6, zy - 134 - k * 12);
            octx.fill();
        }

        octx.save();
        octx.translate(zx + 90, zy - 172);
        octx.rotate(0.4);
        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.ellipse(0, 0, 28, 16, 0, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#374151';
        octx.beginPath();
        octx.ellipse(22, 4, 14, 11, 0, 0, Math.PI * 2);
        octx.beginPath();
        octx.moveTo(-12, -10);
        octx.lineTo(-18, -30);
        octx.lineTo(-2, -14);
        octx.fill();
        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.arc(6, -5, 5, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#1F2937';
        octx.beginPath();
        octx.arc(7, -5, 2.8, 0, Math.PI * 2);
        octx.fill();
        octx.fillRect(-6, -14, 4, 12);
        octx.restore();

        return { off, zx, zy };
    });

    function drawZebra(zx, zy, s, ph) {
        const sw0 = t * 4 + ph;
        ctx.save();
        ctx.translate(zx, zy);
        ctx.scale(s, s);

        const legs = [[-40, 0], [-22, Math.PI], [32, Math.PI], [50, 0]];
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        legs.forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 10;
            ctx.beginPath();
            ctx.moveTo(lx, -80);
            ctx.lineTo(lx + sw, -10);
            ctx.stroke();
        });

        ctx.strokeStyle = '#1F2937';
        ctx.lineWidth = 13;
        legs.forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 10;
            ctx.beginPath();
            ctx.moveTo(lx + sw * 0.55, -45);
            ctx.lineTo(lx + sw * 0.6, -39);
            ctx.moveTo(lx + sw * 0.9, -18);
            ctx.lineTo(lx + sw, -8);
            ctx.stroke();
        });

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-60, -120);
        ctx.quadraticCurveTo(-80, -100 + Math.sin(sw0 * 1.5) * 6, -76, -72);
        ctx.stroke();
        ctx.fillStyle = '#1F2937';
        ctx.beginPath();
        ctx.arc(-76, -68, 7, 0, Math.PI * 2);
        ctx.fill();

        if (zebraBodySprite) {
            ctx.drawImage(zebraBodySprite.off, -zebraBodySprite.zx, -zebraBodySprite.zy);
        }
        ctx.restore();
    }

    // [ADDED / OPTIMIZED] Cache tubuh gajah agar kaki, ekor, dan belalai saja yang beranimasi
    const elephantBodySprite = EnvironmentCache.getOrCreate('savanna_elephant_body', () => {
        const off = createSavannaOffscreen(350, 280);
        const octx = off.getContext('2d');
        const ex = 140, ey = 260;

        octx.fillStyle = 'rgba(120,53,15,0.28)';
        octx.beginPath();
        octx.ellipse(ex + 10, ey + 8, 165, 20, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#9CA3AF';
        octx.beginPath();
        octx.ellipse(ex, ey - 160, 112, 82, 0, 0, Math.PI * 2);
        octx.arc(ex + 112, ey - 185, 60, 0, Math.PI * 2);
        octx.fill();

        octx.strokeStyle = '#FEF3C7';
        octx.lineWidth = 9;
        octx.beginPath();
        octx.moveTo(ex + 150, ey - 148);
        octx.quadraticCurveTo(ex + 188, ey - 138, ex + 196, ey - 168);
        octx.stroke();

        octx.fillStyle = '#6B7280';
        octx.beginPath();
        octx.ellipse(ex + 78, ey - 195, 42, 60, 0.1, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = 'rgba(251,207,232,0.65)';
        octx.beginPath();
        octx.ellipse(ex + 80, ey - 192, 26, 42, 0.1, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#FFFFFF';
        octx.beginPath();
        octx.arc(ex + 140, ey - 205, 9, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = '#1F2937';
        octx.beginPath();
        octx.arc(ex + 142, ey - 205, 4.5, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = 'rgba(251,113,133,0.5)';
        octx.beginPath();
        octx.arc(ex + 135, ey - 172, 10, 0, Math.PI * 2);
        octx.fill();
        octx.strokeStyle = '#4B5563';
        octx.lineWidth = 3;
        octx.beginPath();
        octx.arc(ex + 150, ey - 168, 10, 0.1 * Math.PI, 0.6 * Math.PI);
        octx.stroke();

        return { off, ex, ey };
    });

    function drawElephant(ex, ey, s, ph) {
        const sw0 = t * 2.2 + ph;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.scale(s, s);

        if (elephantBodySprite) {
            ctx.drawImage(elephantBodySprite.off, -elephantBodySprite.ex, -elephantBodySprite.ey);
        }

        ctx.fillStyle = '#9CA3AF';
        const legs = [[-72, 0], [-36, Math.PI], [46, Math.PI], [82, 0]];
        legs.forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 8;
            ctx.fillRect(lx - 21 + sw, -115, 42, 108);
        });

        ctx.strokeStyle = '#9CA3AF';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-102, -172);
        ctx.quadraticCurveTo(-130, -140 + Math.sin(sw0 * 1.5) * 10, -124, -96);
        ctx.lineWidth = 34;
        ctx.moveTo(158, -172);
        ctx.bezierCurveTo(196, -150, 192, -92 + Math.sin(sw0) * 10, 170, -58 + Math.sin(sw0) * 14);
        ctx.stroke();

        ctx.fillStyle = '#E5E7EB';
        legs.forEach(([lx, off]) => {
            const sw = Math.sin(sw0 + off) * 8;
            ctx.beginPath();
            ctx.ellipse(lx + sw, -9, 16, 6, 0, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.restore();
    }

    {
        const aw = CANVAS_W + 500;
        drawGiraffe(wrapX(1300 + t * 22 - parallax * 0.5, aw, 250), 885, 0.9, 0);
        drawZebra(wrapX(700 + t * 34 - parallax * 0.5, aw, 250), 898, 1.0, 1.2);
        drawZebra(wrapX(560 + t * 34 - parallax * 0.5, aw, 250), 903, 0.92, 3.0);
        drawElephant(wrapX(300 + t * 16 - parallax * 0.5, aw, 250), 925, 1.0, 2.0);
    }

    // 9. TANAH DEPAN
    ctx.save();
    ctx.fillStyle = '#EAB308';
    ctx.beginPath();
    ctx.moveTo(-500, CANVAS_H + 500);
    ctx.lineTo(-500, 960);
    ctx.quadraticCurveTo(400, 930 + Math.sin(t * 1.2) * 3, 900, 965);
    ctx.quadraticCurveTo(1450, 1000 + Math.cos(t * 1.2) * 3, 2000, 950);
    ctx.lineTo(2000, CANVAS_H + 500);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 10. RUMPUT BERAYUN
    {
        const gSpan = Math.ceil((CANVAS_W + 300) / 70) * 70;
        ctx.strokeStyle = '#CA8A04';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (let i = 0; i < gSpan / 70; i++) {
            const gr = wrapX(i * 70 - parallax * 0.6, gSpan, 150);
            const sway = Math.sin(t * 3 + gr * 0.02) * 14;
            ctx.beginPath();
            ctx.moveTo(gr, 975);
            ctx.quadraticCurveTo(gr + sway, 945, gr + sway * 1.4, 925);
            ctx.stroke();
        }

        for (let i = 0; i < 40; i++) {
            const gx = wrapX(i * 52 - parallax * 0.85, CANVAS_W + 120, 60);
            const gy = 990 + (i % 3) * 20;
            const sw = Math.sin(t * 2.5 + i) * 6;
            ctx.fillStyle = i % 2 === 0 ? '#CA8A04' : '#A16207';
            for (let b = -1; b <= 1; b++) {
                ctx.beginPath();
                ctx.moveTo(gx + b * 14 - 6, gy + 8);
                ctx.lineTo(gx + b * 14 + sw * (1 + Math.abs(b) * 0.3), gy - 36 + Math.abs(b) * 10);
                ctx.lineTo(gx + b * 14 + 6, gy + 8);
                ctx.closePath();
                ctx.fill();
            }
        }
    }

    // 11. BATU & SARANG RAYAP
    // [ADDED / OPTIMIZED] Cache sprite batu dan sarang rayap tanpa shadowBlur tiap frame
    const rockSprite = EnvironmentCache.getOrCreate('savanna_rock', () => {
        const off = createSavannaOffscreen(120, 75);
        const octx = off.getContext('2d');
        const rx = 60, ry = 62;

        octx.fillStyle = '#A16207';
        octx.beginPath();
        octx.moveTo(rx - 50, ry);
        octx.quadraticCurveTo(rx - 45, ry - 45, rx - 10, ry - 50);
        octx.quadraticCurveTo(rx + 35, ry - 55, rx + 50, ry);
        octx.closePath();
        octx.fill();

        octx.fillStyle = '#CA8A04';
        octx.beginPath();
        octx.moveTo(rx - 34, ry - 8);
        octx.quadraticCurveTo(rx - 30, ry - 36, rx - 6, ry - 40);
        octx.quadraticCurveTo(rx - 14, ry - 20, rx - 34, ry - 8);
        octx.fill();

        return { off, rx, ry };
    });

    const termiteSprite = EnvironmentCache.getOrCreate('savanna_termite_mound', () => {
        const off = createSavannaOffscreen(110, 145);
        const octx = off.getContext('2d');
        const mx = 55, my = 132;

        octx.fillStyle = '#B45309';
        octx.beginPath();
        octx.moveTo(mx - 45, my);
        octx.quadraticCurveTo(mx - 30, my - 60, mx - 12, my - 110);
        octx.quadraticCurveTo(mx, my - 125, mx + 12, my - 110);
        octx.quadraticCurveTo(mx + 30, my - 60, mx + 45, my);
        octx.closePath();
        octx.fill();

        octx.fillStyle = '#92400E';
        octx.beginPath();
        octx.ellipse(mx, my - 40, 9, 14, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = '#D97706';
        octx.beginPath();
        octx.moveTo(mx - 8, my - 105);
        octx.quadraticCurveTo(mx - 24, my - 60, mx - 34, my - 20);
        octx.quadraticCurveTo(mx - 18, my - 60, mx - 4, my - 100);
        octx.fill();

        return { off, mx, my };
    });

    function drawRock(rx, ry, s) {
        if (!rockSprite) return;
        ctx.drawImage(rockSprite.off, rx - rockSprite.rx * s, ry - rockSprite.ry * s, 120 * s, 75 * s);
    }

    function drawTermiteMound(mx, my, s) {
        if (!termiteSprite) return;
        ctx.drawImage(termiteSprite.off, mx - termiteSprite.mx * s, my - termiteSprite.my * s, 110 * s, 145 * s);
    }

    {
        const rw = CANVAS_W + 400;
        drawRock(wrapX(420 - parallax * 0.85, rw, 200), 1010, 1.0);
        drawTermiteMound(wrapX(1150 - parallax * 0.85, rw, 200), 1015, 0.9);
        drawRock(wrapX(1650 - parallax * 0.85, rw, 200), 1030, 0.7);
    }

    // 12. RUMPUT TINGGI PEMBINGKAI DI BAWAH
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 36; i++) {
        const gx = wrapX(i * 58 - parallax * 1.1, CANVAS_W + 120, 60);
        const h = 90 + (i % 4) * 25;
        const sw = Math.sin(t * 2.2 + i * 0.7) * 14;
        ctx.strokeStyle = i % 2 === 0 ? '#A16207' : '#854D0E';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(gx, CANVAS_H + 10);
        ctx.quadraticCurveTo(gx + sw * 0.5, CANVAS_H - h * 0.5, gx + sw, CANVAS_H - h);
        ctx.stroke();

        ctx.fillStyle = '#FDE68A';
        ctx.beginPath();
        ctx.ellipse(gx + sw, CANVAS_H - h - 8, 5, 12, sw * 0.03, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    // 13. SERBUK DEBU EMAS MELAYANG
    // [ADDED / OPTIMIZED] Cache 1 sprite debu emas agar tidak shadowBlur 35x tiap frame
    const dustSprite = EnvironmentCache.getOrCreate('savanna_dust_particle', () => {
        const off = createSavannaOffscreen(32, 32);
        const octx = off.getContext('2d');
        const grad = octx.createRadialGradient(16, 16, 1, 16, 16, 14);
        grad.addColorStop(0, '#FEF3C7');
        grad.addColorStop(0.5, 'rgba(253, 230, 138, 0.55)');
        grad.addColorStop(1, 'rgba(253, 230, 138, 0)');
        octx.fillStyle = grad;
        octx.beginPath();
        octx.arc(16, 16, 14, 0, Math.PI * 2);
        octx.fill();
        return off;
    });

    if (dustSprite) {
        for (let k = 0; k < 35; k++) {
            const kx = wrapX(k * 113 + Math.sin(t * 0.8 + k) * 50 - parallax * 0.2, CANVAS_W + 200, 100);
            const ky = 1000 - ((k * 61 + t * 28) % 800);
            const r = 2.5 + (k % 3);
            const sz = r * 5;
            ctx.save();
            ctx.globalAlpha = 0.25 + Math.abs(Math.sin(t * 2 + k)) * 0.4;
            ctx.drawImage(dustSprite, kx - sz / 2, ky - sz / 2, sz, sz);
            ctx.restore();
        }
    }
                } else if (sceneName === 'cloud_peak') {
                    // 15. Puncak Awan (Langit Biru Cerah & Awan Melayang Empuk)
                    const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
                    g.addColorStop(0, '#0EA5E9');
                    g.addColorStop(0.6, '#7DD3FC');
                    g.addColorStop(1, '#E0F2FE');
                    ctx.fillStyle = g;
                    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

                    for (let cl = 0; cl < 9; cl++) {
                        const cx = ((cl * 310 + t * (28 + (cl % 3) * 12) - parallax * 0.25) % (CANVAS_W + 400) + (CANVAS_W + 400)) % (CANVAS_W + 400) - 200;
                        const cy = 150 + (cl % 4) * 145 + Math.sin(t * 1.8 + cl) * 12;
                        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
                        ctx.beginPath();
                        ctx.arc(cx, cy, 52, 0, Math.PI * 2);
                        ctx.arc(cx + 45, cy - 12, 62, 0, Math.PI * 2);
                        ctx.arc(cx + 92, cy + 4, 48, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    // Landasan awan raksasa di bawah karakter
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(-500, 810, CANVAS_W + 1000, 350);
                    for (let p = -300; p < CANVAS_W + 400; p += 160) {
                        ctx.beginPath();
                        ctx.arc(p + Math.sin(t * 2 + p) * 8, 815, 92, Math.PI, 0);
                        ctx.fill();
                    }
                } else if (sceneName === 'starry_night') {
    // 16. Malam Berbintang (Bulan Sabit, Bintang Berkedip & Bukit Malam)
    const g = ctx.createLinearGradient(0, 0, 0, 830);
    g.addColorStop(0, '#04060F');
    g.addColorStop(0.5, '#0F1235');
    g.addColorStop(0.85, '#2A2870');
    g.addColorStop(1, '#3B3A8C');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1330);

    // Pendar cakrawala (cahaya samar di dekat bukit)
    const hz = ctx.createLinearGradient(0, 560, 0, 830);
    hz.addColorStop(0, 'rgba(129, 140, 248, 0)');
    hz.addColorStop(1, 'rgba(129, 140, 248, 0.25)');
    ctx.fillStyle = hz;
    ctx.fillRect(-500, 560, CANVAS_W + 1000, 270);

    // Bintang (beragam warna & ukuran, hanya di langit atas)
    const starColors = ['255,255,255', '254,240,138', '186,230,253', '221,214,254'];
    for (let s = 0; s < 90; s++) {
        const layer = s % 3;
        const sx = ((s * 211 - parallax * (0.05 + layer * 0.05)) % (CANVAS_W + 300) + (CANVAS_W + 300)) % (CANVAS_W + 300) - 150;
        const sy = (s * 137) % 560;
        const tw = 0.5 + 0.5 * Math.sin(t * (1.5 + layer * 0.8) + s * 1.7);
        const r = 0.8 + layer * 0.7 + tw * 1.2;
        const col = starColors[s % starColors.length];
        ctx.fillStyle = `rgba(${col}, ${0.35 + tw * 0.65})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
        if (layer === 2 && tw > 0.85) {
            ctx.strokeStyle = `rgba(${col}, ${(tw - 0.85) * 4})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(sx - 9, sy); ctx.lineTo(sx + 9, sy);
            ctx.moveTo(sx, sy - 9); ctx.lineTo(sx, sy + 9);
            ctx.stroke();
        }
    }

    // Bintang jatuh (muncul sesekali)
    const cyc = (t * 0.25) % 6;
    if (cyc < 0.6) {
        const p = cyc / 0.6;
        const mx = 400 + p * 420, my = 90 + p * 200;
        const tail = ctx.createLinearGradient(mx, my, mx - 140, my - 70);
        tail.addColorStop(0, `rgba(255,255,255,${1 - p})`);
        tail.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = tail;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx - 140, my - 70);
        ctx.stroke();
    }

    // Bulan sabit emas dengan cahaya
    ctx.save();
    ctx.translate(1540 - parallax * 0.1, 185);
    const glow = ctx.createRadialGradient(0, 0, 40, 0, 0, 260);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.35)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-260, -260, 520, 520);
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(0, 0, 68, 0, Math.PI * 2);
    ctx.arc(24, -14, 58, 0, Math.PI * 2);
    ctx.fill('evenodd');
    ctx.restore();

    // Awan malam tipis
    ctx.fillStyle = 'rgba(99, 102, 241, 0.12)';
    for (let c = 0; c < 4; c++) {
        const cx = ((c * 520 + t * 12 - parallax * 0.2) % (CANVAS_W + 600) + (CANVAS_W + 600)) % (CANVAS_W + 600) - 300;
        const cy = 300 + c * 55;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 190, 26, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 90, cy - 14, 120, 22, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Bukit berlapis (jauh ke dekat)
    const hills = [
        { color: '#1B1F4A', base: 700, amp: 50, freq: 0.004, speed: 0.25 },
        { color: '#141838', base: 750, amp: 40, freq: 0.006, speed: 0.4 },
        { color: '#0C1026', base: 800, amp: 28, freq: 0.009, speed: 0.6 }
    ];
    hills.forEach((h, i) => {
        ctx.fillStyle = h.color;
        ctx.beginPath();
        ctx.moveTo(-500, 1160);
        for (let x = -500; x <= CANVAS_W + 500; x += 20) {
            const y = h.base + Math.sin((x + parallax * h.speed) * h.freq + i * 2) * h.amp;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(CANVAS_W + 500, 1160);
        ctx.closePath();
        ctx.fill();
    });

    // Tanah paling depan
    ctx.fillStyle = '#080B1C';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 350);

                } else if (sceneName === 'toy_shop') {
    // 17. Toko Mainan (Rak Warna-Warni, Blok Mainan & Bola Ceria)
    // Dinding bergaris pastel
    ctx.fillStyle = '#FFF1F2';
    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);
    ctx.fillStyle = '#FFE4E6';
    for (let x = -500 - (parallax * 0.1 % 120); x < CANVAS_W + 500; x += 120) {
        ctx.fillRect(x, 0, 60, 805);
    }

    // Lantai kotak-kotak
    for (let x = -500, i = 0; x < CANVAS_W + 500; x += 100, i++) {
        for (let y = 805, j = 0; y < 1155; y += 100, j++) {
            ctx.fillStyle = (i + j) % 2 === 0 ? '#FDE68A' : '#FCD34D';
            ctx.fillRect(x - (parallax * 0.5 % 200), y, 100, 100);
        }
    }

    // Papan nama toko
    const shelfX = CANVAS_W / 2 - parallax * 0.25;
    ctx.fillStyle = '#EC4899';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(shelfX - 230, 20, 460, 80, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 52px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TOY SHOP', shelfX, 62);

    // Bunting (bendera segitiga)
    const toyCols = ['#EF4444', '#3B82F6', '#FACC15', '#22C55E', '#A855F7', '#EC4899'];
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(shelfX - 700, 112);
    ctx.quadraticCurveTo(shelfX, 150, shelfX + 700, 112);
    ctx.stroke();
    for (let f = 0; f < 18; f++) {
        const fx = shelfX - 680 + f * 80;
        const fy = 112 + Math.sin((f / 17) * Math.PI) * 19;
        ctx.fillStyle = toyCols[f % toyCols.length];
        ctx.beginPath();
        ctx.moveTo(fx - 16, fy);
        ctx.lineTo(fx + 16, fy);
        ctx.lineTo(fx, fy + 36 + Math.sin(t * 3 + f) * 3);
        ctx.closePath();
        ctx.fill();
    }

    // Rak 3 tingkat dengan tiang samping
    const shelfYs = [260, 480, 700];
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(shelfX - 660, 160, 20, 645);
    ctx.fillRect(shelfX + 640, 160, 20, 645);
    ctx.fillStyle = '#FDBA74';
    shelfYs.forEach(sy => {
        ctx.fillRect(shelfX - 660, sy, 1320, 26);
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(shelfX - 660, sy + 22, 1320, 6);
        ctx.fillStyle = '#FDBA74';
    });

    // Fungsi gambar mainan (alas di bawah = by)
    const outline = () => { ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 4; };
    const drawToy = (type, x, by, col, i) => {
        outline();
        ctx.fillStyle = col;
        if (type === 0) { // blok huruf
            ctx.beginPath(); ctx.roundRect(x, by - 64, 64, 64, 10); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 36px sans-serif';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('ABC'[i % 3], x + 32, by - 30);
        } else if (type === 1) { // bola bergaris
            ctx.beginPath(); ctx.arc(x + 32, by - 32, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            ctx.beginPath(); ctx.arc(x + 32, by - 32, 32, -0.4, 0.4); ctx.lineTo(x + 32, by - 32); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 22, by - 44, 7, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
        } else if (type === 2) { // boneka beruang
            ctx.fillStyle = '#B45309';
            ctx.beginPath(); ctx.arc(x + 12, by - 80, 11, 0, Math.PI * 2); ctx.arc(x + 52, by - 80, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(x + 32, by - 24, 30, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(x + 32, by - 62, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FDE68A';
            ctx.beginPath(); ctx.ellipse(x + 32, by - 54, 10, 8, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1E293B';
            ctx.beginPath(); ctx.arc(x + 24, by - 68, 3, 0, Math.PI * 2); ctx.arc(x + 40, by - 68, 3, 0, Math.PI * 2); ctx.arc(x + 32, by - 56, 3, 0, Math.PI * 2); ctx.fill();
        } else if (type === 3) { // mobil mainan
            ctx.beginPath(); ctx.roundRect(x - 8, by - 34, 84, 26, 8); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(x + 12, by - 56, 42, 26, 8); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#BAE6FD';
            ctx.fillRect(x + 20, by - 50, 12, 14); ctx.fillRect(x + 36, by - 50, 12, 14);
            ctx.fillStyle = '#1E293B';
            [x + 10, x + 58].forEach(wx => { ctx.beginPath(); ctx.arc(wx, by - 8, 12, 0, Math.PI * 2); ctx.fill(); });
            ctx.fillStyle = '#E2E8F0';
            [x + 10, x + 58].forEach(wx => { ctx.beginPath(); ctx.arc(wx, by - 8, 5, 0, Math.PI * 2); ctx.fill(); });
        } else if (type === 4) { // robot
            ctx.beginPath(); ctx.roundRect(x + 6, by - 44, 52, 44, 6); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.roundRect(x + 12, by - 82, 40, 34, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FDE047';
            ctx.beginPath(); ctx.arc(x + 24, by - 66, 6, 0, Math.PI * 2); ctx.arc(x + 40, by - 66, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#1E293B';
            ctx.beginPath(); ctx.moveTo(x + 32, by - 82); ctx.lineTo(x + 32, by - 96); ctx.stroke();
            ctx.fillStyle = '#EF4444';
            ctx.beginPath(); ctx.arc(x + 32, by - 98, 5, 0, Math.PI * 2); ctx.fill();
        } else { // bebek karet
            ctx.fillStyle = '#FACC15';
            ctx.beginPath(); ctx.ellipse(x + 30, by - 22, 32, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(x + 44, by - 56, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#F97316';
            ctx.beginPath(); ctx.moveTo(x + 62, by - 56); ctx.lineTo(x + 80, by - 52); ctx.lineTo(x + 62, by - 48); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#1E293B';
            ctx.beginPath(); ctx.arc(x + 50, by - 62, 3, 0, Math.PI * 2); ctx.fill();
        }
    };

    // Mainan di tiap rak (7 per baris, rapi sejajar)
    shelfYs.forEach((sy, row) => {
        for (let k = 0; k < 7; k++) {
            const type = (k + row * 2) % 6;
            const bx = shelfX - 540 + k * 160;
            const hop = (type === 1 || type === 5) ? Math.abs(Math.sin(t * 3 + k + row)) * 14 : 0;
            drawToy(type, bx, sy - hop, toyCols[(k + row) % toyCols.length], k + row);
        }
    });

    // Balon melayang
    for (let b = 0; b < 5; b++) {
        const bx = ((b * 380 + 120 - parallax * 0.35) % (CANVAS_W + 400) + (CANVAS_W + 400)) % (CANVAS_W + 400) - 200;
        const by = 560 + Math.sin(t * 1.5 + b * 2) * 25 - (b % 2) * 120;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx, by + 44); ctx.quadraticCurveTo(bx + 10, by + 90, bx, by + 130); ctx.stroke();
        ctx.fillStyle = toyCols[(b + 2) % toyCols.length];
        ctx.beginPath(); ctx.ellipse(bx, by, 32, 42, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath(); ctx.ellipse(bx - 10, by - 14, 7, 12, -0.5, 0, Math.PI * 2); ctx.fill();
    }

        } else if (sceneName === 'candy_kingdom') {
    // 18. Kerajaan Permen (Bukit Stroberi, Lolipop Berputar & Awan Gula Kapas)
    const g = ctx.createLinearGradient(0, 0, 0, 820);
    g.addColorStop(0, '#FBCFE8');
    g.addColorStop(0.55, '#E9D5FF');
    g.addColorStop(1, '#FEF9C3');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1320);

    const wrap = (v, w) => ((v % w) + w) % w;
    const candyCols = ['#FF4757', '#FF5E9C', '#00C2FF', '#FFD000', '#9B51E0'];

    // Pelangi pastel
    const rbCols = ['#FCA5A5', '#FDBA74', '#FDE68A', '#86EFAC', '#93C5FD', '#C4B5FD'];
    const rbX = 900 - parallax * 0.08;
    rbCols.forEach((c, i) => {
        ctx.strokeStyle = c;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(rbX, 760, 520 - i * 22, Math.PI, 0);
        ctx.stroke();
    });

    // Awan gula kapas (bergerak pelan)
    for (let c = 0; c < 5; c++) {
        const cx = wrap(c * 460 + t * 15 - parallax * 0.2, CANVAS_W + 600) - 300;
        const cy = 110 + (c % 3) * 70;
        ctx.fillStyle = c % 2 ? 'rgba(255,182,213,0.85)' : 'rgba(196,181,253,0.85)';
        [[0,0,70],[60,-20,60],[-60,-10,55],[115,8,48],[-110,12,45]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath(); ctx.arc(cx - 20, cy - 22, 24, 0, Math.PI * 2); ctx.fill();
    }

    // Bukit stroberi (daun hijau & biji kuning)
    for (let h = 0; h < 6; h++) {
        const hx = wrap(h * 360 + 100 - parallax * 0.3, CANVAS_W + 700) - 350;
        const hw = 190 + (h % 3) * 40, hh = 150 + (h % 2) * 40;
        ctx.fillStyle = '#F43F5E';
        ctx.strokeStyle = '#9F1239';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(hx, 810, hw, hh, 0, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FEF08A';
        for (let s = 0; s < 14; s++) {
            const ang = Math.PI + (s + 0.5) / 14 * Math.PI;
            const rr = 0.35 + ((s * 37) % 50) / 100;
            ctx.beginPath();
            ctx.ellipse(hx + Math.cos(ang) * hw * rr, 810 + Math.sin(ang) * hh * rr, 3, 6, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#22C55E';
        for (let l = -2; l <= 2; l++) {
            ctx.beginPath();
            ctx.ellipse(hx + l * 22, 810 - hh - 4 + Math.abs(l) * 6, 14, 28, l * 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Tongkat permen (candy cane)
    for (let k = 0; k < 4; k++) {
        const kx = wrap(k * 520 + 60 - parallax * 0.5, CANVAS_W + 500) - 250;
        ctx.lineCap = 'round';
        ctx.lineWidth = 22;
        ctx.strokeStyle = '#FFFFFF';
        ctx.beginPath(); ctx.moveTo(kx, 810); ctx.lineTo(kx, 640); ctx.arc(kx + 36, 640, 36, Math.PI, 0); ctx.stroke();
        ctx.lineWidth = 22;
        ctx.setLineDash([16, 16]);
        ctx.strokeStyle = '#EF4444';
        ctx.beginPath(); ctx.moveTo(kx, 810); ctx.lineTo(kx, 640); ctx.arc(kx + 36, 640, 36, Math.PI, 0); ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineCap = 'butt';
    }

    // Lolipop dengan spiral berputar
    for (let lp = 0; lp < 5; lp++) {
        const lx = wrap(220 + lp * 380 - parallax * 0.4, CANVAS_W + 500) - 250;
        ctx.save();
        ctx.translate(lx, 560);
        ctx.rotate(Math.sin(t * 2.5 + lp) * 0.18);
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 3;
        ctx.fillRect(-6, 0, 12, 250);
        ctx.strokeRect(-6, 0, 12, 250);
        ctx.fillStyle = candyCols[lp];
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.save();
        ctx.rotate(t * 1.2 * (lp % 2 ? -1 : 1));
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 6; a += 0.15) {
            const rr = (a / (Math.PI * 6)) * 52;
            const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
            a === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath(); ctx.ellipse(-26, -30, 10, 16, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // Tanah gula-gula dengan taburan meses & permen jeli
    ctx.fillStyle = '#F472B6';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 350);
    ctx.fillStyle = '#FBCFE8';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 22);
    const sprinkleCols = ['#FFFFFF', '#FDE047', '#38BDF8', '#A78BFA', '#4ADE80'];
    for (let s = 0; s < 60; s++) {
        const sx = wrap(s * 83 - parallax * 0.6, CANVAS_W + 200) - 100;
        const sy = 840 + (s * 47) % 280;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(s * 0.9);
        ctx.fillStyle = sprinkleCols[s % sprinkleCols.length];
        ctx.fillRect(-9, -3, 18, 6);
        ctx.restore();
    }
    for (let j = 0; j < 8; j++) {
        const jx = wrap(j * 240 + 60 - parallax * 0.6, CANVAS_W + 300) - 150;
        ctx.fillStyle = candyCols[j % candyCols.length];
        ctx.beginPath();
        ctx.arc(jx, 818, 22, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath(); ctx.arc(jx - 8, 806, 5, 0, Math.PI * 2); ctx.fill();
    }

                } else if (sceneName === 'snow_season') {
    // 19. Musim Salju (Pegunungan Es, Salju Turun & Tanah Salju Putih)
    const wrap = (v, w) => ((v % w) + w) % w;

    // Langit dingin pucat
    const g = ctx.createLinearGradient(0, 0, 0, 820);
    g.addColorStop(0, '#94A3B8');
    g.addColorStop(0.5, '#BAE6FD');
    g.addColorStop(1, '#F0F9FF');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1320);

    // Matahari pucat di balik kabut
    const sunX = 1450 - parallax * 0.05;
    const sun = ctx.createRadialGradient(sunX, 160, 10, sunX, 160, 200);
    sun.addColorStop(0, 'rgba(255,255,255,0.95)');
    sun.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(sunX - 200, -40, 400, 400);

    // Awan tebal kelabu terang
    for (let c = 0; c < 5; c++) {
        const cx = wrap(c * 440 + t * 10 - parallax * 0.15, CANVAS_W + 600) - 300;
        const cy = 90 + (c % 3) * 55;
        ctx.fillStyle = 'rgba(226,232,240,0.9)';
        [[0,0,70],[70,-16,58],[-70,-8,52],[130,10,44]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill();
        });
    }

    // Pegunungan 2 lapis dengan puncak salju dan sisi bayangan
    const drawMountain = (x, peak, base, w, body, shade, snow) => {
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.moveTo(x - w, base); ctx.lineTo(x, peak); ctx.lineTo(x + w, base);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.moveTo(x, peak); ctx.lineTo(x + w, base); ctx.lineTo(x + w * 0.15, base);
        ctx.closePath(); ctx.fill();
        const capH = (base - peak) * 0.3;
        const capW = w * 0.3;
        ctx.fillStyle = snow;
        ctx.beginPath();
        ctx.moveTo(x, peak);
        ctx.lineTo(x + capW, peak + capH);
        ctx.lineTo(x + capW * 0.4, peak + capH * 0.8);
        ctx.lineTo(x, peak + capH * 1.1);
        ctx.lineTo(x - capW * 0.4, peak + capH * 0.8);
        ctx.lineTo(x - capW, peak + capH);
        ctx.closePath(); ctx.fill();
    };
    const far = parallax * 0.12, near = parallax * 0.25;
    [[100, 380, 520], [800, 330, 560], [1500, 400, 500]].forEach(([x, p, w]) =>
        drawMountain(x - far, p, 810, w, '#CBD5E1', '#B6C4D6', '#FFFFFF'));
    [[240, 340, 420], [1360, 390, 430]].forEach(([x, p, w]) =>
        drawMountain(x - near, p, 810, w, '#BAE6FD', '#93C5FD', '#FFFFFF'));

    // Pohon cemara bersalju
    const drawPine = (x, base, s) => {
        ctx.fillStyle = '#78350F';
        ctx.fillRect(x - 6 * s, base - 20 * s, 12 * s, 24 * s);
        for (let l = 0; l < 3; l++) {
            const ly = base - 20 * s - l * 38 * s;
            const lw = (52 - l * 12) * s;
            ctx.fillStyle = '#166534';
            ctx.beginPath();
            ctx.moveTo(x - lw, ly); ctx.lineTo(x, ly - 56 * s); ctx.lineTo(x + lw, ly);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.moveTo(x - lw * 0.55, ly - 24 * s); ctx.lineTo(x, ly - 56 * s); ctx.lineTo(x + lw * 0.55, ly - 24 * s);
            ctx.quadraticCurveTo(x, ly - 14 * s, x - lw * 0.55, ly - 24 * s);
            ctx.fill();
        }
    };
    for (let p = 0; p < 9; p++) {
        const px = wrap(p * 270 + 80 - parallax * 0.4, CANVAS_W + 500) - 250;
        drawPine(px, 810, 0.8 + (p % 3) * 0.25);
    }

    // Tanah salju bergelombang
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.moveTo(-500, 1160);
    for (let x = -500; x <= CANVAS_W + 500; x += 20) {
        ctx.lineTo(x, 800 + Math.sin((x + parallax * 0.6) * 0.006) * 12);
    }
    ctx.lineTo(CANVAS_W + 500, 1160);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(-500, 830, CANVAS_W + 1000, 6);

    // Kilau kristal salju di tanah
    for (let k = 0; k < 24; k++) {
        const kx = wrap(k * 97 - parallax * 0.6, CANVAS_W + 200) - 100;
        const ky = 850 + (k * 53) % 260;
        const tw = Math.max(0, Math.sin(t * 3 + k * 1.3));
        ctx.fillStyle = `rgba(147,197,253,${tw * 0.9})`;
        ctx.fillRect(kx - 1, ky - 5, 2, 10);
        ctx.fillRect(kx - 5, ky - 1, 10, 2);
    }

    // Manusia salju
    const smx = wrap(700 - parallax * 0.55, CANVAS_W + 400) - 200;
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(smx, 770, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(smx, 706, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(smx, 658, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(smx - 8, 654, 3, 0, Math.PI * 2); ctx.arc(smx + 8, 654, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F97316';
    ctx.beginPath(); ctx.moveTo(smx, 660); ctx.lineTo(smx + 22, 664); ctx.lineTo(smx, 668); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(smx - 24, 676, 48, 9);
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(smx - 18, 626, 36, 6);
    ctx.fillRect(smx - 12, 604, 24, 24);

    // Salju turun 3 lapisan, miring tertiup angin
    const wind = Math.sin(t * 0.5) * 40;
    for (let sn = 0; sn < 90; sn++) {
        const layer = sn % 3;
        const speed = 40 + layer * 45;
        const size = 1.5 + layer * 1.8;
        const sx = wrap(sn * 181 + Math.sin(t * 1.5 + sn) * 25 + wind * (t % 10) * 0.1 + t * (8 + layer * 6), CANVAS_W + 200) - 100;
        const sy = ((t * speed + sn * 73) % (CANVAS_H + 80)) - 40;
        ctx.fillStyle = `rgba(255,255,255,${0.55 + layer * 0.2})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
    }

            } else if (sceneName === 'pyramid_desert') {
    // 20. Gurun Piramida (Piramida Emas, Bukit Pasir & Unta/Matahari Gurun)
    const wrap = (v, w) => ((v % w) + w) % w;

    // Langit gurun yang panas
    const g = ctx.createLinearGradient(0, 0, 0, 820);
    g.addColorStop(0, '#0EA5E9');
    g.addColorStop(0.45, '#7DD3FC');
    g.addColorStop(0.75, '#FDE68A');
    g.addColorStop(1, '#FDBA74');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1320);

    // Matahari dengan pendar
    const sx = 280 - parallax * 0.1, sy = 180 + pulse * 6;
    const glow = ctx.createRadialGradient(sx, sy, 60, sx, sy, 320);
    glow.addColorStop(0, 'rgba(254,240,138,0.6)');
    glow.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 320, sy - 320, 640, 640);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(sx, sy, 76, 0, Math.PI * 2);
    ctx.fill();

    // Piramida dengan sisi terang/gelap dan garis blok batu
    const drawPyramid = (cx, apexY, halfW, baseY, light, dark, rows) => {
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#92400E';
        ctx.fillStyle = light;
        ctx.beginPath();
        ctx.moveTo(cx - halfW, baseY); ctx.lineTo(cx, apexY); ctx.lineTo(cx + halfW, baseY);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = dark;
        ctx.beginPath();
        ctx.moveTo(cx, apexY); ctx.lineTo(cx + halfW, baseY); ctx.lineTo(cx + halfW * 0.1, baseY);
        ctx.closePath(); ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(146,64,14,0.45)';
        for (let k = 1; k < rows; k++) {
            const y = apexY + (baseY - apexY) * k / rows;
            const f = (y - apexY) / (baseY - apexY);
            ctx.beginPath();
            ctx.moveTo(cx - halfW * f, y);
            ctx.lineTo(cx + halfW * f, y);
            ctx.stroke();
        }
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#92400E';
        ctx.beginPath();
        ctx.moveTo(cx - halfW, baseY); ctx.lineTo(cx, apexY); ctx.lineTo(cx + halfW, baseY);
        ctx.closePath(); ctx.stroke();
    };
    drawPyramid(1180 - parallax * 0.25, 360, 400, 815, '#F59E0B', '#B45309', 11);
    drawPyramid(680 - parallax * 0.2, 480, 260, 815, '#FBBF24', '#D97706', 8);

    // Kabut panas / fatamorgana di cakrawala
    for (let h = 0; h < 4; h++) {
        ctx.strokeStyle = `rgba(255,255,255,${0.12 - h * 0.02})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = -100; x <= CANVAS_W + 100; x += 20) {
            const y = 790 + h * 8 + Math.sin(x * 0.03 + t * 2 + h) * 4;
            x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
    }

    // Bukit pasir berlapis
    const dunes = [
        { color: '#FCD34D', base: 790, amp: 35, freq: 0.004, speed: 0.35 },
        { color: '#FBBF24', base: 820, amp: 28, freq: 0.006, speed: 0.55 }
    ];
    dunes.forEach((d, i) => {
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.moveTo(-500, 1160);
        for (let x = -500; x <= CANVAS_W + 500; x += 20) {
            ctx.lineTo(x, d.base + Math.sin((x + parallax * d.speed) * d.freq + i * 2.5) * d.amp);
        }
        ctx.lineTo(CANVAS_W + 500, 1160);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(180,83,9,0.25)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = -500; x <= CANVAS_W + 500; x += 20) {
            const y = d.base + 6 + Math.sin((x + parallax * d.speed) * d.freq + i * 2.5) * d.amp;
            x === -500 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
    });

    // Oasis: pohon kurma
    const drawPalm = (px, base, s) => {
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 12 * s;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, base);
        ctx.quadraticCurveTo(px + 20 * s, base - 80 * s, px + 10 * s, base - 150 * s);
        ctx.stroke();
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#15803D';
        ctx.lineWidth = 8 * s;
        const tx = px + 10 * s, ty = base - 150 * s;
        for (let l = 0; l < 6; l++) {
            const a = -Math.PI / 2 + (l - 2.5) * 0.55 + Math.sin(t * 1.5 + l) * 0.05;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.quadraticCurveTo(tx + Math.cos(a) * 50 * s, ty + Math.sin(a) * 50 * s - 10 * s,
                tx + Math.cos(a) * 90 * s, ty + Math.sin(a) * 90 * s + 30 * s);
            ctx.stroke();
        }
    };
    const oasisX = wrap(1650 - parallax * 0.5, CANVAS_W + 600) - 300;
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath(); ctx.ellipse(oasisX, 830, 120, 18, 0, 0, Math.PI * 2); ctx.fill();
    drawPalm(oasisX - 90, 830, 1);
    drawPalm(oasisX + 80, 835, 0.8);

   
// Kaktus lucu 🌵
for (let c = 0; c < 3; c++) {
    const cx = wrap(c * 700 + 350 - parallax * 0.6, CANVAS_W + 400) - 200;

    ctx.save();
    ctx.translate(cx, 0);

    // Warna kaktus
    ctx.fillStyle = '#22C55E';
    ctx.strokeStyle = '#166534';
    ctx.lineWidth = 3;

    // Badan utama
    ctx.beginPath();
    ctx.roundRect(-15, 770, 30, 75, 15);
    ctx.fill();
    ctx.stroke();

    // Tangan kiri
    ctx.beginPath();
    ctx.roundRect(-38, 790, 15, 35, 8);
    ctx.fill();
    ctx.stroke();

    // Tangan kanan
    ctx.beginPath();
    ctx.roundRect(23, 785, 15, 35, 8);
    ctx.fill();
    ctx.stroke();

    // Duri kecil
    ctx.fillStyle = '#DCFCE7';
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(-7 + i * 5, 780 + (i % 2) * 10, 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    // Mata
    ctx.fillStyle = '#052E16';
    ctx.beginPath();
    ctx.arc(-6, 800, 2.5, 0, Math.PI * 2);
    ctx.arc(7, 800, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Senyum
    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 804, 6, 0.2, Math.PI - 0.2);
    ctx.stroke();

    // Pipi pink
    ctx.fillStyle = '#FDA4AF';
    ctx.beginPath();
    ctx.arc(-12, 808, 4, 0, Math.PI * 2);
    ctx.arc(12, 808, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}


    // Unta berjalan
    const camelX = wrap(t * 35 - parallax * 0.5, CANVAS_W + 600) - 300;
    ctx.save();
    ctx.translate(camelX, 850 + 0);
    ctx.strokeStyle = '#78350F';
    ctx.fillStyle = '#B45309';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    [[-45, 0], [-20, Math.PI], [25, Math.PI * 0.5], [50, Math.PI * 1.5]].forEach(([lx, ph]) => {
        const sw = Math.sin(t * 4 + ph) * 14;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(lx, -40);
        ctx.lineTo(lx + sw * 0.5, -20);
        ctx.lineTo(lx + sw, 0);
        ctx.stroke();
    });
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, -62, 72, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-22, -92, 20, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, -92, 18, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 20;
    ctx.beginPath(); ctx.moveTo(58, -70); ctx.quadraticCurveTo(84, -90, 90, -128); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(104, -134, 26, 14, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(110, -140, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-70, -66); ctx.quadraticCurveTo(-90, -50, -84, -28); ctx.stroke();
    ctx.restore();

    // Tanah paling depan
    ctx.fillStyle = '#FCD34D';
    ctx.fillRect(-500, 865, CANVAS_W + 1000, 300);

                } else if (sceneName === 'veggie_garden') {
    // 21. Kebun Sayur (Wortel, Kubis & Tanaman Kebun Segar)
    const wrap = (v, w) => ((v % w) + w) % w;

    const g = ctx.createLinearGradient(0, 0, 0, 810);
    g.addColorStop(0, '#7DD3FC');
    g.addColorStop(1, '#DCFCE7');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1310);

    // Matahari cerah
    const sxn = 1500 - parallax * 0.05;
    const sg = ctx.createRadialGradient(sxn, 150, 20, sxn, 150, 200);
    sg.addColorStop(0, 'rgba(254,240,138,0.7)');
    sg.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sxn - 200, -50, 400, 400);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(sxn, 150, 54, 0, Math.PI * 2); ctx.fill();

    // Awan putih
    for (let c = 0; c < 4; c++) {
        const cx = wrap(c * 520 + t * 14 - parallax * 0.15, CANVAS_W + 600) - 300;
        const cy = 110 + (c % 2) * 70;
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        [[0,0,48],[48,-10,40],[-48,-4,36],[88,6,30]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill();
        });
    }

    // Bukit hijau jauh
    ctx.fillStyle = '#86EFAC';
    ctx.beginPath();
    ctx.moveTo(-500, 810);
    for (let x = -500; x <= CANVAS_W + 500; x += 20) {
        ctx.lineTo(x, 700 + Math.sin((x + parallax * 0.15) * 0.004) * 45);
    }
    ctx.lineTo(CANVAS_W + 500, 810);
    ctx.closePath(); ctx.fill();

    // Pagar kayu
    for (let f = 0; f < 22; f++) {
        const fx = wrap(f * 100 - parallax * 0.35, CANVAS_W + 300) - 150;
        ctx.fillStyle = '#D97706';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(fx - 14, 815); ctx.lineTo(fx - 14, 745); ctx.lineTo(fx, 730); ctx.lineTo(fx + 14, 745); ctx.lineTo(fx + 14, 815);
        ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#B45309';
    ctx.fillRect(-500, 760, CANVAS_W + 1000, 12);
    ctx.fillRect(-500, 790, CANVAS_W + 1000, 12);

    // Orang-orangan sawah
    const scx = wrap(520 - parallax * 0.4, CANVAS_W + 400) - 200;
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(scx, 850); ctx.lineTo(scx, 700); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(scx - 60, 735); ctx.lineTo(scx + 60, 735); ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(scx - 28, 725, 56, 50);
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(scx, 690, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(scx - 8, 686, 3, 0, Math.PI * 2); ctx.arc(scx + 8, 686, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#92400E';
    ctx.fillRect(scx - 34, 664, 68, 8);
    ctx.fillRect(scx - 20, 636, 40, 30);

    // Rumput depan & tanah bedengan
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 40);
    ctx.fillStyle = '#92400E';
    ctx.fillRect(-500, 845, CANVAS_W + 1000, 320);
    const rowYs = [875, 940, 1005];
    rowYs.forEach(ry => {
        ctx.fillStyle = '#78350F';
        ctx.fillRect(-500, ry + 14, CANVAS_W + 1000, 10);
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.fillRect(-500, ry + 24, CANVAS_W + 1000, 6);
    });

    // Fungsi gambar sayur
    const drawVeg = (type, x, y, i) => {
        const sway = Math.sin(t * 3 + i) * 0.08;
        ctx.save();
        ctx.translate(x, y);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#14532D';
        if (type === 0) { // wortel
            ctx.fillStyle = '#6B3410';
            ctx.beginPath(); ctx.ellipse(0, 6, 30, 12, 0, Math.PI, 0); ctx.fill();
            ctx.fillStyle = '#F97316';
            ctx.strokeStyle = '#9A3412';
            ctx.beginPath(); ctx.arc(0, 4, 13, Math.PI, 0); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.rotate(sway);
            ctx.fillStyle = '#22C55E'; ctx.strokeStyle = '#14532D';
            [-0.5, 0, 0.5].forEach(a => {
                ctx.save(); ctx.rotate(a);
                ctx.beginPath(); ctx.ellipse(0, -32, 7, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.restore();
            });
            ctx.restore();
        } else if (type === 1) { // kubis
            ctx.fillStyle = '#16A34A';
            ctx.beginPath(); ctx.arc(0, -26, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#4ADE80';
            ctx.beginPath(); ctx.arc(0, -28, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#BBF7D0';
            ctx.beginPath(); ctx.arc(0, -30, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = '#15803D';
            ctx.beginPath(); ctx.arc(0, -26, 36, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke();
        } else if (type === 2) { // tomat dengan tiang
            ctx.strokeStyle = '#78350F'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -90); ctx.stroke();
            ctx.fillStyle = '#22C55E'; ctx.strokeStyle = '#14532D'; ctx.lineWidth = 3;
            [[-16,-70],[16,-50],[-14,-30]].forEach(([lx, ly]) => {
                ctx.beginPath(); ctx.ellipse(lx, ly, 16, 8, lx < 0 ? -0.4 : 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            });
            ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#991B1B';
            [[14,-72,11],[-20,-44,12],[18,-24,10]].forEach(([tx, ty, r]) => {
                ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            });
        } else { // selada
            ctx.save(); ctx.rotate(sway);
            for (let l = -3; l <= 3; l++) {
                ctx.fillStyle = l % 2 ? '#86EFAC' : '#4ADE80';
                ctx.beginPath();
                ctx.ellipse(l * 9, -20 - Math.abs(l) * -3, 12, 26, l * 0.18, 0, Math.PI * 2);
                ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }
        ctx.restore();
    };

    // Barisan tanaman bergantian per baris tanam
    rowYs.forEach((ry, row) => {
        for (let v = 0; v < 12; v++) {
            const vx = wrap(80 + v * 175 + row * 60 - parallax * (0.5 + row * 0.08), CANVAS_W + 400) - 200;
            drawVeg((v + row) % 4, vx, ry, v + row * 5);
        }
    });

    // Kupu-kupu
    for (let b = 0; b < 3; b++) {
        const bx = wrap(b * 600 + t * 40 + Math.sin(t * 2 + b) * 40, CANVAS_W + 200) - 100;
        const by = 640 + Math.sin(t * 1.5 + b * 2) * 40;
        const flap = Math.abs(Math.sin(t * 12 + b)) * 12 + 3;
        ctx.fillStyle = ['#F472B6', '#FACC15', '#A78BFA'][b];
        ctx.beginPath(); ctx.ellipse(bx - 8, by, flap, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + 8, by, flap, 10, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(bx - 1.5, by - 8, 3, 16);
    }

              } else if (sceneName === 'music_room') {
    // 22. Ruang Musik (Not Musik Melayang, Piano & Nada Berdenyut)
    const wrap = (v, w) => ((v % w) + w) % w;

    const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    g.addColorStop(0, '#311042');
    g.addColorStop(0.6, '#581C87');
    g.addColorStop(1, '#3B0764');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

    // Panel dinding
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let x = -500 - (parallax * 0.1 % 140); x < CANVAS_W + 500; x += 140) {
        ctx.fillRect(x, 0, 6, 805);
        ctx.strokeStyle = 'rgba(216,180,254,0.15)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 20, 60, 100, 330);
    }

    // Garis paranada di dinding
    ctx.strokeStyle = 'rgba(233,213,255,0.25)';
    ctx.lineWidth = 2;
    for (let l = 0; l < 5; l++) {
        ctx.beginPath(); ctx.moveTo(-500, 130 + l * 14); ctx.lineTo(CANVAS_W + 500, 130 + l * 14); ctx.stroke();
    }

    // Gitar di dinding
    const gx = wrap(260 - parallax * 0.2, CANVAS_W + 400) - 200;
    ctx.save();
    ctx.translate(gx, 470);
    ctx.rotate(-0.25);
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 4;
    ctx.fillRect(-7, -190, 14, 150); ctx.strokeRect(-7, -190, 14, 150);
    ctx.fillStyle = '#92400E';
    ctx.fillRect(-12, -215, 24, 32);
    ctx.fillStyle = '#D97706';
    ctx.beginPath(); ctx.ellipse(0, -10, 42, 36, 0, 0, Math.PI * 2); ctx.ellipse(0, 52, 52, 44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1C1917';
    ctx.beginPath(); ctx.arc(0, 28, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#E5E7EB'; ctx.lineWidth = 1.5;
    for (let s = -2; s <= 2; s++) { ctx.beginPath(); ctx.moveTo(s * 2.4, -190); ctx.lineTo(s * 2.4, 60); ctx.stroke(); }
    ctx.restore();

    // Lantai kayu bergaris
    ctx.fillStyle = '#92400E';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 350);
    ctx.strokeStyle = 'rgba(69,26,3,0.5)';
    ctx.lineWidth = 3;
    for (let r = 0; r < 4; r++) {
        ctx.beginPath(); ctx.moveTo(-500, 835 + r * 55); ctx.lineTo(CANVAS_W + 500, 835 + r * 55); ctx.stroke();
    }
    for (let r = 0; r < 4; r++) {
        for (let x = -500 - ((parallax * 0.5 + r * 70) % 240); x < CANVAS_W + 500; x += 240) {
            ctx.beginPath(); ctx.moveTo(x, 835 + r * 55); ctx.lineTo(x, 890 + r * 55); ctx.stroke();
        }
    }
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(-500, 805, CANVAS_W + 1000, 14);

    // Piano tegak
    const px = CANVAS_W / 2 - parallax * 0.3;
    ctx.fillStyle = '#1F2937'; ctx.strokeStyle = '#030712'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.roundRect(px - 275, 570, 550, 150, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#374151';
    ctx.fillRect(px - 285, 560, 570, 18);
    ctx.fillStyle = '#111827';
    ctx.fillRect(px - 255, 600, 510, 90);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(px - 120, 610, 100, 70); ctx.fillRect(px + 20, 610, 100, 70);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
    for (let m = 0; m < 4; m++) {
        ctx.beginPath(); ctx.moveTo(px - 112, 626 + m * 14); ctx.lineTo(px - 28, 626 + m * 14); ctx.moveTo(px + 28, 626 + m * 14); ctx.lineTo(px + 112, 626 + m * 14); ctx.stroke();
    }
    ctx.fillStyle = '#111827'; ctx.strokeStyle = '#030712'; ctx.lineWidth = 5;
    ctx.fillRect(px - 275, 700, 550, 20); ctx.strokeRect(px - 275, 700, 550, 20);

    // Tuts piano (satu tuts menekan bergantian)
    const keyW = 36, keys = 14, kx0 = px - (keys * keyW) / 2;
    const active = Math.floor((t * 3) % keys);
    for (let k = 0; k < keys; k++) {
        const press = k === active ? 6 : 0;
        ctx.fillStyle = k === active ? '#FDE68A' : '#F8FAFC';
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.fillRect(kx0 + k * keyW, 720 + press, keyW, 55 - press);
        ctx.strokeRect(kx0 + k * keyW, 720 + press, keyW, 55 - press);
    }
    ctx.fillStyle = '#0F172A';
    [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach(k => {
        ctx.fillRect(kx0 + (k + 1) * keyW - 10, 720, 20, 34);
    });
    ctx.fillStyle = '#1F2937';
    ctx.fillRect(px - 265, 775, 22, 30); ctx.fillRect(px + 243, 775, 22, 30);

    // Kursi piano
    ctx.fillStyle = '#7C2D12'; ctx.strokeStyle = '#431407'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(px - 55, 770, 110, 20, 8); ctx.fill(); ctx.stroke();
    ctx.fillRect(px - 42, 790, 8, 15); ctx.fillRect(px + 34, 790, 8, 15);

    // Pengeras suara berdenyut
    [CANVAS_W * 0.08, CANVAS_W * 0.92].forEach((spx, i) => {
        const sx = spx - parallax * 0.2;
        ctx.fillStyle = '#18181B'; ctx.strokeStyle = '#000'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(sx - 60, 560, 120, 245, 10); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#3F3F46';
        ctx.beginPath(); ctx.arc(sx, 630, 34 + pulse * 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(sx, 735, 42 + pulse * 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#D946EF';
        ctx.beginPath(); ctx.arc(sx, 630, 10, 0, Math.PI * 2); ctx.arc(sx, 735, 14, 0, Math.PI * 2); ctx.fill();
    });

    // Lampu sorot pada piano
    const beam = 0.14 + pulse * 0.06;
    const sg = ctx.createLinearGradient(0, 0, 0, 805);
    sg.addColorStop(0, `rgba(253,224,71,${beam + 0.1})`);
    sg.addColorStop(1, 'rgba(253,224,71,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(px - 40, 0); ctx.lineTo(px + 40, 0); ctx.lineTo(px + 360, 805); ctx.lineTo(px - 360, 805);
    ctx.closePath(); ctx.fill();

    // Tirai merah di kiri dan kanan
    ['L', 'R'].forEach(side => {
        const w = 150;
        const x0 = side === 'L' ? -20 : CANVAS_W - w + 20;
        for (let f = 0; f < 5; f++) {
            ctx.fillStyle = f % 2 ? '#B91C1C' : '#991B1B';
            ctx.fillRect(x0 + f * (w / 5), 0, w / 5, 805);
        }
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(x0, 0, w, 14);
    });

    // Not musik melayang dengan bendera & denyut
    const noteCols = ['#FACC15', '#38BDF8', '#F472B6', '#4ADE80'];
    for (let nt = 0; nt < 14; nt++) {
        const nx = wrap(nt * 165 + t * 55 - parallax * 0.2, CANVAS_W + 250) - 125;
        const ny = 220 + ((nt * 91) % 460) + Math.sin(t * 3 + nt) * 35;
        const col = noteCols[nt % 4];
        const r = 14 + pulse * 4;
        ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(nx, ny, r, r * 0.75, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(nx + r - 2, ny - 4); ctx.lineTo(nx + r - 2, ny - 52); ctx.stroke();
        if (nt % 2 === 0) {
            ctx.beginPath(); ctx.moveTo(nx + r - 2, ny - 52);
            ctx.quadraticCurveTo(nx + r + 22, ny - 40, nx + r + 12, ny - 22);
            ctx.stroke();
        }
    }

           } else if (sceneName === 'sunflower_field') {
    // =====================================================================
    // 23. Padang Bunga Matahari (Bunga Matahari Cerah Bergoyang - Optimized)
    // =====================================================================
    const wrap = (v, w) => ((v % w) + w) % w;
    const safePulse = (typeof pulse === 'number') ? pulse : 0;

    // [ADDED / OPTIMIZED] Helper offscreen canvas untuk cache layer & sprite bunga matahari
    const createSunflowerOffscreen = (w, h) => {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(w));
        c.height = Math.max(1, Math.ceil(h));
        return c;
    };

    // [ADDED / OPTIMIZED] Cache 1: Langit + 2 lapis bukit jauh + tanah rumput
    const pHill1 = Math.round(parallax * 0.1);
    const pHill2 = Math.round(parallax * 0.2);
    const sunflowerBgLayer = EnvironmentCache.getOrCreate(
        `sunflower_bg_${CANVAS_W}_${CANVAS_H}_${pHill1}_${pHill2}`,
        () => {
            const off = createSunflowerOffscreen(CANVAS_W + 1000, 1160);
            const octx = off.getContext('2d');
            octx.translate(500, 0);

            const g = octx.createLinearGradient(0, 0, 0, 810);
            g.addColorStop(0, '#38BDF8');
            g.addColorStop(0.7, '#BAE6FD');
            g.addColorStop(1, '#FEF9C3');
            octx.fillStyle = g;
            octx.fillRect(-500, 0, CANVAS_W + 1000, 815);

            const drawCachedHill = (col, base, amp, freq, pShift, ph) => {
                octx.fillStyle = col;
                octx.beginPath();
                octx.moveTo(-500, 830);
                for (let x = -500; x <= CANVAS_W + 500; x += 24) {
                    octx.lineTo(x, base + Math.sin((x + pShift) * freq + ph) * amp);
                }
                octx.lineTo(CANVAS_W + 500, 830);
                octx.closePath();
                octx.fill();
            };

            drawCachedHill('#A7F3D0', 640, 40, 0.004, pHill1, 0);
            drawCachedHill('#86EFAC', 700, 32, 0.006, pHill2, 2);

            const gg = octx.createLinearGradient(0, 805, 0, 1155);
            gg.addColorStop(0, '#4ADE80');
            gg.addColorStop(1, '#15803D');
            octx.fillStyle = gg;
            octx.fillRect(-500, 805, CANVAS_W + 1000, 350);

            return off;
        }
    );
    if (sunflowerBgLayer) {
        ctx.drawImage(sunflowerBgLayer, -500, 0);
    }

    // [ADDED / OPTIMIZED] Cache 2: Cahaya radial matahari + lingkaran matahari
    const sunFieldSprite = EnvironmentCache.getOrCreate('sunflower_sun_sprite', () => {
        const off = createSunflowerOffscreen(520, 520);
        const octx = off.getContext('2d');
        const sg = octx.createRadialGradient(260, 260, 20, 260, 260, 260);
        sg.addColorStop(0, 'rgba(254,240,138,0.8)');
        sg.addColorStop(1, 'rgba(254,240,138,0)');
        octx.fillStyle = sg;
        octx.fillRect(0, 0, 520, 520);

        octx.fillStyle = '#FDE047';
        octx.beginPath();
        octx.arc(260, 260, 60, 0, Math.PI * 2);
        octx.fill();
        return off;
    });
    if (sunFieldSprite) {
        const sunX = 300 - parallax * 0.05;
        ctx.drawImage(sunFieldSprite, sunX - 260, 140 - 260);
    }

    // [ADDED / OPTIMIZED] Cache 3: Sprite awan tunggal agar tidak loop 4 arc x 4 awan tiap frame
    const sunflowerCloudSprite = EnvironmentCache.getOrCreate('sunflower_cloud_sprite', () => {
        const off = createSunflowerOffscreen(240, 110);
        const octx = off.getContext('2d');
        octx.fillStyle = 'rgba(255,255,255,0.92)';
        [[110, 55, 46], [156, 45, 38], [64, 51, 34], [194, 61, 28]].forEach(([x, y, r]) => {
            octx.beginPath();
            octx.arc(x, y, r, 0, Math.PI * 2);
            octx.fill();
        });
        return off;
    });
    if (sunflowerCloudSprite) {
        for (let c = 0; c < 4; c++) {
            const cx = wrap(c * 520 + t * 12 - parallax * 0.15, CANVAS_W + 600) - 300;
            const cy = 100 + (c % 2) * 80;
            ctx.drawImage(sunflowerCloudSprite, cx - 110, cy - 55);
        }
    }

    // [ADDED / OPTIMIZED] Cache 4: Kepala bunga matahari (2 lapis kelopak + biji spiral) per ukuran R
    function getSunflowerHeadSprite(R) {
        return EnvironmentCache.getOrCreate(`sunflower_head_${R}`, () => {
            const pad = Math.ceil(R * 1.8) + 12;
            const sz = pad * 2;
            const off = createSunflowerOffscreen(sz, sz);
            const octx = off.getContext('2d');
            const cx = pad, cy = pad;

            octx.save();
            octx.translate(cx, cy);
            const petals = 18;
            for (let layer = 0; layer < 2; layer++) {
                octx.fillStyle = layer === 0 ? '#EAB308' : '#FACC15';
                octx.strokeStyle = '#A16207';
                octx.lineWidth = 1.5;
                for (let p = 0; p < petals; p++) {
                    const a = (p / petals) * Math.PI * 2 + layer * (Math.PI / petals);
                    octx.save();
                    octx.rotate(a);
                    octx.beginPath();
                    octx.ellipse(R * (layer === 0 ? 0.95 : 0.85), 0, R * 0.5, R * 0.17, 0, 0, Math.PI * 2);
                    octx.fill();
                    octx.stroke();
                    octx.restore();
                }
            }

            octx.fillStyle = '#78350F';
            octx.beginPath();
            octx.arc(0, 0, R * 0.52, 0, Math.PI * 2);
            octx.fill();

            if (R > 24) {
                octx.fillStyle = '#451A03';
                for (let n = 1; n < 36; n++) {
                    const ang = n * 2.39996;
                    const rr = Math.sqrt(n / 36) * R * 0.46;
                    octx.beginPath();
                    octx.arc(Math.cos(ang) * rr, Math.sin(ang) * rr, R * 0.04 + 0.8, 0, Math.PI * 2);
                    octx.fill();
                }
            }
            octx.restore();

            return { off, pad };
        });
    }

    // [ADDED / OPTIMIZED] Cache 5: Sprite daun tunggal per ukuran R
    function getSunflowerLeafSprite(R) {
        return EnvironmentCache.getOrCreate(`sunflower_leaf_${R}`, () => {
            const w = Math.ceil(R * 2.2) + 12;
            const h = Math.ceil(R * 1.4) + 12;
            const off = createSunflowerOffscreen(w, h);
            const octx = off.getContext('2d');
            const ox = w / 2, oy = h / 2;

            octx.fillStyle = '#22C55E';
            octx.strokeStyle = '#14532D';
            octx.lineWidth = 2;
            octx.beginPath();
            octx.ellipse(ox + R * 0.45, oy, R * 0.7, R * 0.28, 0, 0, Math.PI * 2);
            octx.fill();
            octx.stroke();

            return { off, ox, oy };
        });
    }

    // Fungsi bunga matahari (batang tetap digambar tipis; daun & kepala memakai cache)
    const drawSunflower = (bx, by, stemH, R, i, swayAmt) => {
        const sway = Math.sin(t * 2.2 + i) * swayAmt;
        const hx = bx + sway, hy = by - stemH;

        // batang
        ctx.strokeStyle = '#15803D';
        ctx.lineWidth = Math.max(5, R * 0.18);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx, by - stemH * 0.55, hx, hy);
        ctx.stroke();

        // daun dari cache
        const leafSprite = getSunflowerLeafSprite(R);
        if (leafSprite) {
            [[-1, 0.35], [1, 0.58]].forEach(([dir, f]) => {
                const lx = bx + sway * f * f, ly = by - stemH * f;
                ctx.save();
                ctx.translate(lx, ly);
                ctx.scale(dir, 1);
                ctx.rotate(-0.7);
                ctx.drawImage(leafSprite.off, -leafSprite.ox, -leafSprite.oy);
                ctx.restore();
            });
        }

        // kepala bunga matahari dari cache + denyut inti tengah
        const headSprite = getSunflowerHeadSprite(R);
        if (headSprite) {
            ctx.save();
            ctx.translate(hx, hy);
            ctx.rotate(sway * 0.01);
            ctx.drawImage(headSprite.off, -headSprite.pad, -headSprite.pad);
            if (safePulse !== 0) {
                ctx.fillStyle = '#78350F';
                ctx.beginPath();
                ctx.arc(0, 0, Math.max(2, R * 0.52 + safePulse * 1.5), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    };

    // Tiga lapisan padang: belakang kecil, tengah, depan besar
    const layers = [
        { count: 14, gap: 160, base: 815, stem: 170, R: 24, spd: 0.3, sw: 4, off: 40 },
        { count: 11, gap: 200, base: 850, stem: 260, R: 36, spd: 0.45, sw: 7, off: 110 },
        { count: 8, gap: 270, base: 905, stem: 380, R: 52, spd: 0.65, sw: 11, off: 60 }
    ];
    layers.forEach((L, li) => {
        const span = L.count * L.gap;
        for (let f = 0; f < L.count; f++) {
            const bx = wrap(L.off + f * L.gap - parallax * L.spd, span) - 120;
            const by = L.base + (f % 2) * 14;
            drawSunflower(bx, by, L.stem + (f % 3) * 25, L.R, f + li * 7, L.sw);
        }
    });

    // Lebah
    for (let b = 0; b < 3; b++) {
        const bx = wrap(b * 640 + t * 45 + Math.sin(t * 3 + b) * 30, CANVAS_W + 200) - 100;
        const by = 480 + Math.sin(t * 2 + b * 2) * 50 + b * 40;
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.ellipse(bx - 3, by - 8, 7, 4 + Math.sin(t * 40 + b) * 2, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.ellipse(bx, by, 11, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(bx - 4, by - 8, 3, 16);
        ctx.fillRect(bx + 2, by - 7, 3, 14);
    }

               } else if (sceneName === 'rainbow_mountains') {
    // 24. Pegunungan Pelangi (Garis Warna-Warni Pegunungan Indah)
    const wrap = (v, w) => ((v % w) + w) % w;

    const g = ctx.createLinearGradient(0, 0, 0, 820);
    g.addColorStop(0, '#BAE6FD');
    g.addColorStop(0.6, '#FBCFE8');
    g.addColorStop(1, '#FEF3C7');
    ctx.fillStyle = g;
    ctx.fillRect(-500, -500, CANVAS_W + 1000, 1320);

    // Pelangi di latar
    const rb = ['#FCA5A5', '#FDBA74', '#FDE68A', '#86EFAC', '#93C5FD', '#C4B5FD'];
    const rbx = 1000 - parallax * 0.05;
    rb.forEach((c, i) => {
        ctx.strokeStyle = c; ctx.lineWidth = 20;
        ctx.beginPath(); ctx.arc(rbx, 780, 560 - i * 20, Math.PI, 0); ctx.stroke();
    });

    // Awan lucu
    for (let c = 0; c < 4; c++) {
        const cx = wrap(c * 520 + t * 12 - parallax * 0.12, CANVAS_W + 600) - 300;
        const cy = 110 + (c % 2) * 80;
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        [[0,0,44],[44,-10,36],[-44,-4,32],[80,6,26]].forEach(([dx, dy, r]) => {
            ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill();
        });
    }

    // Gunung pelangi berpuncak bulat
    const bandCols = ['#F43F5E', '#FB923C', '#FACC15', '#4ADE80', '#38BDF8', '#A855F7'];
    const drawMountain = (cx, peak, hw, base, alpha, face, ph) => {
        const H = base - peak;
        const bandH = H / 7;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(cx - hw, base);
        ctx.lineTo(cx - hw * 0.1, peak + H * 0.1);
        ctx.quadraticCurveTo(cx, peak - H * 0.03, cx + hw * 0.1, peak + H * 0.1);
        ctx.lineTo(cx + hw, base);
        ctx.closePath();
        ctx.save();
        ctx.clip();
        const bands = ['#FFFFFF'].concat(bandCols);
        bands.forEach((col, i) => {
            const top = peak + i * bandH;
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.moveTo(cx - hw - 10, base + 10);
            ctx.lineTo(cx - hw - 10, top);
            for (let x = cx - hw - 10; x <= cx + hw + 10; x += 12) {
                const amp = i === 0 ? 9 : 6;
                const fr = i === 0 ? 0.09 : 0.03;
                ctx.lineTo(x, top + Math.sin(x * fr + t * 1.5 + ph + i) * amp);
            }
            ctx.lineTo(cx + hw + 10, base + 10);
            ctx.closePath();
            ctx.fill();
        });
        ctx.restore();
        ctx.strokeStyle = '#7C3AED';
        ctx.lineWidth = face ? 5 : 3;
        ctx.stroke();
        ctx.restore();

        if (face) {
            const fx = cx, fy = peak + H * 0.62;
            const blink = (t * 0.5 + ph) % 4 < 0.12;
            ctx.fillStyle = '#1E293B';
            [-hw * 0.17, hw * 0.17].forEach(dx => {
                ctx.beginPath();
                ctx.ellipse(fx + dx, fy, 9, blink ? 2 : 13, 0, 0, Math.PI * 2);
                ctx.fill();
                if (!blink) {
                    ctx.fillStyle = '#FFFFFF';
                    ctx.beginPath(); ctx.arc(fx + dx - 3, fy - 5, 3.5, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#1E293B';
                }
            });
            ctx.fillStyle = 'rgba(244,114,182,0.55)';
            [-hw * 0.3, hw * 0.3].forEach(dx => {
                ctx.beginPath(); ctx.ellipse(fx + dx, fy + 18, 16, 9, 0, 0, Math.PI * 2); ctx.fill();
            });
            ctx.strokeStyle = '#1E293B';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(fx, fy + 14, 12, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
            ctx.lineCap = 'butt';
        }
    };

    // Gunung belakang pastel, lalu depan dengan wajah
    [[200, 440, 330], [880, 420, 360], [1700, 450, 330]].forEach(([x, p, w], i) =>
        drawMountain(wrap(x - parallax * 0.12, CANVAS_W + 800) - 300, p, w, 815, 0.45, false, i));
    drawMountain(wrap(540 - parallax * 0.25, CANVAS_W + 900) - 350, 300, 440, 815, 1, true, 0);
    drawMountain(wrap(1300 - parallax * 0.3, CANVAS_W + 900) - 350, 400, 320, 815, 1, true, 2);

    // Bintang kecil berkilau & hati melayang
    for (let s = 0; s < 14; s++) {
        const sx = wrap(s * 137 - parallax * 0.1, CANVAS_W + 200) - 100;
        const sy = 40 + (s * 71) % 330;
        const tw = 0.5 + 0.5 * Math.sin(t * 3 + s * 1.7);
        ctx.fillStyle = `rgba(255,255,255,${0.4 + tw * 0.6})`;
        const r = 3 + tw * 5;
        ctx.beginPath();
        ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.3, sy - r * 0.3); ctx.lineTo(sx + r, sy);
        ctx.lineTo(sx + r * 0.3, sy + r * 0.3); ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.3, sy + r * 0.3);
        ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.3, sy - r * 0.3);
        ctx.closePath(); ctx.fill();
    }
    for (let h = 0; h < 4; h++) {
        const hx = wrap(h * 480 + 100 - parallax * 0.2, CANVAS_W + 200) - 100;
        const hy = 620 - ((t * 25 + h * 90) % 260);
        const hs = 9 + h % 2 * 3;
        ctx.fillStyle = `rgba(244,114,182,${0.9 - (620 - hy) / 320})`;
        ctx.beginPath();
        ctx.arc(hx - hs * 0.5, hy, hs * 0.6, 0, Math.PI * 2);
        ctx.arc(hx + hs * 0.5, hy, hs * 0.6, 0, Math.PI * 2);
        ctx.moveTo(hx - hs * 1.05, hy + hs * 0.2);
        ctx.lineTo(hx, hy + hs * 1.3);
        ctx.lineTo(hx + hs * 1.05, hy + hs * 0.2);
        ctx.fill();
    }

    // Tanah rumput dengan bunga kecil
    const gg = ctx.createLinearGradient(0, 805, 0, 1155);
    gg.addColorStop(0, '#86EFAC');
    gg.addColorStop(1, '#4ADE80');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(-500, 1160);
    for (let x = -500; x <= CANVAS_W + 500; x += 20) {
        ctx.lineTo(x, 805 + Math.sin((x + parallax * 0.5) * 0.008) * 10);
    }
    ctx.lineTo(CANVAS_W + 500, 1160);
    ctx.closePath(); ctx.fill();
    const fl = ['#F472B6', '#FACC15', '#FFFFFF', '#A78BFA'];
    for (let f = 0; f < 18; f++) {
        const fx = wrap(f * 110 - parallax * 0.6, CANVAS_W + 200) - 100;
        const fy = 835 + (f * 43) % 150;
        ctx.fillStyle = fl[f % 4];
        for (let p = 0; p < 5; p++) {
            const a = p * Math.PI * 2 / 5 + Math.sin(t * 2 + f) * 0.1;
            ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 7, fy + Math.sin(a) * 7, 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#FDE047';
        ctx.beginPath(); ctx.arc(fx, fy, 4, 0, Math.PI * 2); ctx.fill();
    }

               } else if (sceneName === 'lotus_pond') {
    const W = CANVAS_W;
    const hy = 640; // garis cakrawala

    // Langit pagi
    const sky = ctx.createLinearGradient(0, 0, 0, hy);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(0.7, '#E0F2FE');
    sky.addColorStop(1, '#FEF3C7');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, W + 1000, hy + 500);

    // Cahaya matahari
    const sx = W * 0.72 - parallax * 0.05, sy = 360;
    const sun = ctx.createRadialGradient(sx, sy, 10, sx, sy, 380);
    sun.addColorStop(0, 'rgba(255,251,235,0.95)');
    sun.addColorStop(1, 'rgba(255,251,235,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(sx - 400, sy - 400, 800, 800);

    // Bukit jauh (2 lapis)
    const hill = (base, amp, col, speed, freq) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-500, hy);
        for (let x = -500; x <= W + 500; x += 20) {
            ctx.lineTo(x, base - (Math.sin((x - parallax * speed) * freq) * 0.5 + 0.5) * amp);
        }
        ctx.lineTo(W + 500, hy);
        ctx.closePath();
        ctx.fill();
    };
    hill(hy - 40, 150, '#A7C4D8', 0.08, 0.004);
    hill(hy, 90, '#6FA88A', 0.18, 0.007);

    // Air dengan kedalaman
    const water = ctx.createLinearGradient(0, hy, 0, 1140);
    water.addColorStop(0, '#7DD3FC');
    water.addColorStop(0.4, '#0891B2');
    water.addColorStop(1, '#155E75');
    ctx.fillStyle = water;
    ctx.fillRect(-500, hy, W + 1000, 600);

    // Kilau cahaya di air
    for (let i = 0; i < 40; i++) {
        const gx = (i * 97) % W;
        const gy = hy + 10 + ((i * 53) % 320);
        ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.35 * Math.sin(t * 3 + i)})`;
        ctx.fillRect(gx, gy, 14 + (i % 3) * 8, 2);
    }

    // Riak air
    for (let i = 0; i < 5; i++) {
        const p = (t * 0.15 + i / 5) % 1;
        const cx = 300 + i * 380 - parallax * 0.6;
        const cy = 780 + (i % 3) * 70;
        ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - p)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 20 + p * 90, (20 + p * 90) * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Helper: daun teratai (ada takik + tulang daun)
    const leaf = (x, y, r, col) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, 0.3);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, 0.15, Math.PI * 2 - 0.15);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(20,83,45,0.35)';
        ctx.lineWidth = 2;
        for (let k = 0; k < 9; k++) {
            const a = 0.5 + k * ((Math.PI * 2 - 1) / 8);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95);
            ctx.stroke();
        }
        ctx.restore();
    };

    // Helper: bunga teratai berkelopak 2 lapis
    const lotus = (x, y, s, open) => {
        for (let layer = 0; layer < 2; layer++) {
            const n = layer === 0 ? 5 : 7;
            const spread = (layer === 0 ? 1.7 : 1.2 + open * 0.7);
            ctx.fillStyle = layer === 0 ? '#FBCFE8' : '#F472B6';
            for (let k = 0; k < n; k++) {
                const ang = (k / (n - 1) - 0.5) * spread;
                const len = s * (layer === 0 ? 1 : 0.8);
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(ang);
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(-len * 0.38, -len * 0.5, 0, -len);
                ctx.quadraticCurveTo(len * 0.38, -len * 0.5, 0, 0);
                ctx.fill();
                ctx.restore();
            }
        }
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(x, y - s * 0.1, s * 0.12, 0, Math.PI * 2);
        ctx.fill();
    };

    // Baris belakang (kecil, lebih terang)
    for (let lt = 0; lt < 8; lt++) {
        const lx = 120 + lt * 270 - parallax * 0.25 + Math.sin(t * 1.5 + lt) * 4;
        const ly = hy + 90 + (lt % 3) * 28;
        leaf(lx, ly, 42, '#4ADE80');
        if (lt % 3 === 0) lotus(lx + 8, ly - 6, 26, pulse);
    }

    // Baris depan (besar, lebih gelap)
    for (let lt = 0; lt < 5; lt++) {
        const lx = 200 + lt * 350 - parallax * 0.6 + Math.sin(t * 2 + lt) * 8;
        const ly = 880 + (lt % 2) * 70;
        leaf(lx, ly, 90, '#16A34A');
        if (lt % 2 === 0) lotus(lx + 10, ly - 12, 55 + pulse * 3, pulse);
    }

    // Kabut tipis di cakrawala
    const mist = ctx.createLinearGradient(0, hy - 60, 0, hy + 90);
    mist.addColorStop(0, 'rgba(255,255,255,0)');
    mist.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    mist.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(-500, hy - 60, W + 1000, 150);

    // Capung
    const dx = W / 2 + Math.sin(t * 0.7) * 400;
    const dy = 520 + Math.sin(t * 1.9) * 40;
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dx - 14, dy);
    ctx.lineTo(dx + 14, dy);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    const wing = 6 + Math.abs(Math.sin(t * 40)) * 6;
    ctx.beginPath();
    ctx.ellipse(dx + 4, dy - 4, 12, wing * 0.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(dx - 2, dy - 4, 12, wing * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fill();

                } else if (sceneName === 'fruit_market') {
    const W = CANVAS_W;
    const groundY = 805;

    // Langit/dinding hangat
    const bg = ctx.createLinearGradient(0, 0, 0, groundY);
    bg.addColorStop(0, '#FDE68A');
    bg.addColorStop(1, '#FEF9C3');
    ctx.fillStyle = bg;
    ctx.fillRect(-500, -500, W + 1000, groundY + 500);

    // Bangunan latar (siluet pastel)
    const pastel = ['#FCA5A5', '#FDBA74', '#A7F3D0', '#BAE6FD', '#DDD6FE'];
    ctx.globalAlpha = 0.55;
    for (let b = 0; b < 10; b++) {
        const bx = b * 260 - 200 - parallax * 0.1;
        const top = groundY - 450 - (b * 67) % 150;
        ctx.fillStyle = pastel[b % 5];
        ctx.fillRect(bx, top, 240, groundY - top);
        ctx.fillStyle = '#FFFFFF';
        for (let w = 0; w < 3; w++) ctx.fillRect(bx + 30 + w * 70, top + 40, 40, 55);
    }
    ctx.globalAlpha = 1;

    // Lantai + ubin perspektif
    ctx.fillStyle = '#FDE68A';
    ctx.fillRect(-500, groundY, W + 1000, 350);
    ctx.strokeStyle = 'rgba(180,83,9,0.18)';
    ctx.lineWidth = 2;
    for (let r = 0; r < 4; r++) {
        const ty = groundY + 30 + r * r * 22;
        ctx.beginPath();
        ctx.moveTo(-500, ty);
        ctx.lineTo(W + 500, ty);
        ctx.stroke();
    }
    for (let x = -600; x < W + 600; x += 120) {
        const vx = x - (parallax * 0.6) % 120;
        ctx.beginPath();
        ctx.moveTo(vx, groundY);
        ctx.lineTo(vx + (vx - W / 2) * 0.6, groundY + 350);
        ctx.stroke();
    }

    // Helper: satu buah bulat dengan kilap
    const fruit = (x, y, r, col, stem) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.beginPath();
        ctx.ellipse(x - r * 0.35, y - r * 0.35, r * 0.28, r * 0.18, -0.7, 0, Math.PI * 2);
        ctx.fill();
        if (stem) {
            ctx.strokeStyle = '#78350F';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, y - r);
            ctx.lineTo(x + 2, y - r - 8);
            ctx.stroke();
            ctx.fillStyle = '#16A34A';
            ctx.beginPath();
            ctx.ellipse(x + 8, y - r - 6, 8, 4, -0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    // Helper: tumpukan buah di keranjang (0 apel, 1 jeruk, 2 semangka, 3 anggur)
    const pile = (cx, baseY, type) => {
        ctx.fillStyle = '#CA8A04';
        ctx.fillRect(cx - 75, baseY - 4, 150, 26);
        if (type < 2) {
            const r = 24;
            for (let row = 0; row < 3; row++) {
                const n = 3 - row;
                for (let i = 0; i < n; i++) {
                    const fx = cx + (i - (n - 1) / 2) * r * 2.1;
                    const fy = baseY - r - row * r * 1.7;
                    fruit(fx, fy, r, type === 0 ? '#DC2626' : '#F97316', type === 0);
                }
            }
        } else if (type === 2) {
            for (let i = 0; i < 2; i++) {
                const x = cx + (i ? -42 : 42);
                ctx.fillStyle = '#15803D';
                ctx.beginPath(); ctx.arc(x, baseY - 40, 38, 0, Math.PI); ctx.fill();
                ctx.fillStyle = '#F0FDF4';
                ctx.beginPath(); ctx.arc(x, baseY - 40, 34, 0, Math.PI); ctx.fill();
                ctx.fillStyle = '#EF4444';
                ctx.beginPath(); ctx.arc(x, baseY - 40, 30, 0, Math.PI); ctx.fill();
                ctx.fillStyle = '#1F2937';
                for (let sd = 0; sd < 4; sd++) {
                    ctx.beginPath();
                    ctx.ellipse(x - 16 + sd * 11, baseY - 28 + (sd % 2) * 8, 2.5, 4, 0, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        } else {
            for (let row = 0; row < 4; row++) {
                for (let i = 0; i < 4 - row; i++) {
                    fruit(cx + (i - (3 - row) / 2) * 20, baseY - 12 - row * 17, 10, '#7C3AED', false);
                }
            }
        }
    };

    // Kios
    const awnCols = ['#EF4444', '#22C55E', '#FACC15'];
    const prices = ['Rp 12rb', 'Rp 15rb', 'Rp 8rb', 'Rp 30rb'];
    const shelfCols = ['#DC2626', '#F97316', '#FACC15', '#84CC16'];
    for (let s = 0; s < 5; s++) {
        const sx = 80 + s * 480 - parallax * 0.3;
        const sw = 440;

        // Dinding belakang + rak buah
        ctx.fillStyle = '#FED7AA';
        ctx.fillRect(sx, 310, sw, groundY - 310);
        ctx.fillStyle = '#92400E';
        ctx.fillRect(sx, 520, sw, 12);
        for (let k = 0; k < 8; k++) {
            fruit(sx + 30 + k * 52, 500, 20, shelfCols[(s + k) % 4], false);
        }

        // Tiang
        ctx.fillStyle = '#78350F';
        ctx.fillRect(sx - 6, 180, 12, groundY - 180);
        ctx.fillRect(sx + sw - 6, 180, 12, groundY - 180);

        // Konter kayu
        ctx.fillStyle = '#D97706';
        ctx.fillRect(sx + 10, 690, sw - 20, groundY - 690);
        ctx.strokeStyle = 'rgba(120,53,15,0.35)';
        ctx.lineWidth = 3;
        for (let sl = 1; sl < 8; sl++) {
            ctx.beginPath();
            ctx.moveTo(sx + 10 + sl * 52, 702);
            ctx.lineTo(sx + 10 + sl * 52, groundY);
            ctx.stroke();
        }
        ctx.fillStyle = '#B45309';
        ctx.fillRect(sx, 680, sw, 22);

        // Buah di konter
        pile(sx + 120, 680, s % 4);
        pile(sx + 320, 680, (s + 1) % 4);

        // Papan harga
        const by = 735 + pulse * 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(sx + sw / 2 - 55, by, 110, 34);
        ctx.fillStyle = '#B91C1C';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(prices[s % 4], sx + sw / 2, by + 25);
        ctx.textAlign = 'left';

        // Tenda belang, tepi scallop, bergoyang
        for (let i = 0; i < 4; i++) {
            const ax = sx + i * 110;
            const col = i % 2 === 0 ? awnCols[s % 3] : '#FFFFFF';
            const sway = Math.sin(t * 1.5 + s + i) * 2;
            ctx.fillStyle = col;
            ctx.fillRect(ax, 180, 110, 130);
            ctx.beginPath();
            ctx.arc(ax + 55, 310 + sway * 0.5, 55, 0, Math.PI);
            ctx.fill();
        }

        // Bayangan di lantai
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.fillRect(sx, groundY, sw, 14);
    }

    // Bunting bendera
    const flagCols = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#F472B6'];
    const off = ((-parallax * 0.3) % 240 + 240) % 240 - 240;
    for (let x0 = off; x0 < W + 240; x0 += 240) {
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0, 120);
        ctx.quadraticCurveTo(x0 + 120, 200, x0 + 240, 120);
        ctx.stroke();
        for (let f = 1; f < 8; f++) {
            const u = f / 8;
            const fx = x0 + 240 * u;
            const fy = 120 + 160 * u * (1 - u);
            ctx.fillStyle = flagCols[f % 5];
            ctx.beginPath();
            ctx.moveTo(fx - 10, fy);
            ctx.lineTo(fx + 10, fy);
            ctx.lineTo(fx, fy + 28 + Math.sin(t * 3 + fx * 0.05) * 3);
            ctx.closePath();
            ctx.fill();
        }
    }

    // Berkas cahaya matahari
    for (let r = 0; r < 4; r++) {
        ctx.fillStyle = `rgba(255,255,255,${0.10 + 0.05 * Math.sin(t + r)})`;
        ctx.beginPath();
        ctx.moveTo(r * 260 + 100, -50);
        ctx.lineTo(r * 260 + 220, -50);
        ctx.lineTo(r * 260 + 520, groundY);
        ctx.lineTo(r * 260 + 300, groundY);
        ctx.closePath();
        ctx.fill();
    }

                } else if (sceneName === 'train_station') {
    const W = CANVAS_W;
    const railY = 758;   // titik singgung roda dengan rel
    const groundY = 805; // peron
    const rep = (speed, period) => (((-parallax * speed) % period) + period) % period;

    // Langit
    const sky = ctx.createLinearGradient(0, 0, 0, railY);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(1, '#F1F5F9');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, W + 1000, railY + 500);

    // Matahari
    const sx = W * 0.15, sy = 160;
    const glow = ctx.createRadialGradient(sx, sy, 20, sx, sy, 220);
    glow.addColorStop(0, 'rgba(254,240,138,0.9)');
    glow.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 230, sy - 230, 460, 460);
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(sx, sy, 48, 0, Math.PI * 2);
    ctx.fill();

    // Awan berarak
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let c = 0; c < 5; c++) {
        const span = W + 600;
        const cx = (((c * 420 + t * 18 - parallax * 0.05) % span) + span) % span - 300;
        const cy = 90 + (c * 53) % 140;
        ctx.beginPath();
        ctx.arc(cx, cy, 36, 0, Math.PI * 2);
        ctx.arc(cx + 40, cy - 14, 44, 0, Math.PI * 2);
        ctx.arc(cx + 85, cy, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx, cy, 85, 34);
    }

    // Bukit jauh
    const hill = (base, amp, col, speed, freq) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-500, railY);
        for (let x = -500; x <= W + 500; x += 20) {
            ctx.lineTo(x, base - (Math.sin((x - parallax * speed) * freq) * 0.5 + 0.5) * amp);
        }
        ctx.lineTo(W + 500, railY);
        ctx.closePath();
        ctx.fill();
    };
    hill(660, 140, '#86EFAC', 0.06, 0.004);
    hill(720, 90, '#4ADE80', 0.12, 0.007);

    // Bangunan stasiun
    for (let k = -1; k < Math.ceil(W / 1400) + 2; k++) {
        const bx = rep(0.2, 1400) + k * 1400 - 300;
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(bx, 400, 560, railY - 400);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(bx - 30, 405);
        ctx.lineTo(bx + 280, 300);
        ctx.lineTo(bx + 590, 405);
        ctx.closePath();
        ctx.fill();
        // papan nama
        ctx.fillStyle = '#1E40AF';
        ctx.fillRect(bx + 170, 425, 220, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STASIUN', bx + 280, 463);
        ctx.textAlign = 'left';
        // jam
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(bx + 280, 360, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 3;
        const ma = t * 0.3 - Math.PI / 2, ha = t * 0.025 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(bx + 280, 360);
        ctx.lineTo(bx + 280 + Math.cos(ma) * 22, 360 + Math.sin(ma) * 22);
        ctx.moveTo(bx + 280, 360);
        ctx.lineTo(bx + 280 + Math.cos(ha) * 14, 360 + Math.sin(ha) * 14);
        ctx.stroke();
        // jendela
        ctx.fillStyle = '#BAE6FD';
        ctx.lineWidth = 3;
        for (let w = 0; w < 3; w++) {
            ctx.fillRect(bx + 30 + w * 52, 520, 36, 50);
            ctx.strokeRect(bx + 30 + w * 52, 520, 36, 50);
            ctx.fillRect(bx + 390 + w * 52, 520, 36, 50);
            ctx.strokeRect(bx + 390 + w * 52, 520, 36, 50);
        }
        // pintu
        ctx.fillStyle = '#92400E';
        ctx.beginPath();
        ctx.roundRect(bx + 240, 560, 80, railY - 560, [40, 40, 0, 0]);
        ctx.fill();
    }

    // Tiang telegraf + kabel
    for (let k = -1; k < Math.ceil(W / 420) + 2; k++) {
        const px = rep(0.5, 420) + k * 420;
        ctx.fillStyle = '#78350F';
        ctx.fillRect(px - 4, 480, 8, railY - 480);
        ctx.fillRect(px - 30, 495, 60, 6);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, 498);
        ctx.quadraticCurveTo(px + 210, 545, px + 420, 498);
        ctx.stroke();
    }

    // Rel: ballast, bantalan, batang rel
    ctx.fillStyle = '#A8A29E';
    ctx.fillRect(-500, railY, W + 1000, groundY - railY);
    ctx.fillStyle = '#92400E';
    for (let x = rep(0.6, 44) - 44; x < W + 44; x += 44) {
        ctx.fillRect(x, 768, 28, 12);
    }
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(-500, railY, W + 1000, 6);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(-500, railY + 6, W + 1000, 2);

    // Lampu sinyal
    const green = Math.sin(t * 0.5) > 0;
    for (let k = -1; k < Math.ceil(W / 1300) + 2; k++) {
        const gx = rep(0.5, 1300) + k * 1300 + 300;
        ctx.fillStyle = '#475569';
        ctx.fillRect(gx, 600, 8, railY - 600);
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.roundRect(gx - 10, 560, 28, 62, 6);
        ctx.fill();
        ctx.fillStyle = green ? '#7F1D1D' : '#EF4444';
        ctx.beginPath(); ctx.arc(gx + 4, 578, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = green ? '#22C55E' : '#14532D';
        ctx.beginPath(); ctx.arc(gx + 4, 604, 9, 0, Math.PI * 2); ctx.fill();
    }

    // Helper: roda berputar
    const wheel = (x, y, r, ang) => {
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 3;
        for (let s = 0; s < 4; s++) {
            const a = ang + s * Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55);
            ctx.stroke();
        }
    };

    // Kereta mainan: 3 gerbong + lokomotif
    const L = 760;
    const period = W + L + 200;
    const trainX = (((t * 260 - parallax * 0.35) % period) + period) % period - L - 100;
    const rollAng = trainX / 20;
    const bob = Math.sin(t * 12) * 1.5;
    const wagonCols = ['#3B82F6', '#FACC15', '#22C55E'];
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 4;

    ctx.save();
    ctx.translate(0, bob);
    for (let i = 0; i < 3; i++) {
        const wx = trainX + i * 180;
        ctx.fillStyle = wagonCols[i];
        ctx.beginPath(); ctx.roundRect(wx, 625, 170, 110, 14); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath(); ctx.roundRect(wx - 4, 615, 178, 18, 8); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fillRect(wx + 2, 705, 166, 10);
        ctx.fillStyle = '#BAE6FD';
        ctx.lineWidth = 3;
        for (let w = 0; w < 3; w++) {
            ctx.beginPath(); ctx.roundRect(wx + 18 + w * 50, 650, 38, 34, 6); ctx.fill(); ctx.stroke();
        }
        ctx.lineWidth = 4;
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(wx + 170, 710, 12, 8);
    }

    // Lokomotif
    const lx = trainX + 540;
    ctx.fillStyle = '#EF4444';
    ctx.beginPath(); ctx.roundRect(lx + 70, 655, 150, 80, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(lx + 140, 657, 10, 76);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(lx + 105, 655, 20, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(lx + 165, 612, 26, 46);
    ctx.beginPath(); ctx.roundRect(lx + 158, 602, 40, 14, 5); ctx.fill();
    ctx.fillStyle = '#1D4ED8';
    ctx.beginPath(); ctx.roundRect(lx, 612, 90, 123, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#BAE6FD';
    ctx.beginPath(); ctx.roundRect(lx + 16, 635, 52, 40, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath(); ctx.roundRect(lx - 8, 598, 106, 18, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(lx + 220, 735); ctx.lineTo(lx + 248, 735); ctx.lineTo(lx + 220, 705);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // lampu depan
    const lamp = ctx.createRadialGradient(lx + 224, 690, 4, lx + 224, 690, 60);
    lamp.addColorStop(0, 'rgba(254,240,138,0.8)');
    lamp.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(lx + 164, 630, 120, 120);
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath(); ctx.arc(lx + 222, 690, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Roda + batang penggerak
    for (let i = 0; i < 3; i++) {
        const wx = trainX + i * 180;
        wheel(wx + 38, 740, 18, rollAng);
        wheel(wx + 132, 740, 18, rollAng);
    }
    wheel(lx + 55, 736, 22, rollAng);
    wheel(lx + 125, 736, 22, rollAng);
    wheel(lx + 195, 742, 16, rollAng);
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(lx + 55 + Math.cos(rollAng) * 10, 736 + Math.sin(rollAng) * 10);
    ctx.lineTo(lx + 125 + Math.cos(rollAng) * 10, 736 + Math.sin(rollAng) * 10);
    ctx.stroke();

    // Asap cerobong (mengepul ke belakang)
    for (let i = 0; i < 7; i++) {
        const p = (t * 0.7 + i / 7) % 1;
        ctx.fillStyle = `rgba(241,245,249,${0.75 * (1 - p)})`;
        ctx.beginPath();
        ctx.arc(lx + 178 - p * 160, 598 - p * 150, 12 + p * 32, 0, Math.PI * 2);
        ctx.fill();
    }

    // Peron
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(-500, groundY, W + 1000, 350);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(-500, groundY, W + 1000, 6);
    ctx.fillStyle = '#FACC15';
    for (let x = rep(1, 60) - 60; x < W + 60; x += 60) {
        ctx.fillRect(x, 818, 36, 8);
    }

    // Lampu peron
    for (let k = -1; k < Math.ceil(W / 700) + 2; k++) {
        const lpx = rep(0.8, 700) + k * 700 + 150;
        ctx.fillStyle = '#334155';
        ctx.fillRect(lpx, 560, 8, groundY - 560);
        const lg = ctx.createRadialGradient(lpx + 4, 550, 2, lpx + 4, 550, 50);
        lg.addColorStop(0, 'rgba(254,240,138,0.7)');
        lg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(lpx - 50, 500, 108, 100);
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(lpx + 4, 550, 13, 0, Math.PI * 2); ctx.fill();
    }

                } else if (sceneName === 'cheerful_city') {
    const W = CANVAS_W;
    const groundY = 805;
    const m = (n, k) => ((n % k) + k) % k;
    const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const rep = (speed, period) => m(-parallax * speed, period);

    // Langit
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    sky.addColorStop(0, '#38BDF8');
    sky.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, W + 1000, groundY + 500);

    // Matahari
    const sx = W * 0.85, sy = 150;
    const glow = ctx.createRadialGradient(sx, sy, 20, sx, sy, 200);
    glow.addColorStop(0, 'rgba(254,240,138,0.9)');
    glow.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 210, sy - 210, 420, 420);
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(sx, sy, 44, 0, Math.PI * 2);
    ctx.fill();

    // Awan berarak
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let c = 0; c < 5; c++) {
        const cx = m(c * 420 + t * 16 - parallax * 0.05, W + 600) - 300;
        const cy = 80 + (c * 53) % 130;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.arc(cx + 38, cy - 14, 42, 0, Math.PI * 2);
        ctx.arc(cx + 80, cy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx, cy, 80, 32);
    }

    // Balon udara melayang
    const balCols = ['#F472B6', '#FBBF24', '#34D399'];
    for (let i = 0; i < 3; i++) {
        const bx = m(W * (0.2 + 0.3 * i) - parallax * 0.1 + Math.sin(t * 0.8 + i) * 30, W + 300) - 150;
        const by = 230 + i * 45 + Math.sin(t * 1.1 + i * 2) * 20;
        ctx.strokeStyle = 'rgba(30,41,59,0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by + 24);
        ctx.lineTo(bx, by + 90);
        ctx.stroke();
        ctx.fillStyle = balCols[i];
        ctx.beginPath();
        ctx.ellipse(bx, by, 22, 27, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.beginPath();
        ctx.ellipse(bx - 8, by - 10, 5, 8, -0.5, 0, Math.PI * 2);
        ctx.fill();
    }

    // Burung terbang
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
        const bx = m(i * 620 + t * 70, W + 400) - 200;
        const by = 120 + i * 55 + Math.sin(t * 2 + i) * 10;
        const fl = Math.sin(t * 10 + i) * 8;
        ctx.beginPath();
        ctx.moveTo(bx - 14, by);
        ctx.quadraticCurveTo(bx - 7, by - 6 - fl, bx, by);
        ctx.quadraticCurveTo(bx + 7, by - 6 - fl, bx + 14, by);
        ctx.stroke();
    }

    // Siluet kota jauh
    {
        const s = parallax * 0.12, base = Math.floor(s / 150), off = s - base * 150;
        ctx.fillStyle = 'rgba(147,197,253,0.55)';
        for (let k = -1; k < Math.ceil(W / 150) + 2; k++) {
            const h = 300 + rnd(base + k + 50) * 260;
            ctx.fillRect(k * 150 - off, groundY - h, 120, h);
        }
    }

    // Gedung warna-warni (indeks dunia supaya tetap konsisten saat scroll)
    const bldCols = ['#F472B6', '#60A5FA', '#FBBF24', '#34D399', '#A78BFA'];
    {
        const s = parallax * 0.35, base = Math.floor(s / 270), off = s - base * 270;
        for (let k = -1; k < Math.ceil(W / 270) + 2; k++) {
            const wi = base + k;
            const bx = 120 + k * 270 - off;
            const bh = 280 + Math.floor(rnd(wi + 1) * 3) * 95;
            const by = groundY - bh;
            const ci = Math.floor(rnd(wi) * 5);
            const col = bldCols[ci];
            const roof = Math.floor(rnd(wi + 2) * 4);
            ctx.strokeStyle = '#1E293B';
            ctx.lineWidth = 4;

            // dinding + bayangan sisi
            ctx.fillStyle = col;
            ctx.fillRect(bx, by, 190, bh);
            ctx.fillStyle = 'rgba(0,0,0,0.08)';
            ctx.fillRect(bx + 150, by, 40, bh);
            ctx.strokeRect(bx, by, 190, bh);

            // atap
            if (roof === 0) {
                ctx.fillStyle = '#1E293B';
                ctx.fillRect(bx - 6, by - 14, 202, 14);
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(bx + 95, by - 14);
                ctx.lineTo(bx + 95, by - 60);
                ctx.stroke();
                ctx.fillStyle = Math.sin(t * 4 + wi) > 0 ? '#EF4444' : '#7F1D1D';
                ctx.beginPath();
                ctx.arc(bx + 95, by - 62, 5, 0, Math.PI * 2);
                ctx.fill();
            } else if (roof === 1) {
                ctx.fillStyle = '#EF4444';
                ctx.beginPath();
                ctx.moveTo(bx - 10, by);
                ctx.lineTo(bx + 95, by - 70);
                ctx.lineTo(bx + 200, by);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else if (roof === 2) {
                ctx.fillStyle = '#FDE68A';
                ctx.beginPath();
                ctx.arc(bx + 95, by, 60, Math.PI, 0);
                ctx.fill();
                ctx.stroke();
            } else {
                ctx.fillStyle = '#92400E';
                ctx.fillRect(bx + 60, by - 50, 70, 50);
                ctx.strokeRect(bx + 60, by - 50, 70, 50);
                ctx.fillStyle = '#EF4444';
                ctx.beginPath();
                ctx.moveTo(bx + 52, by - 50);
                ctx.lineTo(bx + 95, by - 76);
                ctx.lineTo(bx + 138, by - 50);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }

            // jendela (nyala/mati bergantian) + balkon bunga
            ctx.lineWidth = 3;
            for (let row = 0, wy = by + 35; wy < groundY - 135; wy += 65, row++) {
                for (let c = 0; c < 2; c++) {
                    const wx = bx + 32 + c * 88;
                    const lit = rnd(wi * 31 + row * 7 + c * 3 + Math.floor(t / 4)) > 0.35;
                    ctx.fillStyle = lit ? '#FEF08A' : '#BFDBFE';
                    ctx.fillRect(wx, wy, 36, 36);
                    ctx.strokeRect(wx, wy, 36, 36);
                }
                if (rnd(wi * 13 + row) > 0.75) {
                    ctx.fillStyle = '#1E293B';
                    ctx.fillRect(bx + 26, wy + 36, 48, 6);
                    ctx.fillStyle = '#F472B6';
                    for (let f = 0; f < 4; f++) {
                        ctx.beginPath();
                        ctx.arc(bx + 34 + f * 11, wy + 32, 5, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            // lantai dasar: tenda toko, etalase, pintu
            ctx.lineWidth = 3;
            const sc = bldCols[(ci + 2) % 5];
            for (let i = 0; i < 6; i++) {
                ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : sc;
                ctx.fillRect(bx - 6 + i * 33.7, groundY - 100, 34, 22);
            }
            ctx.strokeRect(bx - 6, groundY - 100, 202, 22);
            ctx.fillStyle = '#BAE6FD';
            ctx.fillRect(bx + 14, groundY - 70, 44, 42);
            ctx.strokeRect(bx + 14, groundY - 70, 44, 42);
            ctx.fillRect(bx + 132, groundY - 70, 44, 42);
            ctx.strokeRect(bx + 132, groundY - 70, 44, 42);
            ctx.fillStyle = '#92400E';
            ctx.beginPath();
            ctx.roundRect(bx + 70, groundY - 72, 50, 72, [25, 25, 0, 0]);
            ctx.fill();
            ctx.stroke();
        }
    }

    // Trotoar
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(-500, groundY, W + 1000, 50);
    ctx.strokeStyle = 'rgba(71,85,105,0.25)';
    ctx.lineWidth = 2;
    for (let x = rep(1, 90) - 90; x < W + 90; x += 90) {
        ctx.beginPath();
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, groundY + 50);
        ctx.stroke();
    }
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(-500, groundY + 50, W + 1000, 6);

    // Pohon di trotoar
    for (let k = -1; k < Math.ceil(W / 540) + 2; k++) {
        const tx = rep(0.8, 540) + k * 540 + 60;
        ctx.fillStyle = '#92400E';
        ctx.fillRect(tx - 6, 775, 12, 62);
        ctx.fillStyle = '#16A34A';
        ctx.beginPath();
        ctx.arc(tx, 735, 42, 0, Math.PI * 2);
        ctx.arc(tx - 32, 765, 34, 0, Math.PI * 2);
        ctx.arc(tx + 32, 765, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(134,239,172,0.55)';
        ctx.beginPath();
        ctx.arc(tx - 12, 722, 20, 0, Math.PI * 2);
        ctx.fill();
    }

    // Lampu jalan
    for (let k = -1; k < Math.ceil(W / 540) + 2; k++) {
        const lx = rep(0.8, 540) + k * 540 + 330;
        ctx.fillStyle = '#334155';
        ctx.fillRect(lx - 3, 640, 6, 197);
        ctx.fillRect(lx - 3, 640, 26, 5);
        const a = 0.55 + 0.15 * Math.sin(t * 2 + k);
        const lg = ctx.createRadialGradient(lx + 22, 656, 2, lx + 22, 656, 48);
        lg.addColorStop(0, `rgba(254,240,138,${a})`);
        lg.addColorStop(1, 'rgba(254,240,138,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(lx - 30, 610, 104, 90);
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(lx + 22, 654, 9, 0, Math.PI * 2);
        ctx.fill();
    }

    // Jalan raya
    ctx.fillStyle = '#475569';
    ctx.fillRect(-500, groundY + 56, W + 1000, 350);
    ctx.fillStyle = '#FACC15';
    for (let x = rep(1, 100) - 100; x < W + 100; x += 100) {
        ctx.fillRect(x, 1005, 56, 10);
    }
    // zebra cross
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let k = -1; k < Math.ceil(W / 1500) + 2; k++) {
        const zx = rep(1, 1500) + k * 1500 + 500;
        for (let i = 0; i < 5; i++) ctx.fillRect(zx, 875 + i * 26, 150, 14);
    }

    // Mobil mainan berlalu-lalang
    const carCols = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6'];
    const cars = [
        { y: 960, dir: 1, sp: 160, off: 0 },
        { y: 960, dir: 1, sp: 160, off: 900 },
        { y: 1075, dir: -1, sp: 120, off: 400 }
    ];
    cars.forEach((c, i) => {
        const x = m(c.off + c.dir * t * c.sp, W + 600) - 300;
        ctx.save();
        ctx.translate(c.dir > 0 ? x : x + 120, c.y);
        ctx.scale(c.dir, 1);
        ctx.fillStyle = carCols[i % 4];
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(0, -40, 120, 36, 10); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(24, -68, 66, 32, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#BAE6FD';
        ctx.fillRect(32, -62, 22, 20);
        ctx.fillRect(60, -62, 22, 20);
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(114, -26, 5, 0, Math.PI * 2); ctx.fill();
        [28, 92].forEach((wx) => {
            ctx.fillStyle = '#1E293B';
            ctx.beginPath(); ctx.arc(wx, -4, 13, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#E2E8F0';
            ctx.beginPath(); ctx.arc(wx, -4, 5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
    });

               } else if (sceneName === 'tropical_island') {
    const W = CANVAS_W;
    const hy = 590;      // cakrawala
    const groundY = 805; // pasir kering
    const m = (n, k) => ((n % k) + k) % k;
    const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const rep = (speed, period) => m(-parallax * speed, period);

    // Langit
    const sky = ctx.createLinearGradient(0, 0, 0, hy);
    sky.addColorStop(0, '#0284C7');
    sky.addColorStop(0.6, '#38BDF8');
    sky.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, W + 1000, hy + 500);

    // Matahari
    const sx = W * 0.72, sy = 230;
    const glow = ctx.createRadialGradient(sx, sy, 20, sx, sy, 260);
    glow.addColorStop(0, 'rgba(254,240,138,0.9)');
    glow.addColorStop(1, 'rgba(254,240,138,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 270, sy - 270, 540, 540);
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(sx, sy, 46, 0, Math.PI * 2);
    ctx.fill();

    // Awan
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let c = 0; c < 4; c++) {
        const cx = m(c * 520 + t * 10 - parallax * 0.04, W + 600) - 300;
        const cy = 100 + (c * 47) % 150;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.arc(cx + 40, cy - 16, 44, 0, Math.PI * 2);
        ctx.arc(cx + 84, cy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx, cy, 84, 32);
    }

    // Burung camar
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
        const bx = m(i * 700 + t * 60, W + 400) - 200;
        const by = 150 + i * 50 + Math.sin(t * 2 + i) * 10;
        const fl = Math.sin(t * 9 + i) * 8;
        ctx.beginPath();
        ctx.moveTo(bx - 16, by);
        ctx.quadraticCurveTo(bx - 8, by - 6 - fl, bx, by);
        ctx.quadraticCurveTo(bx + 8, by - 6 - fl, bx + 16, by);
        ctx.stroke();
    }

    // Pulau jauh + kelapa mini
    for (let k = -1; k < Math.ceil(W / 1300) + 2; k++) {
        const ix = rep(0.05, 1300) + k * 1300 + 350;
        ctx.fillStyle = 'rgba(15,118,110,0.85)';
        ctx.beginPath();
        ctx.ellipse(ix, hy + 4, 190, 62, 0, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#115E59';
        ctx.lineWidth = 4;
        for (let p = 0; p < 3; p++) {
            const tx = ix - 50 + p * 55;
            ctx.beginPath();
            ctx.moveTo(tx, hy - 50);
            ctx.lineTo(tx + 4, hy - 90);
            ctx.stroke();
            ctx.lineWidth = 3;
            for (let f = 0; f < 5; f++) {
                const a = Math.PI + 0.2 + (f / 4) * (Math.PI - 0.4);
                ctx.beginPath();
                ctx.moveTo(tx + 4, hy - 90);
                ctx.lineTo(tx + 4 + Math.cos(a) * 22, hy - 90 + Math.sin(a) * 12 + 8);
                ctx.stroke();
            }
            ctx.lineWidth = 4;
        }
    }

    // Perahu layar di cakrawala
    {
        const bx = m(t * 10 + 300 - parallax * 0.08, W + 300) - 150;
        const by = hy + 6 + Math.sin(t * 1.5) * 2;
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.moveTo(bx - 28, by);
        ctx.lineTo(bx + 28, by);
        ctx.lineTo(bx + 18, by + 10);
        ctx.lineTo(bx - 18, by + 10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(bx, by - 46);
        ctx.lineTo(bx + 22, by - 4);
        ctx.lineTo(bx, by - 4);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx - 3, by - 38);
        ctx.lineTo(bx - 22, by - 4);
        ctx.lineTo(bx - 3, by - 4);
        ctx.closePath();
        ctx.fill();
    }

    // Pasir basah
    ctx.fillStyle = '#E8D08C';
    ctx.fillRect(-500, 760, W + 1000, 50);

    // Laut: dalam di cakrawala, dangkal di pantai
    const shoreY = (x) => 782 + Math.sin(x * 0.012 + t * 1.5) * 8 + Math.sin(t * 0.9) * 6;
    const sea = ctx.createLinearGradient(0, hy, 0, 790);
    sea.addColorStop(0, '#0E7490');
    sea.addColorStop(0.45, '#14B8A6');
    sea.addColorStop(1, '#99F6E4');
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.moveTo(-500, hy);
    ctx.lineTo(W + 500, hy);
    for (let x = W + 500; x >= -500; x -= 20) ctx.lineTo(x, shoreY(x));
    ctx.closePath();
    ctx.fill();

    // Kilau matahari di air
    for (let i = 0; i < 18; i++) {
        const gy = hy + 8 + i * 9;
        const w = 20 + i * 5;
        const gx = sx + Math.sin(t * 3 + i) * (10 + i * 3);
        ctx.fillStyle = `rgba(255,255,255,${0.55 - i * 0.02})`;
        ctx.fillRect(gx - w / 2, gy, w, 3);
    }

    // Garis ombak bergerak
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    for (let r = 0; r < 4; r++) {
        const wy = hy + 25 + r * 38;
        ctx.lineWidth = 2 + r * 0.4;
        for (let i = 0; i < 12; i++) {
            const wx = m(i * 180 + r * 60 + t * (6 + r * 2) - parallax * (0.1 + 0.04 * r), W + 200) - 100;
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.quadraticCurveTo(wx + 25, wy - 5 - r, wx + 50, wy);
            ctx.stroke();
        }
    }

    // Buih di tepi pantai
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let x = -500; x <= W + 500; x += 20) {
        if (x === -500) ctx.moveTo(x, shoreY(x));
        else ctx.lineTo(x, shoreY(x));
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = -500; x <= W + 500; x += 20) {
        const y = shoreY(x) - 16;
        if (x === -500) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Pasir kering
    const sand = ctx.createLinearGradient(0, groundY, 0, 1140);
    sand.addColorStop(0, '#FEF3C7');
    sand.addColorStop(1, '#FDE68A');
    ctx.fillStyle = sand;
    ctx.fillRect(-500, groundY, W + 1000, 350);

    // Bintik pasir
    ctx.fillStyle = 'rgba(180,140,60,0.35)';
    for (let i = 0; i < 70; i++) {
        const dx = m(i * 163 - parallax * 0.4, W + 200) - 100;
        const dy = groundY + 15 + rnd(i) * 300;
        ctx.beginPath();
        ctx.arc(dx, dy, 1.5 + rnd(i + 9) * 1.5, 0, Math.PI * 2);
        ctx.fill();
    }

    // Kerang + bintang laut
    for (let k = -1; k < Math.ceil(W / 520) + 2; k++) {
        const kx = rep(0.4, 520) + k * 520 + 120;
        const ky = groundY + 70;
        ctx.fillStyle = '#FBCFE8';
        ctx.beginPath();
        ctx.moveTo(kx, ky);
        ctx.arc(kx, ky, 15, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#F472B6';
        ctx.lineWidth = 2;
        for (let r = 0; r < 4; r++) {
            const a = Math.PI + 0.4 + r * 0.78;
            ctx.beginPath();
            ctx.moveTo(kx, ky);
            ctx.lineTo(kx + Math.cos(a) * 15, ky + Math.sin(a) * 15);
            ctx.stroke();
        }
        const sx2 = kx + 260, sy2 = groundY + 150;
        ctx.fillStyle = '#FB923C';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const rr = i % 2 === 0 ? 18 : 7;
            const a = -Math.PI / 2 + i * Math.PI / 5;
            const px = sx2 + Math.cos(a) * rr, py = sy2 + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }

    // Payung pantai + tikar
    for (let k = -1; k < Math.ceil(W / 1280) + 2; k++) {
        const ux = rep(0.4, 1280) + k * 1280 + 560;
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.moveTo(ux - 70, groundY + 120);
        ctx.lineTo(ux + 90, groundY + 120);
        ctx.lineTo(ux + 110, groundY + 155);
        ctx.lineTo(ux - 90, groundY + 155);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(ux - 80, groundY + 134, 180, 6);
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(ux, groundY + 130);
        ctx.lineTo(ux + 10, groundY - 60);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#EF4444' : '#FFFFFF';
            ctx.beginPath();
            ctx.moveTo(ux + 10, groundY - 60);
            ctx.arc(ux + 10, groundY - 60, 90, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6);
            ctx.closePath();
            ctx.fill();
        }
    }

    // Kepiting berjalan menyamping
    {
        const cx = m(t * 28, W + 200) - 100;
        const cy = groundY + 210;
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
            const off = Math.sin(t * 12 + i) * 4;
            ctx.beginPath(); ctx.moveTo(cx - 14, cy + 4); ctx.lineTo(cx - 30 - i * 3, cy + 14 + off); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx + 14, cy + 4); ctx.lineTo(cx + 30 + i * 3, cy + 14 - off); ctx.stroke();
        }
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.ellipse(cx, cy, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx - 32, cy - 12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 32, cy - 12, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(cx - 7, cy - 14, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7, cy - 14, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.arc(cx - 7, cy - 14, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7, cy - 14, 2, 0, Math.PI * 2); ctx.fill();
    }

    // Helper: pohon kelapa
    const palm = (px, baseY, topX, topY, sway) => {
        const cxp = px + (topX - px) * 0.15 + sway * 0.3;
        const cyp = baseY - (baseY - topY) * 0.55;
        const tx = topX + sway, ty = topY;
        // batang beruas
        let prevx = px, prevy = baseY;
        for (let i = 1; i <= 14; i++) {
            const u = i / 14;
            const x = (1 - u) * (1 - u) * px + 2 * u * (1 - u) * cxp + u * u * tx;
            const y = (1 - u) * (1 - u) * baseY + 2 * u * (1 - u) * cyp + u * u * ty;
            ctx.strokeStyle = i % 2 ? '#92400E' : '#7C2D12';
            ctx.lineWidth = 22 - u * 10;
            ctx.beginPath();
            ctx.moveTo(prevx, prevy);
            ctx.lineTo(x, y);
            ctx.stroke();
            prevx = x;
            prevy = y;
        }
        // buah kelapa
        ctx.fillStyle = '#78350F';
        [[-9, 12], [9, 14], [0, 20]].forEach(([dx, dy]) => {
            ctx.beginPath();
            ctx.arc(tx + dx, ty + dy, 9, 0, Math.PI * 2);
            ctx.fill();
        });
        // daun melengkung menjuntai
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI - 0.3 + (i / 8) * (Math.PI + 0.6) + Math.sin(t * 2.5 + i) * 0.05 + sway * 0.004;
            const c = Math.cos(ang), s = Math.sin(ang);
            const len = 125;
            const ex = tx + c * len, ey = ty + s * len * 0.7 + 70 * c * c;
            const qx = tx + c * len * 0.55, qy = ty + s * len * 0.9 - 25;
            ctx.fillStyle = i % 2 ? '#16A34A' : '#22C55E';
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.quadraticCurveTo(qx, qy, ex, ey);
            ctx.quadraticCurveTo(qx, qy + 28, tx, ty);
            ctx.fill();
            ctx.strokeStyle = '#14532D';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.quadraticCurveTo(qx, qy + 12, ex, ey);
            ctx.stroke();
        }
    };

    // Pohon kelapa (indeks dunia supaya konsisten saat scroll)
    {
        const s = parallax * 0.4, base = Math.floor(s / 640), off = s - base * 640;
        for (let k = -1; k < Math.ceil(W / 640) + 2; k++) {
            const wi = base + k;
            const px = 280 + k * 640 - off;
            const topY = 400 + rnd(wi + 3) * 70;
            const topX = px + (rnd(wi + 7) - 0.5) * 200;
            palm(px, groundY + 25, topX, topY, Math.sin(t * 2.5 + wi) * 16);
        }
    }

                } else if (sceneName === 'bunny_garden') {
    const W = CANVAS_W;
    const groundY = 805;
    const m = (n, k) => ((n % k) + k) % k;
    const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const rep = (speed, period) => m(-parallax * speed, period);

    // Langit
    const sky = ctx.createLinearGradient(0, 0, 0, 700);
    sky.addColorStop(0, '#BAE6FD');
    sky.addColorStop(1, '#ECFCCB');
    ctx.fillStyle = sky;
    ctx.fillRect(-500, -500, W + 1000, 1200);

    // Matahari lembut
    const sx = W * 0.8, sy = 140;
    const glow = ctx.createRadialGradient(sx, sy, 15, sx, sy, 200);
    glow.addColorStop(0, 'rgba(254,249,195,0.95)');
    glow.addColorStop(1, 'rgba(254,249,195,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - 210, sy - 210, 420, 420);
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath();
    ctx.arc(sx, sy, 38, 0, Math.PI * 2);
    ctx.fill();

    // Awan
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let c = 0; c < 4; c++) {
        const cx = m(c * 500 + t * 9 - parallax * 0.04, W + 600) - 300;
        const cy = 90 + (c * 51) % 140;
        ctx.beginPath();
        ctx.arc(cx, cy, 32, 0, Math.PI * 2);
        ctx.arc(cx + 38, cy - 14, 40, 0, Math.PI * 2);
        ctx.arc(cx + 78, cy, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx, cy, 78, 30);
    }

    // Bukit jauh
    const hill = (base, amp, col, speed, freq) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(-500, 700);
        for (let x = -500; x <= W + 500; x += 20) {
            ctx.lineTo(x, base - (Math.sin((x - parallax * speed) * freq) * 0.5 + 0.5) * amp);
        }
        ctx.lineTo(W + 500, 700);
        ctx.closePath();
        ctx.fill();
    };
    hill(640, 110, '#BBF7D0', 0.08, 0.004);
    hill(675, 70, '#86EFAC', 0.15, 0.007);

    // Pohon kecil jauh
    for (let k = -1; k < Math.ceil(W / 420) + 2; k++) {
        const tx = rep(0.2, 420) + k * 420 + 80;
        ctx.fillStyle = '#92400E';
        ctx.fillRect(tx - 4, 640, 8, 56);
        ctx.fillStyle = '#4ADE80';
        ctx.beginPath();
        ctx.arc(tx, 620, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.beginPath();
        ctx.arc(tx - 12, 608, 14, 0, Math.PI * 2);
        ctx.fill();
    }

    // Halaman belakang (di balik pagar)
    ctx.fillStyle = '#BBF7D0';
    ctx.fillRect(-500, 690, W + 1000, 120);

    // Semak berbunga di balik pagar
    {
        const s = parallax * 0.45, base = Math.floor(s / 330), off = s - base * 330;
        for (let k = -1; k < Math.ceil(W / 330) + 2; k++) {
            const wi = base + k;
            const bx = k * 330 - off + 100;
            const r = 38 + rnd(wi + 11) * 22;
            ctx.fillStyle = '#22C55E';
            ctx.beginPath();
            ctx.arc(bx, 690 - r * 0.3, r, 0, Math.PI * 2);
            ctx.arc(bx - r * 0.8, 690, r * 0.75, 0, Math.PI * 2);
            ctx.arc(bx + r * 0.8, 690, r * 0.75, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(134,239,172,0.55)';
            ctx.beginPath();
            ctx.arc(bx - r * 0.25, 690 - r * 0.6, r * 0.4, 0, Math.PI * 2);
            ctx.fill();
            for (let f = 0; f < 5; f++) {
                ctx.fillStyle = f % 2 ? '#FFFFFF' : '#F9A8D4';
                ctx.beginPath();
                ctx.arc(bx + (rnd(wi * 7 + f) - 0.5) * r * 2, 690 - rnd(wi * 5 + f) * r, 4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    // Pagar putih berujung runcing (rel di belakang tiang)
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 3;
    ctx.fillRect(-500, 700, W + 1000, 22);
    ctx.fillRect(-500, 760, W + 1000, 22);
    ctx.beginPath();
    ctx.moveTo(-500, 700); ctx.lineTo(W + 500, 700);
    ctx.moveTo(-500, 722); ctx.lineTo(W + 500, 722);
    ctx.moveTo(-500, 760); ctx.lineTo(W + 500, 760);
    ctx.moveTo(-500, 782); ctx.lineTo(W + 500, 782);
    ctx.stroke();
    for (let fx = rep(0.45, 110) - 110; fx < W + 110; fx += 110) {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(fx, 672);
        ctx.lineTo(fx + 16, 648);
        ctx.lineTo(fx + 32, 672);
        ctx.lineTo(fx + 32, 810);
        ctx.lineTo(fx, 810);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        ctx.fillRect(fx + 22, 672, 10, 138);
    }

    // Rumput depan + garis potongan rumput
    const lawn = ctx.createLinearGradient(0, groundY, 0, 1140);
    lawn.addColorStop(0, '#86EFAC');
    lawn.addColorStop(0.5, '#4ADE80');
    lawn.addColorStop(1, '#22C55E');
    ctx.fillStyle = lawn;
    ctx.fillRect(-500, groundY, W + 1000, 350);
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let x = rep(0.6, 320) - 320; x < W + 320; x += 320) {
        ctx.fillRect(x, groundY, 160, 350);
    }

    // Helper: wortel (daun di atas, ujung runcing ke bawah)
    const carrot = (x, y, s, rot) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot || 0);
        ctx.scale(s, s);
        ctx.fillStyle = '#22C55E';
        [-0.5, 0, 0.5].forEach((l) => {
            ctx.save();
            ctx.rotate(l);
            ctx.beginPath();
            ctx.ellipse(0, -12, 4, 12, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.quadraticCurveTo(0, -4, 8, 0);
        ctx.lineTo(0, 34);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#C2410C';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-4, 9); ctx.lineTo(1, 9);
        ctx.moveTo(-1, 18); ctx.lineTo(4, 18);
        ctx.stroke();
        ctx.restore();
    };

    // Rumah kelinci + mangkuk + petak wortel + petak kubis
    const gy = groundY + 20;
    for (let k = -1; k < Math.ceil(W / 1700) + 2; k++) {
        const hx = rep(0.6, 1700) + k * 1700 + 300;

        // bayangan
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath();
        ctx.ellipse(hx + 130, gy + 4, 165, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // dinding papan kayu
        ctx.fillStyle = '#FCD9A8';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(hx, gy - 150, 260, 150, 8); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(180,83,9,0.25)';
        ctx.lineWidth = 2;
        for (let p = 1; p < 8; p++) {
            ctx.beginPath();
            ctx.moveTo(hx + p * 32.5, gy - 148);
            ctx.lineTo(hx + p * 32.5, gy - 2);
            ctx.stroke();
        }

        // telinga kelinci di puncak atap (bergoyang)
        const ea = Math.sin(t * 1.5 + k) * 0.08;
        for (let e = 0; e < 2; e++) {
            ctx.save();
            ctx.translate(hx + 112 + e * 36, gy - 245);
            ctx.rotate((e ? 0.18 : -0.18) + ea);
            ctx.fillStyle = '#FFFFFF';
            ctx.strokeStyle = '#CBD5E1';
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(0, -28, 14, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FBCFE8';
            ctx.beginPath(); ctx.ellipse(0, -26, 7, 24, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        // atap
        ctx.fillStyle = '#F87171';
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(hx - 25, gy - 148);
        ctx.lineTo(hx + 130, gy - 250);
        ctx.lineTo(hx + 285, gy - 148);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(hx + 20, gy - 160); ctx.lineTo(hx + 130, gy - 232); ctx.lineTo(hx + 240, gy - 160);
        ctx.stroke();

        // jendela gable
        ctx.fillStyle = '#BAE6FD';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(hx + 130, gy - 192, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // jendela + kotak bunga
        ctx.fillStyle = '#BAE6FD';
        ctx.beginPath(); ctx.roundRect(hx + 25, gy - 118, 52, 46, 6); ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(hx + 51, gy - 118); ctx.lineTo(hx + 51, gy - 72);
        ctx.moveTo(hx + 25, gy - 95); ctx.lineTo(hx + 77, gy - 95);
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.fillRect(hx + 20, gy - 70, 62, 14);
        for (let f = 0; f < 5; f++) {
            ctx.fillStyle = f % 2 ? '#F472B6' : '#FACC15';
            ctx.beginPath();
            ctx.arc(hx + 30 + f * 11, gy - 74, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // pintu bulat
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.roundRect(hx + 98, gy - 102, 64, 102, [32, 32, 0, 0]); ctx.fill();
        ctx.fillStyle = '#7C2D12';
        ctx.beginPath(); ctx.roundRect(hx + 106, gy - 94, 48, 94, [24, 24, 0, 0]); ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath(); ctx.arc(hx + 146, gy - 44, 4, 0, Math.PI * 2); ctx.fill();

        // papan nama bergambar wortel
        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(hx + 192, gy - 112, 54, 48, 6); ctx.fill(); ctx.stroke();
        carrot(hx + 219, gy - 100, 0.9, 0);

        // batu pijakan
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        [[130, 14, 40], [112, 40, 34], [150, 62, 40]].forEach(([dx, dy, w]) => {
            ctx.beginPath();
            ctx.ellipse(hx + dx, gy + dy, w / 2, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // mangkuk wortel
        [[352, 0.35], [364, -0.3], [374, 0.7]].forEach(([dx, r]) => carrot(hx + dx, gy - 30, 0.85, r));
        ctx.fillStyle = '#F9A8D4';
        ctx.beginPath(); ctx.arc(hx + 362, gy - 6, 28, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#FBCFE8';
        ctx.beginPath(); ctx.ellipse(hx + 362, gy - 6, 28, 7, 0, 0, Math.PI * 2); ctx.fill();

        // mangkuk air
        ctx.fillStyle = '#60A5FA';
        ctx.beginPath(); ctx.arc(hx + 300, gy - 6, 24, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#BAE6FD';
        ctx.beginPath(); ctx.ellipse(hx + 300, gy - 6, 24, 6, 0, 0, Math.PI * 2); ctx.fill();

        // petak wortel
        const bx = hx + 480, y0 = groundY + 60;
        ctx.fillStyle = '#B45309';
        ctx.beginPath(); ctx.roundRect(bx, y0, 360, 70, 8); ctx.fill();
        ctx.fillStyle = '#78350F';
        ctx.beginPath(); ctx.roundRect(bx + 8, y0 + 8, 344, 54, 6); ctx.fill();
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const cx = bx + 35 + i * 58;
            for (let l = -1; l <= 1; l++) {
                ctx.strokeStyle = l === 0 ? '#4ADE80' : '#22C55E';
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.moveTo(cx, y0 + 24);
                ctx.lineTo(cx + l * 14 + Math.sin(t * 2 + i + l) * 3, y0 - 22);
                ctx.stroke();
            }
            ctx.fillStyle = '#F97316';
            ctx.beginPath();
            ctx.ellipse(cx, y0 + 26, 11, 7, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.lineCap = 'butt';

        // petak kubis
        const cbx = hx + 960;
        ctx.fillStyle = '#B45309';
        ctx.beginPath(); ctx.roundRect(cbx, y0, 260, 70, 8); ctx.fill();
        ctx.fillStyle = '#78350F';
        ctx.beginPath(); ctx.roundRect(cbx + 8, y0 + 8, 244, 54, 6); ctx.fill();
        for (let i = 0; i < 4; i++) {
            const cx = cbx + 42 + i * 58;
            ctx.fillStyle = '#86EFAC';
            ctx.beginPath(); ctx.arc(cx, y0 + 30, 26, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#4ADE80';
            ctx.beginPath(); ctx.arc(cx, y0 + 30, 18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#22C55E';
            ctx.beginPath(); ctx.arc(cx, y0 + 30, 9, 0, Math.PI * 2); ctx.fill();
        }
    }

    // Kelinci putih melompat
    {
        const bxp = m(t * 35 + 400, W + 400) - 200;
        const by0 = groundY + 150;
        const hop = Math.abs(Math.sin(t * 3.2));
        ctx.fillStyle = `rgba(0,0,0,${0.15 * (1 - hop * 0.5)})`;
        ctx.beginPath();
        ctx.ellipse(bxp, by0, 34 * (1 - hop * 0.3), 7, 0, 0, Math.PI * 2);
        ctx.fill();
        const by = by0 - 28 - hop * 46;
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.fillStyle = '#F1F5F9';
        ctx.beginPath(); ctx.arc(bxp - 32, by + 2, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(bxp, by, 34, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bxp - 12, by + 8, 18, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bxp + 18, by + 20, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(bxp - 20, by + 22, 12, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(bxp + 30, by - 16, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        for (let e = 0; e < 2; e++) {
            ctx.save();
            ctx.translate(bxp + 26 + e * 10, by - 30);
            ctx.rotate(-0.2 + e * 0.35 - hop * 0.4);
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath(); ctx.ellipse(0, -22, 7, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FBCFE8';
            ctx.beginPath(); ctx.ellipse(0, -22, 3.5, 17, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#1E293B';
        ctx.beginPath(); ctx.arc(bxp + 37, by - 20, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F472B6';
        ctx.beginPath(); ctx.arc(bxp + 47, by - 14, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(244,114,182,0.45)';
        ctx.beginPath(); ctx.arc(bxp + 36, by - 9, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Helai rumput bergoyang
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 60; i++) {
        const gx = m(i * 131 - parallax * 0.9, W + 200) - 100;
        const gyy = groundY + 10 + rnd(i) * 320;
        const sw = Math.sin(t * 2 + i) * 4;
        ctx.strokeStyle = i % 2 ? '#16A34A' : '#15803D';
        for (let b = -1; b <= 1; b++) {
            ctx.beginPath();
            ctx.moveTo(gx + b * 5, gyy);
            ctx.quadraticCurveTo(gx + b * 7, gyy - 10, gx + b * 9 + sw, gyy - 20 + Math.abs(b) * 4);
            ctx.stroke();
        }
    }
    ctx.lineCap = 'butt';

    // Bunga daisy & tulip bergoyang
    {
        const s = parallax * 0.9, base = Math.floor(s / 210), off = s - base * 210;
        const petalCols = ['#F472B6', '#FB7185', '#FBBF24', '#A78BFA'];
        for (let k = -1; k < Math.ceil(W / 210) + 2; k++) {
            const wi = base + k;
            const fx = k * 210 - off + rnd(wi + 21) * 120;
            const fy = groundY + 40 + rnd(wi + 33) * 260;
            const sw = Math.sin(t * 2 + wi) * 4;
            ctx.strokeStyle = '#16A34A';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.quadraticCurveTo(fx + sw * 0.4, fy - 18, fx + sw, fy - 36);
            ctx.stroke();
            const hx2 = fx + sw, hy2 = fy - 38;
            if (rnd(wi + 44) > 0.5) {
                ctx.fillStyle = '#FFFFFF';
                for (let p = 0; p < 8; p++) {
                    const a = p * Math.PI / 4;
                    ctx.beginPath();
                    ctx.ellipse(hx2 + Math.cos(a) * 8, hy2 + Math.sin(a) * 8, 7, 3.5, a, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.fillStyle = '#FACC15';
                ctx.beginPath();
                ctx.arc(hx2, hy2, 5, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillStyle = petalCols[Math.floor(rnd(wi + 55) * 4)];
                ctx.beginPath();
                ctx.moveTo(hx2 - 10, hy2 - 6);
                ctx.quadraticCurveTo(hx2 - 12, hy2 + 12, hx2, hy2 + 14);
                ctx.quadraticCurveTo(hx2 + 12, hy2 + 12, hx2 + 10, hy2 - 6);
                ctx.lineTo(hx2 + 5, hy2 - 2);
                ctx.lineTo(hx2, hy2 - 10);
                ctx.lineTo(hx2 - 5, hy2 - 2);
                ctx.closePath();
                ctx.fill();
            }
        }
    }

    // Kupu-kupu beterbangan
    const bflyCols = ['#F472B6', '#FBBF24', '#A78BFA'];
    for (let i = 0; i < 3; i++) {
        const bx = m(i * 600 + t * 35 - parallax * 0.1, W + 300) - 150 + Math.sin(t * 2 + i) * 40;
        const by = 400 + i * 80 + Math.sin(t * 1.3 + i) * 40;
        const wing = 4 + Math.abs(Math.sin(t * 10 + i)) * 11;
        ctx.fillStyle = bflyCols[i];
        ctx.beginPath(); ctx.ellipse(bx - wing * 0.6, by - 3, wing, 8, -0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + wing * 0.6, by - 3, wing, 8, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx, by - 6);
        ctx.lineTo(bx, by + 8);
        ctx.stroke();
    }

                } else {
                    // 6. Environment Taman Pelangi, Jalan Sepeda, Jungkat-Jungkit, Perosotan, Balon
                    const skyGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
                    if (sceneName === 'balloon') {
                        skyGrad.addColorStop(0, '#38BDF8');
                        skyGrad.addColorStop(0.65, '#BAE6FD');
                        skyGrad.addColorStop(1, '#FEF08A');
                    } else if (sceneName === 'road') {
                        skyGrad.addColorStop(0, '#0284C7');
                        skyGrad.addColorStop(1, '#BAE6FD');
                    } else {
                        skyGrad.addColorStop(0, '#38BDF8');
                        skyGrad.addColorStop(0.7, '#BAE6FD');
                        skyGrad.addColorStop(1, '#F0FDF4');
                    }
                    ctx.fillStyle = skyGrad;
                    ctx.fillRect(-500, -500, CANVAS_W + 1000, CANVAS_H + 1000);

                    const rbColors = ['#FF595E', '#FF924C', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'];
                    ctx.save();
                    ctx.globalAlpha = 0.45;
                    rbColors.forEach((rc, rIdx) => {
                        ctx.strokeStyle = rc;
                        ctx.lineWidth = 22;
                        ctx.beginPath();
                        ctx.arc(960 - parallax * 0.12, 820, 680 - rIdx * 22, Math.PI, 0);
                        ctx.stroke();
                    });
                    ctx.restore();

                    const sunScale = 1 + pulse * 0.08;
                    ctx.save();
                    ctx.translate(1640 - parallax * 0.08, 170);
                    ctx.scale(sunScale, sunScale);
                    ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
                    ctx.beginPath();
                    ctx.arc(0, 0, 98, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#FACC15';
                    ctx.strokeStyle = '#F59E0B';
                    ctx.lineWidth = 6;
                    ctx.beginPath();
                    ctx.arc(0, 0, 68, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                    ctx.restore();

                    for (let c = 0; c < 5; c++) {
                        const cx = ((c * 460 + t * 44 - parallax * 0.16) % (CANVAS_W + 500) + (CANVAS_W + 500)) % (CANVAS_W + 500) - 250;
                        const cy = 145 + (c % 3) * 62;
                        ctx.fillStyle = '#FFFFFF';
                        ctx.beginPath();
                        ctx.arc(cx, cy, 48, 0, Math.PI * 2);
                        ctx.arc(cx + 42, cy - 12, 56, 0, Math.PI * 2);
                        ctx.arc(cx + 86, cy, 44, 0, Math.PI * 2);
                        ctx.fill();
                    }

                    const midOffset = -parallax * 0.35;
                    ctx.fillStyle = '#86EFAC';
                    ctx.beginPath();
                    ctx.moveTo(-600, 860);
                    for (let hx = -600; hx <= CANVAS_W + 600; hx += 340) {
                        ctx.quadraticCurveTo(hx + 170 + midOffset * 0.14, 620 + Math.cos(hx) * 40, hx + 340, 820);
                    }
                    ctx.lineTo(CANVAS_W + 600, 1150);
                    ctx.lineTo(-600, 1150);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#4ADE80';
                    ctx.beginPath();
                    ctx.moveTo(-600, 860);
                    for (let hx = -600; hx <= CANVAS_W + 600; hx += 320) {
                        ctx.quadraticCurveTo(hx + 160 + midOffset * 0.22, 675 + Math.sin(hx) * 42, hx + 320, 845);
                    }
                    ctx.lineTo(CANVAS_W + 600, 1150);
                    ctx.lineTo(-600, 1150);
                    ctx.closePath();
                    ctx.fill();

                    for (let tr = 0; tr < 5; tr++) {
                        const tx = -120 + tr * 520 + midOffset;
                        ctx.fillStyle = '#92400E';
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 4;
                        ctx.fillRect(tx - 15, 680, 30, 130);
                        ctx.strokeRect(tx - 15, 680, 30, 130);

                        ctx.fillStyle = '#22C55E';
                        ctx.beginPath();
                        ctx.arc(tx, 648, 68, 0, Math.PI * 2);
                        ctx.arc(tx - 38, 678, 48, 0, Math.PI * 2);
                        ctx.arc(tx + 38, 678, 48, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                    }

                    const fgOffset = -parallax * 0.75;
                    if (sceneName === 'road') {
                        ctx.fillStyle = '#22C55E';
                        ctx.fillRect(-600, 770, CANVAS_W + 1200, 400);
                        ctx.fillStyle = '#475569';
                        ctx.fillRect(-600, 815, CANVAS_W + 1200, 185);

                        ctx.fillStyle = '#F8FAFC';
                        const stripeScroll = (t * 480) % 220;
                        for (let rx = -600; rx < CANVAS_W + 800; rx += 220) {
                            ctx.fillRect(rx - stripeScroll + fgOffset * 0.2, 900, 115, 16);
                        }
                    } else {
                        const grassGrad = ctx.createLinearGradient(0, 800, 0, CANVAS_H);
                        grassGrad.addColorStop(0, '#22C55E');
                        grassGrad.addColorStop(1, '#16A34A');
                        ctx.fillStyle = grassGrad;
                        ctx.fillRect(-600, 800, CANVAS_W + 1200, 350);

                        ctx.strokeStyle = '#15803D';
                        ctx.lineWidth = 6;
                        ctx.beginPath();
                        ctx.moveTo(-600, 800);
                        ctx.lineTo(CANVAS_W + 600, 800);
                        ctx.stroke();

                        const flowerCols = ['#FACC15', '#F472B6', '#FFFFFF'];
                        for (let f = 0; f < 10; f++) {
                            const fx = -100 + f * 220 + fgOffset * 0.5;
                            ctx.fillStyle = flowerCols[f % flowerCols.length];
                            ctx.beginPath();
                            ctx.arc(fx, 860 + (f % 3) * 45, 11, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                }

                ctx.restore();
            },

            drawBench(ctx, x, groundY) {
                ctx.save();
                ctx.translate(x, groundY);
                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 5;

                ctx.fillStyle = '#334155';
                ctx.fillRect(-250, -65, 22, 65);
                ctx.strokeRect(-250, -65, 22, 65);
                ctx.fillRect(228, -65, 22, 65);
                ctx.strokeRect(228, -65, 22, 65);

                ctx.fillStyle = '#D97706';
                ctx.beginPath();
                ctx.roundRect(-275, -145, 550, 46, 12);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#F59E0B';
                ctx.beginPath();
                ctx.roundRect(-285, -75, 570, 26, 10);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            },

            drawBicycle(ctx, x, y, wheelAngle, bodyColor) {
                ctx.save();
                ctx.translate(x, y);
                ctx.strokeStyle = '#1E293B';
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                [-66, 66].forEach((wx) => {
                    ctx.save();
                    ctx.translate(wx, 0);
                    ctx.rotate(wheelAngle);
                    ctx.lineWidth = 10;
                    ctx.beginPath();
                    ctx.arc(0, 0, 36, 0, Math.PI * 2);
                    ctx.stroke();

                    ctx.strokeStyle = '#FACC15';
                    ctx.lineWidth = 4.5;
                    ctx.beginPath();
                    ctx.arc(0, 0, 26, 0, Math.PI * 2);
                    ctx.stroke();

                    ctx.strokeStyle = '#64748B';
                    ctx.lineWidth = 3;
                    for (let s = 0; s < 4; s++) {
                        const a = (s * Math.PI) / 4;
                        ctx.beginPath();
                        ctx.moveTo(Math.cos(a) * -26, Math.sin(a) * -26);
                        ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 26);
                        ctx.stroke();
                    }
                    ctx.restore();
                });

                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 13;
                ctx.beginPath();
                ctx.moveTo(-66, 0);
                ctx.lineTo(-10, -46);
                ctx.lineTo(46, -46);
                ctx.lineTo(66, 0);
                ctx.moveTo(-10, -46);
                ctx.lineTo(0, 0);
                ctx.lineTo(46, -46);
                ctx.stroke();

                ctx.strokeStyle = bodyColor;
                ctx.lineWidth = 8;
                ctx.stroke();

                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 8;
                ctx.beginPath();
                ctx.moveTo(46, -46);
                ctx.lineTo(40, -72);
                ctx.lineTo(24, -72);
                ctx.moveTo(-10, -46);
                ctx.lineTo(-14, -66);
                ctx.stroke();
                ctx.restore();
            },

            drawSeesaw(ctx, centerX, groundY, tiltAngle) {
                ctx.save();
                ctx.translate(centerX, groundY);
                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 5;
                ctx.lineJoin = 'round';

                ctx.fillStyle = '#9B51E0';
                ctx.beginPath();
                ctx.moveTo(0, -95);
                ctx.lineTo(-55, 0);
                ctx.lineTo(55, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                ctx.save();
                ctx.translate(0, -95);
                ctx.rotate(tiltAngle);
                ctx.fillStyle = '#FFD000';
                ctx.beginPath();
                ctx.roundRect(-270, -14, 540, 28, 14);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
                ctx.restore();
            },

            drawSlide(ctx, x, groundY) {
                ctx.save();
                ctx.translate(x, groundY);
                ctx.strokeStyle = '#1E293B';
                ctx.lineWidth = 11;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(-260, 0);
                ctx.lineTo(-220, -340);
                ctx.stroke();

                for (let step = 1; step <= 5; step++) {
                    const sy = -step * 56;
                    const sx = -260 + step * 7;
                    ctx.beginPath();
                    ctx.moveTo(sx - 18, sy);
                    ctx.lineTo(sx + 22, sy);
                    ctx.stroke();
                }

                ctx.fillStyle = '#1E90FF';
                ctx.lineWidth = 5;
                ctx.fillRect(-230, -340, 28, 340);
                ctx.strokeRect(-230, -340, 28, 340);

                ctx.fillStyle = '#FF4757';
                ctx.beginPath();
                ctx.moveTo(-215, -340);
                ctx.bezierCurveTo(-90, -340, -10, -40, 240, -25);
                ctx.lineTo(240, 0);
                ctx.bezierCurveTo(-25, -10, -105, -305, -215, -305);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            },

            drawParticles(ctx, t, sceneName, beatInfo) {
                const count = sceneName === 'disco' ? 34 : 16;
                const colors = ['#FF4757', '#FFD000', '#2ED573', '#1E90FF', '#FF5E9C', '#00D2A8'];

                ctx.save();
                for (let i = 0; i < count; i++) {
                    const seed = i * 97.31;
                    const speed = 0.25 + (i % 5) * 0.08;
                    const progress = ((t * speed) + (i / count)) % 1;
                    const px = ((Math.sin(seed) * 0.5 + 0.5) * CANVAS_W + Math.sin(t * 2.8 + i) * 65 + CANVAS_W) % CANVAS_W;
                    const py = sceneName === 'balloon'
                        ? CANVAS_H - progress * (CANVAS_H + 140)
                        : progress * (CANVAS_H + 100) - 50;

                    const col = colors[i % colors.length];
                    ctx.save();
                    ctx.translate(px, py);
                    ctx.rotate(t * 3.5 + i);

                    if (i % 3 === 0) {
                        ctx.fillStyle = col;
                        ctx.strokeStyle = '#1E293B';
                        ctx.lineWidth = 2.5;
                        ctx.beginPath();
                        ctx.ellipse(0, 8, 9, 7, -0.3, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                        ctx.beginPath();
                        ctx.moveTo(7, 8);
                        ctx.lineTo(7, -16);
                        ctx.lineTo(18, -12);
                        ctx.stroke();
                    } else if (i % 3 === 1) {
                        const pulse = 0.75 + 0.35 * beatInfo.beatPulse;
                        ctx.scale(pulse, pulse);
                        ctx.fillStyle = '#FDE047';
                        ctx.beginPath();
                        ctx.moveTo(0, -14); ctx.lineTo(4, -4);
                        ctx.lineTo(14, 0); ctx.lineTo(4, 4);
                        ctx.lineTo(0, 14); ctx.lineTo(-4, 4);
                        ctx.lineTo(-14, 0); ctx.lineTo(-4, -4);
                        ctx.closePath();
                        ctx.fill();
                    } else {
                        ctx.fillStyle = col;
                        ctx.beginPath();
                        ctx.roundRect(-9, -5, 18, 10, 4);
                        ctx.fill();
                    }
                    ctx.restore();
                }
                ctx.restore();
            }
        };
