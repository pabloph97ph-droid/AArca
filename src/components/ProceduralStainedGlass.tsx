import { useEffect, useRef } from 'react';

interface ProceduralStainedGlassProps {
  variant: 'new-money' | 'raizes';
  alt: string;
  className?: string;
}

export function ProceduralStainedGlass({
  variant,
  alt,
  className = '',
}: ProceduralStainedGlassProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 640;
    const h = 860;
    canvas.width = w;
    canvas.height = h;

    // 1. Rich jewel-toned stained-glass mosaic backdrop
    const mosaicRows = 22;
    const mosaicCols = 14;
    const cellW = w / mosaicCols;
    const cellH = h / mosaicRows;

    const palette =
      variant === 'new-money'
        ? ['#23080F', '#4A121F', '#6E1E2E', '#8F4824', '#BA7B36', '#330D17']
        : ['#1C0A07', '#4D1C12', '#7D3219', '#A84E24', '#CF8B3E', '#2F110B'];

    for (let r = 0; r < mosaicRows; r++) {
      for (let c = 0; c < mosaicCols; c++) {
        const distFromCenter = Math.hypot((c + 0.5) / mosaicCols - 0.5, (r + 0.5) / mosaicRows - 0.38);
        const lumBoost = Math.max(0, 1 - distFromCenter * 1.5);
        const colorIdx = (r * 7 + c * 5) % palette.length;
        ctx.fillStyle = palette[colorIdx];
        ctx.fillRect(c * cellW, r * cellH, cellW + 1, cellH + 1);

        if (lumBoost > 0.25) {
          ctx.fillStyle =
            variant === 'new-money'
              ? `rgba(244, 198, 114, ${(lumBoost * 0.34).toFixed(3)})`
              : `rgba(246, 178, 86, ${(lumBoost * 0.36).toFixed(3)})`;
          ctx.fillRect(c * cellW, r * cellH, cellW + 1, cellH + 1);
        }

        // Leaded glass bevel border
        ctx.strokeStyle = 'rgba(10, 6, 5, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(c * cellW, r * cellH, cellW, cellH);
      }
    }

    // 2. Central radiant rose-window / oculus behind artwork
    const oculusY = variant === 'new-money' ? h * 0.3 : h * 0.34;
    const oculusGlow = ctx.createRadialGradient(w * 0.5, oculusY, 12, w * 0.5, oculusY, 270);
    oculusGlow.addColorStop(0, 'rgba(255, 232, 172, 0.92)');
    oculusGlow.addColorStop(0.32, 'rgba(222, 166, 76, 0.58)');
    oculusGlow.addColorStop(0.7, 'rgba(130, 44, 34, 0.22)');
    oculusGlow.addColorStop(1, 'rgba(15, 8, 7, 0)');
    ctx.fillStyle = oculusGlow;
    ctx.fillRect(0, 0, w, h);

    // Ornate geometric stained-glass rose ring
    ctx.save();
    ctx.translate(w * 0.5, oculusY);
    for (let ring = 1; ring <= 3; ring++) {
      ctx.beginPath();
      ctx.arc(0, 0, ring * 46, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(24, 12, 10, 0.72)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, ring * 46 - 2, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(235, 196, 120, 0.38)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    for (let s = 0; s < 12; s++) {
      const a = (s * Math.PI) / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 20, Math.sin(a) * 20);
      ctx.lineTo(Math.cos(a) * 145, Math.sin(a) * 145);
      ctx.strokeStyle = 'rgba(24, 12, 10, 0.65)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();

    if (variant === 'new-money') {
      // Volumetric sunbeams
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5, oculusY);
        ctx.lineTo(w * 0.5 + i * 120 - 38, h);
        ctx.lineTo(w * 0.5 + i * 120 + 38, h);
        ctx.closePath();
        const beam = ctx.createLinearGradient(w * 0.5, oculusY, w * 0.5, h);
        beam.addColorStop(0, 'rgba(255, 224, 152, 0.22)');
        beam.addColorStop(1, 'rgba(255, 224, 152, 0)');
        ctx.fillStyle = beam;
        ctx.fill();
      }

      // Renaissance city skyline & grand dome silhouettes
      ctx.fillStyle = '#1E080D';
      const buildings = [
        [45, 285, 68, 250],
        [128, 245, 58, 290],
        [215, 200, 210, 335],
        [454, 240, 62, 295],
        [530, 280, 65, 255],
      ];
      for (const [bx, by, bw, bh] of buildings) {
        ctx.fillRect(bx, by, bw, bh);
        ctx.beginPath();
        ctx.arc(bx + bw / 2, by, bw / 2, Math.PI, 0);
        ctx.fill();
        // Lit arched cathedral windows in towers
        ctx.fillStyle = 'rgba(235, 190, 108, 0.45)';
        ctx.fillRect(bx + bw * 0.36, by + 28, bw * 0.28, 42);
        ctx.fillStyle = '#1E080D';
      }

      // Grand monumental multi-arch stone bridge spanning horizontally
      ctx.fillStyle = '#17070A';
      ctx.fillRect(0, 495, w, 40);
      for (let i = 0; i < 4; i++) {
        const px = 28 + i * 150;
        ctx.fillRect(px, 525, 34, 335);
        ctx.beginPath();
        ctx.arc(px + 92, 560, 58, Math.PI, 0, false);
        ctx.lineWidth = 24;
        ctx.strokeStyle = '#17070A';
        ctx.stroke();
      }

      // Shimmering golden canal below bridge
      const water = ctx.createLinearGradient(0, 585, 0, h);
      water.addColorStop(0, 'rgba(225, 172, 82, 0.34)');
      water.addColorStop(0.5, 'rgba(68, 16, 26, 0.65)');
      water.addColorStop(1, 'rgba(11, 6, 6, 0.96)');
      ctx.fillStyle = water;
      ctx.fillRect(0, 585, w, h - 585);

      for (let r = 0; r < 28; r++) {
        const ry = 595 + r * 9;
        const rw = 190 - r * 4;
        ctx.fillStyle = `rgba(244, 206, 128, ${(0.32 - r * 0.009).toFixed(3)})`;
        ctx.fillRect(w * 0.5 - rw / 2 + Math.sin(r * 0.8) * 14, ry, rw, 2.5);
      }

      // Bridge golden lantern beacons
      for (let i = 0; i < 6; i++) {
        const lx = 58 + i * 104;
        const ly = 490;
        const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26);
        g.addColorStop(0, 'rgba(255, 240, 188, 0.98)');
        g.addColorStop(0.4, 'rgba(235, 182, 88, 0.5)');
        g.addColorStop(1, 'rgba(235, 182, 88, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, 26, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // RAÍZES: Monumental ancestral stained-glass tree of life
      const canopyShards = ['#8F2B1D', '#BD5828', '#DFA048', '#521A10', '#752D18', '#E7BA68'];
      for (let i = 0; i < 72; i++) {
        const angle = (i * 2.39996);
        const radius = Math.sqrt(i / 72) * 195;
        const cx = w * 0.5 + Math.cos(angle) * radius;
        const cy = 225 + Math.sin(angle) * (radius * 0.72);
        const sr = 22 + (i % 5) * 8;
        ctx.fillStyle = canopyShards[i % canopyShards.length];
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(cx, cy, sr, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(18, 9, 7, 0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Sculpted dark wood trunk
      ctx.fillStyle = '#1E0D08';
      ctx.beginPath();
      ctx.moveTo(w * 0.43, 250);
      ctx.quadraticCurveTo(w * 0.46, 440, w * 0.34, 575);
      ctx.lineTo(w * 0.66, 575);
      ctx.quadraticCurveTo(w * 0.54, 440, w * 0.57, 250);
      ctx.closePath();
      ctx.fill();

      // Golden bark highlights
      ctx.strokeStyle = 'rgba(229, 178, 94, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.48, 280);
      ctx.quadraticCurveTo(w * 0.49, 430, w * 0.44, 560);
      ctx.stroke();

      // Intertwining glowing deep roots
      const drawRoot = (
        sx: number,
        sy: number,
        cpx: number,
        cpy: number,
        ex: number,
        ey: number,
        widthPx: number
      ) => {
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(cpx, cpy, ex, ey);
        ctx.lineWidth = widthPx;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#190A06';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(cpx, cpy, ex, ey);
        ctx.lineWidth = Math.max(2, widthPx * 0.28);
        ctx.strokeStyle = 'rgba(242, 182, 86, 0.55)';
        ctx.stroke();
      };

      drawRoot(245, 560, 140, 640, 58, 825, 16);
      drawRoot(280, 565, 200, 670, 165, 845, 13);
      drawRoot(315, 565, 315, 690, 310, 850, 14);
      drawRoot(355, 565, 425, 665, 465, 840, 13);
      drawRoot(390, 560, 500, 635, 585, 820, 16);

      drawRoot(295, 285, 210, 210, 115, 125, 12);
      drawRoot(320, 275, 310, 180, 290, 85, 11);
      drawRoot(345, 285, 435, 205, 525, 130, 12);
    }

    // 3. Monumental arched Gothic stained-glass framing border & stone tracery
    ctx.strokeStyle = '#0D0807';
    ctx.lineWidth = 8;
    for (const mx of [w * 0.24, w * 0.5, w * 0.76]) {
      ctx.beginPath();
      ctx.moveTo(mx, 0);
      ctx.lineTo(mx, h);
      ctx.stroke();
    }
    for (const my of [h * 0.26, h * 0.52, h * 0.78]) {
      ctx.beginPath();
      ctx.moveTo(0, my);
      ctx.lineTo(w, my);
      ctx.stroke();
    }

    // Ornamental stained glass border frame
    ctx.strokeStyle = 'rgba(229, 196, 130, 0.36)';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, w - 36, h - 36);
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
