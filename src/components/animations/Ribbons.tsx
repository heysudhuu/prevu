'use client';

import { useEffect, useRef } from 'react';

export type RibbonShape = 'lens' | 'comet' | 'even';

export interface RibbonsProps {
  /** Colors drawn for each ribbon from back to front */
  colors?: string[];
  /** Width profile along each ribbon */
  shape?: RibbonShape;
  /** Maximum width of the ribbons in px */
  thickness?: number;
  /** Number of trailing points per ribbon */
  pointCount?: number;
  /** Offset distance between individual ribbons in px */
  spread?: number;
  /** Spring stiffness (0 to 1) */
  stiffness?: number;
  /** Damping / bounce feel (0 to 1, higher = more overshoot) */
  bounce?: number;
  /** Subtle rolling wave intensity (0 to 1) */
  wave?: number;
  /** Soft glow blur in px */
  softness?: number;
  /** Overall opacity (0 to 1) */
  opacity?: number;
  /** Fade ribbon out toward its tail */
  fade?: boolean;
  /** Automatically glide along a smooth path when pointer is idle (ideal for loading screens) */
  autoAnimate?: boolean;
  /** Canvas background color */
  backgroundColor?: string;
  /** Optional className for wrapper */
  className?: string;
}

interface Vec2 {
  x: number;
  y: number;
}

interface RibbonState {
  points: Vec2[];
  velocity: Vec2;
  offset: Vec2;
  spring: number;
  friction: number;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.trim().replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-f]{6}$/i.test(full)) {
    return `rgba(0, 208, 132, ${alpha})`;
  }
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function widthFactor(t: number, shape: RibbonShape): number {
  // t = 0 at head, 1 at tail
  if (shape === 'even') return 1;
  if (shape === 'comet') return Math.max(0.06, 1 - t * 0.94);
  // 'lens'
  return Math.max(0.05, Math.sin(Math.PI * (1 - t)));
}

export default function Ribbons({
  colors = ['#238636', '#00d084', '#38bdf8'],
  shape = 'lens',
  thickness = 22,
  pointCount = 34,
  spread = 16,
  stiffness = 0.5,
  bounce = 0.45,
  wave = 0.18,
  softness = 6,
  opacity = 0.85,
  fade = true,
  autoAnimate = true,
  backgroundColor = 'transparent',
  className = '',
}: RibbonsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const safeColors = colors.length > 0 ? colors : ['#00d084'];
    const count = safeColors.length;
    const center = { x: width / 2, y: height / 2 };

    const ribbons: RibbonState[] = safeColors.map((_, i) => {
      const mid = (count - 1) / 2;
      const offsetIndex = i - mid;
      const angle = (offsetIndex / Math.max(1, count)) * Math.PI * 0.45;
      const offset: Vec2 = {
        x: Math.cos(angle) * offsetIndex * spread,
        y: offsetIndex * spread * 0.75,
      };
      const baseSpring = 0.045 + Math.max(0.05, Math.min(1, stiffness)) * 0.095;
      const baseFriction = 0.72 + Math.max(0, Math.min(1, bounce)) * 0.17;
      const points: Vec2[] = Array.from({ length: pointCount }, () => ({
        x: center.x + offset.x,
        y: center.y + offset.y,
      }));
      return {
        points,
        velocity: { x: 0, y: 0 },
        offset,
        spring: baseSpring * (1 - i * 0.08),
        friction: Math.min(0.92, baseFriction + i * 0.015),
      };
    });

    const target: Vec2 = { x: center.x, y: center.y };
    let lastPointerTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      lastPointerTime = performance.now();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const drawRibbon = (ribbon: RibbonState, color: string, timeSec: number) => {
      const pts = ribbon.points;
      const n = pts.length;
      if (n < 2) return;

      for (let i = 0; i < n - 1; i++) {
        const t = i / (n - 1);
        const p0 = pts[i];
        const p1 = pts[i + 1];

        const waveOffset =
          wave > 0 ? Math.sin(timeSec * 3.2 - i * 0.38) * wave * 3.5 : 0;

        const segWidth = Math.max(1, thickness * widthFactor(t, shape));
        const segAlpha = fade ? opacity * (1 - t * 0.92) : opacity;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y + waveOffset);
        ctx.lineTo(p1.x, p1.y + waveOffset);
        ctx.strokeStyle = hexToRgba(color, segAlpha);
        ctx.lineWidth = segWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      const timeSec = (now - startTime) * 0.001;
      const idleFor = now - lastPointerTime;

      if (autoAnimate && (lastPointerTime === 0 || idleFor > 1400)) {
        const rx = Math.min(width * 0.28, 220);
        const ry = Math.min(height * 0.2, 130);
        target.x = width / 2 + Math.sin(timeSec * 1.15) * rx;
        target.y = height / 2 + Math.sin(timeSec * 2.3) * ry * 0.65;
      }

      ctx.clearRect(0, 0, width, height);

      if (softness > 0) {
        ctx.shadowBlur = softness * 2.2;
      } else {
        ctx.shadowBlur = 0;
      }

      for (let i = 0; i < ribbons.length; i++) {
        const r = ribbons[i];
        const color = safeColors[i];

        const head = r.points[0];
        const tx = target.x + r.offset.x;
        const ty = target.y + r.offset.y;

        if (reducedMotion) {
          head.x += (tx - head.x) * 0.08;
          head.y += (ty - head.y) * 0.08;
        } else {
          r.velocity.x += (tx - head.x) * r.spring;
          r.velocity.y += (ty - head.y) * r.spring;
          r.velocity.x *= r.friction;
          r.velocity.y *= r.friction;
          head.x += r.velocity.x;
          head.y += r.velocity.y;
        }

        // Follow-the-leader trail interpolation
        const follow = 0.42;
        for (let j = 1; j < r.points.length; j++) {
          const prev = r.points[j - 1];
          const curr = r.points[j];
          curr.x += (prev.x - curr.x) * follow;
          curr.y += (prev.y - curr.y) * follow;
        }

        ctx.shadowColor = softness > 0 ? hexToRgba(color, opacity * 0.55) : 'transparent';
        drawRibbon(r, color, timeSec + i * 0.6);
      }

      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      observer.disconnect();
    };
  }, [
    colors,
    shape,
    thickness,
    pointCount,
    spread,
    stiffness,
    bounce,
    wave,
    softness,
    opacity,
    fade,
    autoAnimate,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`}
      style={{ backgroundColor }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
