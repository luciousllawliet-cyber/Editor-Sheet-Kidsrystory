class SceneBuilder {
    static drawBackground(ctx, sceneName, t, beatInfo, camState = { zoom: 1, panX: 0, panY: 0 }) {
        const pulse = beatInfo ? beatInfo.pulse : 0;

        ctx.save();
        ctx.translate(CANVAS_W / 2 + (camState.panX || 0), CANVAS_H / 2 + (camState.panY || 0));
        ctx.scale(camState.zoom || 1, camState.zoom || 1);
        ctx.translate(-CANVAS_W / 2, -CANVAS_H / 2);

        if (sceneName === 'number_hills') {
            this.drawSkyGradient(ctx, '#38BDF8', '#BAE6FD');
            this.drawSun(ctx, 260, 190, t, pulse);
            this.drawClouds(ctx, t);
            this.drawRollingHills(ctx, ['#86EFAC', '#4ADE80', '#22C55E'], t, pulse);
            CollageElephant.draw(ctx, 280, 760, 0.85, t, pulse);
        } else if (sceneName === 'forest_path') {
            this.drawSkyGradient(ctx, '#6EE7B7', '#ECFDF5');
            this.drawForestTrees(ctx, t, pulse);
            this.drawRollingHills(ctx, ['#34D399', '#10B981', '#059669'], t, pulse);
            CollageTiger.draw(ctx, 1620, 770, 0.85, t, pulse);
        } else if (sceneName === 'train_station') {
            this.drawSkyGradient(ctx, '#60A5FA', '#DBEAFE');
            this.drawSun(ctx, 1650, 180, t, pulse);
            this.drawClouds(ctx, t);
            this.drawTrainStation(ctx, t, pulse);
        } else if (sceneName === 'cheerful_city') {
            this.drawSkyGradient(ctx, '#818CF8', '#E0E7FF');
            this.drawSun(ctx, 240, 170, t, pulse);
            this.drawClouds(ctx, t);
            this.drawCheerfulCity(ctx, t, pulse);
        } else if (sceneName === 'tropical_island') {
            this.drawSkyGradient(ctx, '#0EA5E9', '#FEF08A');
            this.drawSun(ctx, 1640, 190, t, pulse);
            this.drawTropicalIsland(ctx, t, pulse);
        } else if (sceneName === 'bunny_garden') {
            this.drawSkyGradient(ctx, '#F9A8D4', '#FEF9C3');
            this.drawSun(ctx, 250, 180, t, pulse);
            this.drawClouds(ctx, t);
            this.drawRollingHills(ctx, ['#A7F3D0', '#6EE7B7', '#34D399'], t, pulse);
            CollageBunny.draw(ctx, 260, 760, 0.9, t, pulse, 'jump');
            CollageBunny.draw(ctx, 1660, 770, 0.85, t + 1, pulse, 'idle');
        } else {
            // Default: meadow
            this.drawSkyGradient(ctx, '#38BDF8', '#E0F2FE');
            this.drawSun(ctx, 250, 180, t, pulse);
            this.drawClouds(ctx, t);
            this.drawRollingHills(ctx, ['#A3E635', '#65A30D', '#4D7C0F'], t, pulse);
            CollageBunny.draw(ctx, 1640, 775, 0.82, t, pulse, 'idle');
        }

        ctx.restore();
    }

    static drawSkyGradient(ctx, topColor, bottomColor) {
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
        grad.addColorStop(0, topColor);
        grad.addColorStop(1, bottomColor);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    }

    static drawSun(ctx, x, y, t, pulse) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 0.25);
        const r = 74 + pulse * 10;

        ctx.fillStyle = 'rgba(253, 224, 71, 0.35)';
        for (let i = 0; i < 12; i++) {
            ctx.rotate(Math.PI / 6);
            ctx.beginPath();
            ctx.moveTo(-14, -r - 10);
            ctx.lineTo(0, -r - 42);
            ctx.lineTo(14, -r - 10);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    static drawClouds(ctx, t) {
        const clouds = [
            { baseX: 480, y: 160, s: 1.0, speed: 18 },
            { baseX: 1120, y: 120, s: 1.25, speed: 12 },
            { baseX: 1580, y: 230, s: 0.85, speed: 22 }
        ];
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        clouds.forEach(c => {
            const x = ((c.baseX + t * c.speed) % (CANVAS_W + 400)) - 200;
            ctx.save();
            ctx.translate(x, c.y);
            ctx.scale(c.s, c.s);
            ctx.beginPath();
            ctx.arc(0, 0, 46, 0, Math.PI * 2);
            ctx.arc(42, -12, 54, 0, Math.PI * 2);
            ctx.arc(92, 2, 42, 0, Math.PI * 2);
            ctx.arc(-40, 8, 36, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }

    static drawRollingHills(ctx, colors, t, pulse) {
        // Bukit belakang
        ctx.fillStyle = colors[0];
        ctx.beginPath();
        ctx.moveTo(0, 720);
        ctx.quadraticCurveTo(480, 560 - pulse * 8, 960, 690);
        ctx.quadraticCurveTo(1440, 810, CANVAS_W, 630);
        ctx.lineTo(CANVAS_W, CANVAS_H);
        ctx.lineTo(0, CANVAS_H);
        ctx.closePath();
        ctx.fill();

        // Bukit tengah
        ctx.fillStyle = colors[1];
        ctx.beginPath();
        ctx.moveTo(0, 790);
        ctx.quadraticCurveTo(640, 910, 1280, 740 - pulse * 6);
        ctx.quadraticCurveTo(1650, 660, CANVAS_W, 780);
        ctx.lineTo(CANVAS_W, CANVAS_H);
        ctx.lineTo(0, CANVAS_H);
        ctx.closePath();
        ctx.fill();

        // Tanah depan
        ctx.fillStyle = colors[2];
        ctx.fillRect(0, 850, CANVAS_W, CANVAS_H - 850);
    }

    static drawForestTrees(ctx, t, pulse) {
        const treeXs = [180, 480, 1440, 1740];
        treeXs.forEach((tx, i) => {
            const sway = Math.sin(t * 2 + i) * 6;
            ctx.fillStyle = '#78350F';
            ctx.fillRect(tx - 24, 520, 48, 360);

            ctx.fillStyle = i % 2 === 0 ? '#15803D' : '#166534';
            ctx.beginPath();
            ctx.arc(tx + sway, 480, 120 + pulse * 6, 0, Math.PI * 2);
            ctx.arc(tx - 75 + sway, 530, 85, 0, Math.PI * 2);
            ctx.arc(tx + 75 + sway, 530, 85, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    static drawTrainStation(ctx, t, pulse) {
        // Peron & Rel
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(0, 820, CANVAS_W, 260);
        ctx.fillStyle = '#334155';
        ctx.fillRect(0, 860, CANVAS_W, 24);

        // Bangunan stasiun
        ctx.fillStyle = '#F87171';
        ctx.fillRect(140, 460, 440, 360);
        ctx.fillStyle = '#B91C1C';
        ctx.beginPath();
        ctx.moveTo(110, 460);
        ctx.lineTo(360, 320);
        ctx.lineTo(610, 460);
        ctx.closePath();
        ctx.fill();

        // Kereta animasi melintas pelan
        const trainX = ((t * 140) % (CANVAS_W + 700)) - 500;
        ctx.save();
        ctx.translate(trainX, 740 - pulse * 5);
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(0, 0, 320, 115);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(220, -40, 100, 155);
        ctx.fillStyle = '#1E293B';
        [50, 140, 260].forEach(wx => {
            ctx.beginPath();
            ctx.arc(wx, 118, 24, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.restore();
    }

    static drawCheerfulCity(ctx, t, pulse) {
        const buildings = [
            { x: 120, w: 180, h: 460, c: '#F472B6' },
            { x: 330, w: 210, h: 560, c: '#60A5FA' },
            { x: 1380, w: 200, h: 520, c: '#FBBF24' },
            { x: 1610, w: 190, h: 430, c: '#34D399' }
        ];
        buildings.forEach(b => {
            const topY = 850 - b.h - pulse * 6;
            ctx.fillStyle = b.c;
            ctx.fillRect(b.x, topY, b.w, b.h);
            ctx.fillStyle = '#FEF9C3';
            for (let wy = topY + 35; wy < 800; wy += 75) {
                for (let wx = b.x + 28; wx < b.x + b.w - 40; wx += 60) {
                    ctx.fillRect(wx, wy, 32, 42);
                }
            }
        });
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 850, CANVAS_W, 230);
    }

    static drawTropicalIsland(ctx, t, pulse) {
        // Laut
        ctx.fillStyle = '#0284C7';
        ctx.fillRect(0, 680, CANVAS_W, 400);

        // Gelombang laut
        ctx.strokeStyle = '#BAE6FD';
        ctx.lineWidth = 6;
        for (let row = 0; row < 3; row++) {
            ctx.beginPath();
            for (let x = 0; x <= CANVAS_W; x += 60) {
                const y = 720 + row * 55 + Math.sin(x * 0.02 + t * 3 + row) * 8;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        // Pulau pasir
        ctx.fillStyle = '#FDE047';
        ctx.beginPath();
        ctx.ellipse(CANVAS_W / 2, 920, 780, 170 + pulse * 6, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(0, 915, CANVAS_W, 165);
    }
}
