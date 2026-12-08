const DIGIT_COLORS = [
    { body: '#FF595E', shade: '#D62828', cheek: '#FFCAD4', accent: '#FFE66D' },
    { body: '#FF924C', shade: '#E85D04', cheek: '#FFD6A5', accent: '#FFF3B0' },
    { body: '#FFCA3A', shade: '#F4A261', cheek: '#FFADAD', accent: '#FFFFFF' },
    { body: '#8AC926', shade: '#55A630', cheek: '#FFCAD4', accent: '#FFFF3F' },
    { body: '#1982C4', shade: '#1D4ED8', cheek: '#FFAFCC', accent: '#90E0EF' },
    { body: '#6A4C93', shade: '#4A148C', cheek: '#FFC8DD', accent: '#BDE0FE' },
    { body: '#FF4D6D', shade: '#C9184A', cheek: '#FFE5EC', accent: '#FFD166' },
    { body: '#00BBF9', shade: '#0077B6', cheek: '#FFCAD4', accent: '#FEE440' },
    { body: '#06D6A0', shade: '#048A81', cheek: '#FFAFCC', accent: '#FFD166' },
    { body: '#F15BB5', shade: '#B5179E', cheek: '#FFE5EC', accent: '#00F5D4' }
];

function getPaletteForChar(ch) {
    const str = String(ch);
    const num = parseInt(str, 10);
    if (!isNaN(num)) {
        return DIGIT_COLORS[Math.abs(num) % DIGIT_COLORS.length];
    }
    const code = str.charCodeAt(0) || 65;
    return DIGIT_COLORS[code % DIGIT_COLORS.length];
}

