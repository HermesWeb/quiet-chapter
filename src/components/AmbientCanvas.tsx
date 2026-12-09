'use client';

import { useEffect, useRef } from 'react';

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const orbs = [
      { x: 0.22, y: 0.25, r: 0.48, speed: 0.00018, phase: 0.4, color: '122, 28, 46', alpha: 0.14 },
      { x: 0.78, y: 0.72, r: 0.52, speed: 0.00014, phase: 2.1, color: '200, 178, 138', alpha: 0.075 },
      { x: 0.52, y: 0.48, r: 0.4, speed: 0.00011, phase: 4.3, color: '28, 42, 68', alpha: 0.11 },
    ];

    const render = (time: number) => {
      ctx.fillStyle = '#08090C';
      ctx.fillRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      for (const orb of orbs) {
        const cx = width * (orb.x + Math.sin(time * orb.speed + orb.phase) * 0.08);
        const cy = height * (orb.y + Math.cos(time * orb.speed * 0.85 + orb.phase) * 0.08);
        const radius = minDim * orb.r;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${orb.color}, ${orb.alpha})`);
        grad.addColorStop(1, 'rgba(8, 9, 12, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full pointer-events-none"
      />
      <div className="film-grain" aria-hidden="true" />
    </>
  );
}