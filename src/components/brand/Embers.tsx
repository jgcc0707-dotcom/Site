import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  hue: number;
  wobble: number;
}

/**
 * Brasas subindo do forno — assinatura visual do hero.
 * Canvas leve: começa após o carregamento (não disputa com o LCP), pausa fora
 * da tela ou com a aba oculta e não roda com prefers-reduced-motion.
 */
export function Embers({ className, density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let running = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const target = () => Math.round((w < 640 ? 26 : 60) * density);

    const spawn = (initial = false): Particle => {
      const max = 4 + Math.random() * 6;
      return {
        // nascem concentradas na parte de baixo, mais à direita (onde está o forno na foto)
        x: w * (0.35 + Math.random() * 0.65),
        y: initial ? h * (0.3 + Math.random() * 0.7) : h + 10,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.35 + Math.random() * 0.9),
        r: 0.6 + Math.random() * 1.8,
        life: initial ? Math.random() * max : 0,
        max,
        hue: 22 + Math.random() * 28,
        wobble: Math.random() * Math.PI * 2,
      };
    };

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      while (particles.length < target()) particles.push(spawn(particles.length < target() / 2));
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        p.wobble += dt * 2;
        p.x += (p.vx + Math.sin(p.wobble) * 0.18) * 60 * dt;
        p.y += p.vy * 60 * dt;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -20) {
          particles[i] = spawn();
          continue;
        }
        const alpha = Math.sin(Math.PI * t) * 0.85;
        const glow = p.r * 5;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
        g.addColorStop(0, `hsla(${p.hue + 15}, 100%, 72%, ${alpha})`);
        g.addColorStop(0.25, `hsla(${p.hue}, 100%, 55%, ${alpha * 0.55})`);
        g.addColorStop(1, `hsla(${p.hue - 10}, 100%, 40%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    // espera a página ficar ociosa para não competir com o carregamento
    const idle = (window as any).requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const handle = idle(start, { timeout: 2500 });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      (window as any).cancelIdleCallback?.(handle);
      window.clearTimeout(handle);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