class CollageBunny {
    static draw(ctx, x, y, scale, t, pulse, action = 'idle') {
        ctx.save();
        const hop = action === 'jump' ? Math.abs(Math.sin(t * 7)) * 45 : pulse * 14;
        const sway = Math.sin(t * 3.5) * 0.06;
        ctx.translate(x, y - hop);
        ctx.rotate(sway);
        ctx.scale(scale, scale);

        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 10;

        // Telinga panjang paper-cut
        [-28, 28].forEach((earX, idx) => {
            ctx.save();
            ctx.translate(earX, -115);
            ctx.rotate((idx === 0 ? -0.15 : 0.15) + Math.sin(t * 4 + idx) * 0.08);
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.ellipse(0, -45, 20, 58, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#F8FAFC';
            ctx.stroke();

            ctx.fillStyle = '#F9A8D4';
            ctx.beginPath();
            ctx.ellipse(0, -42, 10, 40, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // Badan
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.ellipse(0, 35, 58, 68, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FDE68A';
        ctx.beginPath();
        ctx.ellipse(0, 40, 34, 44, 0, 0, Math.PI * 2);
        ctx.fill();

        // Kepala
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, -58, 56, 0, Math.PI * 2);
        ctx.fill();

        // Mata & Hidung
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(-20, -64, 7, 0, Math.PI * 2);
        ctx.arc(20, -64, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-18, -66, 2.5, 0, Math.PI * 2);
        ctx.arc(22, -66, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FB7185';
        ctx.beginPath();
        ctx.arc(0, -48, 8, 0, Math.PI * 2);
        ctx.fill();

        // Pipi
        ctx.fillStyle = 'rgba(251, 113, 133, 0.45)';
        ctx.beginPath();
        ctx.arc(-34, -50, 11, 0, Math.PI * 2);
        ctx.arc(34, -50, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

class CollageElephant {
    static draw(ctx, x, y, scale, t, pulse) {
        ctx.save();
        ctx.translate(x, y - pulse * 10);
        ctx.scale(scale, scale);

        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 10;

        // Telinga lebar
        ctx.fillStyle = '#93C5FD';
        ctx.beginPath();
        ctx.ellipse(-66, -35, 42, 54, -0.2, 0, Math.PI * 2);
        ctx.ellipse(66, -35, 42, 54, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Badan
        ctx.fillStyle = '#60A5FA';
        ctx.beginPath();
        ctx.ellipse(0, 42, 68, 62, 0, 0, Math.PI * 2);
        ctx.fill();

        // Kepala
        ctx.fillStyle = '#93C5FD';
        ctx.beginPath();
        ctx.arc(0, -42, 58, 0, Math.PI * 2);
        ctx.fill();

        // Belalai
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 24;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -25);
        ctx.quadraticCurveTo(15 + Math.sin(t * 4) * 14, 15, 36, -5 + Math.cos(t * 4) * 10);
        ctx.stroke();

        // Mata
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(-22, -52, 7, 0, Math.PI * 2);
        ctx.arc(22, -52, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

class CollageTiger {
    static draw(ctx, x, y, scale, t, pulse) {
        ctx.save();
        ctx.translate(x, y - pulse * 12);
        ctx.scale(scale, scale);

        ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 10;

        // Telinga
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(-44, -88, 22, 0, Math.PI * 2);
        ctx.arc(44, -88, 22, 0, Math.PI * 2);
        ctx.fill();

        // Badan
        ctx.fillStyle = '#FB923C';
        ctx.beginPath();
        ctx.ellipse(0, 40, 60, 64, 0, 0, Math.PI * 2);
        ctx.fill();

        // Kepala
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(0, -48, 56, 0, Math.PI * 2);
        ctx.fill();

        // Loreng
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(-6, -98, 12, 22);
        ctx.fillRect(-52, -52, 20, 9);
        ctx.fillRect(32, -52, 20, 9);

        // Mata & Hidung
        ctx.beginPath();
        ctx.arc(-20, -52, 7, 0, Math.PI * 2);
        ctx.arc(20, -52, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F43F5E';
        ctx.beginPath();
        ctx.arc(0, -36, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

const COLLAGE_CATALOG = [
    { id: 'sun', label: '☀️ Matahari', color: '#FACC15', shape: 'sun' },
    { id: 'cloud', label: '☁️ Awan', color: '#F8FAFC', shape: 'cloud' },
    { id: 'rainbow', label: '🌈 Pelangi', color: '#F472B6', shape: 'rainbow' },
    { id: 'star', label: '⭐ Bintang', color: '#FBBF24', shape: 'star' },
    { id: 'apple', label: '🍎 Apel', color: '#EF4444', shape: 'apple' },
    { id: 'cherry', label: '🍒 Ceri', color: '#DC2626', shape: 'cherry' },
    { id: 'strawberry', label: '🍓 Stroberi', color: '#F43F5E', shape: 'strawberry' },
    { id: 'carrot', label: '🥕 Wortel', color: '#F97316', shape: 'carrot' },
    { id: 'cupcake', label: '🧁 Cupcake', color: '#EC4899', shape: 'cupcake' },
    { id: 'ice_cream', label: '🍦 Es Krim', color: '#F9A8D4', shape: 'ice_cream' },
    { id: 'flower', label: '🌸 Bunga', color: '#FB7185', shape: 'flower' },
    { id: 'leaf', label: '🍃 Daun', color: '#22C55E', shape: 'leaf' },
    { id: 'tree', label: '🌳 Pohon', color: '#16A34A', shape: 'tree' },
    { id: 'mushroom', label: '🍄 Jamur', color: '#EF4444', shape: 'mushroom' },
    { id: 'acorn', label: '🌰 Biji Ek', color: '#B45309', shape: 'acorn' },
    { id: 'butterfly', label: '🦋 Kupu-kupu', color: '#A855F7', shape: 'butterfly' },
    { id: 'bee', label: '🐝 Lebah', color: '#EAB308', shape: 'bee' },
    { id: 'ladybug', label: '🐞 Kepik', color: '#DC2626', shape: 'ladybug' },
    { id: 'bird', label: '🐦 Burung', color: '#38BDF8', shape: 'bird' },
    { id: 'owl', label: '🦉 Burung Hantu', color: '#92400E', shape: 'owl' },
    { id: 'squirrel', label: '🐿 Tupai', color: '#D97706', shape: 'squirrel' },
    { id: 'fish', label: '🐟 Ikan', color: '#06B6D4', shape: 'fish' },
    { id: 'shell', label: '🐚 Kerang', color: '#FDBA74', shape: 'shell' },
    { id: 'palm', label: '🌴 Palem', color: '#15803D', shape: 'palm' },
    { id: 'balloon', label: '🎈 Balon', color: '#3B82F6', shape: 'balloon' },
    { id: 'kite', label: '🪁 Layangan', color: '#8B5CF6', shape: 'kite' },
    { id: 'rocket', label: '🚀 Roket', color: '#EF4444', shape: 'rocket' },
    { id: 'trophy', label: '🏆 Piala', color: '#F59E0B', shape: 'trophy' }
];

class CollagePropsRenderer {
    static drawCollages(ctx, itemIds, t, beatInfo, motion = 'bounce', posMode = 'auto') {
        if (!Array.isArray(itemIds) || itemIds.length === 0) return;
        const count = Math.min(6, itemIds.length);
        const pulse = beatInfo ? beatInfo.pulse : 0;

        for (let i = 0; i < count; i++) {
            const id = itemIds[i];
            const item = COLLAGE_CATALOG.find(c => c.id === id) || { id, label: id, color: '#38BDF8', shape: 'star' };
            const pos = this.computeSlotPosition(i, count, posMode);

            let dx = 0;
            let dy = 0;
            let rot = 0;
            let sc = 1 + pulse * 0.14;

            if (motion === 'bounce') {
                dy = -Math.abs(Math.sin(t * 4.5 + i)) * 28;
            } else if (motion === 'float') {
                dy = Math.sin(t * 2.6 + i * 1.1) * 22;
                dx = Math.cos(t * 1.8 + i) * 14;
            } else if (motion === 'sway') {
                rot = Math.sin(t * 3.5 + i) * 0.25;
            } else if (motion === 'spin') {
                rot = (t * 2.2 + i) % (Math.PI * 2);
            } else if (motion === 'zoom_pulse') {
                sc = 1 + Math.sin(t * 5 + i) * 0.16 + pulse * 0.15;
            }

            ctx.save();
            ctx.translate(pos.x + dx, pos.y + dy);
            ctx.rotate(rot);
            ctx.scale(sc, sc);

            // Stiker border putih khas paper-cut collage
            ctx.shadowColor = 'rgba(15, 23, 42, 0.35)';
            ctx.shadowBlur = 18;
            ctx.shadowOffsetY = 8;

            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(0, 0, 74, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowColor = 'transparent';
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(0, 0, 62, 0, Math.PI * 2);
            ctx.fill();

            // Ikon emoji tajam di tengah stiker
            const emoji = (item.label.split(' ')[0]) || '⭐';
            ctx.font = '68px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(emoji, 0, 4);

            ctx.restore();
        }
    }

    static computeSlotPosition(idx, total, mode) {
        const marginX = 220;
        const usableW = CANVAS_W - marginX * 2;
        if (mode === 'center_hero') {
            const spread = (idx - (total - 1) / 2) * 190;
            return { x: CANVAS_W / 2 + spread, y: 240 };
        }
        if (mode === 'left_right') {
            const isLeft = idx % 2 === 0;
            const row = Math.floor(idx / 2);
            return {
                x: isLeft ? 210 + row * 90 : CANVAS_W - 210 - row * 90,
                y: 260 + row * 210
            };
        }
        if (mode === 'bottom_row') {
            const step = usableW / Math.max(1, total);
            return { x: marginX + step * (idx + 0.5), y: 920 };
        }
        // Default: top_arc / auto
        const ratio = total === 1 ? 0.5 : idx / (total - 1);
        const x = marginX + ratio * usableW;
        const arc = Math.sin(ratio * Math.PI) * 90;
        return { x, y: 260 - arc };
    }
}

class NumberCharacter {
    constructor(charLabel) {
        this.charLabel = String(charLabel);
        this.palette = getPaletteForChar(this.charLabel);
    }

    draw(ctx, x, y, scale, t, beatInfo, action = 'idle') {
        const pulse = beatInfo ? beatInfo.pulse : 0;
        ctx.save();

        let jumpY = 0;
        let tilt = 0;
        let stretchX = 1;
        let stretchY = 1;

        if (action === 'jump') {
            const wave = Math.abs(Math.sin(t * 6.5));
            jumpY = -wave * 75;
            stretchX = 1 - wave * 0.08;
            stretchY = 1 + wave * 0.1;
        } else if (action === 'dance') {
            tilt = Math.sin(t * 6) * 0.14;
            jumpY = -Math.abs(Math.cos(t * 6)) * 24;
        } else if (action === 'celebrate') {
            jumpY = -Math.abs(Math.sin(t * 8)) * 55;
            tilt = Math.sin(t * 9) * 0.12;
        } else {
            stretchY = 1 + Math.sin(t * 3.5) * 0.03 + pulse * 0.05;
            stretchX = 1 - Math.sin(t * 3.5) * 0.02 + pulse * 0.04;
        }

        ctx.translate(x, y + jumpY);
        ctx.rotate(tilt);
        ctx.scale(scale * stretchX, scale * stretchY);

        // Bayangan tanah
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 145 - jumpY * 0.4, 95, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Kaki kartun
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        const leftFootY = action === 'dance' ? Math.sin(t * 6) * 14 : 0;
        const rightFootY = action === 'dance' ? -Math.sin(t * 6) * 14 : 0;

        ctx.beginPath();
        ctx.moveTo(-36, 95);
        ctx.lineTo(-42, 138 + leftFootY);
        ctx.moveTo(36, 95);
        ctx.lineTo(42, 138 + rightFootY);
        ctx.stroke();

        // Sepatu
        ctx.fillStyle = this.palette.accent;
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 6;
        [-46, 46].forEach((fx, i) => {
            const fy = 140 + (i === 0 ? leftFootY : rightFootY);
            ctx.beginPath();
            ctx.ellipse(fx, fy, 26, 14, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        });

        // Tangan kartun
        const waveAngle = (action === 'wave' || action === 'celebrate')
            ? -0.9 + Math.sin(t * 10) * 0.45
            : 0.35 + Math.sin(t * 4) * 0.12;

        ctx.save();
        ctx.translate(-85, 10);
        ctx.rotate(-0.35 - Math.sin(t * 4) * 0.12);
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-48, 28);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-52, 30, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(85, 10);
        ctx.rotate(waveAngle);
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(52, -26);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(56, -28, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Tipografi Angka / Huruf 3D Paper-Cut Tebal
        const fontSize = this.charLabel.length > 1 ? 230 : 280;
        ctx.font = `900 ${fontSize}px "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Layer kedalaman 3D
        ctx.fillStyle = this.palette.shade;
        ctx.fillText(this.charLabel, 0, 14);

        // Outline putih stiker
        ctx.lineWidth = 28;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#FFFFFF';
        ctx.strokeText(this.charLabel, 0, 0);

        // Outline gelap kartun
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#1E293B';
        ctx.strokeText(this.charLabel, 0, 0);

        // Isi utama karakter
        ctx.fillStyle = this.palette.body;
        ctx.fillText(this.charLabel, 0, 0);

        // Wajah ekspresif di tengah karakter
        const blink = Math.sin(t * 2.3) > 0.97;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 4;

        [-28, 28].forEach(ex => {
            ctx.beginPath();
            if (blink) {
                ctx.moveTo(ex - 12, -16);
                ctx.lineTo(ex + 12, -16);
                ctx.stroke();
            } else {
                ctx.arc(ex, -16, 16, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#0F172A';
                ctx.beginPath();
                ctx.arc(ex + 3, -16, 8, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath();
                ctx.arc(ex + 6, -19, 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        // Pipi merona
        ctx.fillStyle = this.palette.cheek;
        ctx.beginPath();
        ctx.arc(-48, 8, 12, 0, Math.PI * 2);
        ctx.arc(48, 8, 12, 0, Math.PI * 2);
        ctx.fill();

        // Senyum ceria
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 8, 22, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        ctx.restore();
    }
}

const characterPool = new Map();
function getCharacterRenderer(charLabel) {
    const key = String(charLabel);
    if (!characterPool.has(key)) {
        characterPool.set(key, new NumberCharacter(key));
    }
    return characterPool.get(key);
}
