import { useEffect, useRef } from 'react';

interface AtmosphericCanvasProps {
  disabled?: boolean;
  tint?: string;
  density?: number;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

export function AtmosphericCanvas({
  disabled = false,
  tint = '229, 196, 130',
  density = 36,
}: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (disabled) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let motes: Mote[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      motes = Array.from({ length: density }, (_, idx) => ({
        x: ((idx * 137.5) % 100) * 0.01 * width,
        y: ((idx * 73.1) % 100) * 0.01 * height,
        vx: (Math.sin(idx * 1.7) * 0.14) + 0.04,
        vy: -0.14 - (idx % 5) * 0.04,
        radius: 0.9 + (idx % 4) * 0.55,
        alpha: 0.2 + (idx % 5) * 0.1,
        phase: idx * 0.8,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();
    const render = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 16.67;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const mote of motes) {
        mote.x += mote.vx * dt;
        mote.y += mote.vy * dt;
        mote.phase += 0.018 * dt;

        if (mote.y < -12) mote.y = height + 12;
        if (mote.x > width + 12) mote.x = -12;
        if (mote.x < -12) mote.x = width + 12;

        const flicker = 0.65 + 0.35 * Math.sin(mote.phase);
        const a = mote.alpha * flicker;

        const grad = ctx.createRadialGradient(
          mote.x,
          mote.y,
          0,
          mote.x,
          mote.y,
          mote.radius * 3.5
        );
        grad.addColorStop(0, `rgba(${tint}, ${a.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${tint}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [disabled, tint, density]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="atmospheric-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
