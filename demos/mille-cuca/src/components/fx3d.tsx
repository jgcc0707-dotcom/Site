import { useEffect, useRef, useState } from 'react';

/* Efeitos 3D leves (CSS 3D, sem WebGL): inclinação com reflexo de luz e paralaxe pelo mouse. */

const canHover = () => typeof window !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Posição do mouse na tela, de -1 a 1 (0,0 no celular ou com "reduzir movimento"). */
export function usePointer() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!canHover()) return;
    let raf = 0;
    let nx = 0;
    let ny = 0;
    const on = (e: PointerEvent) => {
      nx = (e.clientX / innerWidth) * 2 - 1;
      ny = (e.clientY / innerHeight) * 2 - 1;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          setP({ x: nx, y: ny });
        });
    };
    addEventListener('pointermove', on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', on);
    };
  }, []);
  return p;
}

/** Card que inclina em 3D seguindo o mouse, com brilho de luz. */
export function Tilt({ children, className = '', max = 10, glare = true }: { children: React.ReactNode; className?: string; max?: number; glare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const shine = useRef<HTMLSpanElement>(null);
  const on = useRef(false);
  useEffect(() => {
    on.current = canHover();
  }, []);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!on.current || !el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg) scale3d(1.02,1.02,1.02)`;
    if (shine.current) {
      shine.current.style.opacity = '1';
      shine.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.28), transparent 55%)`;
    }
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
    if (shine.current) shine.current.style.opacity = '0';
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}>
      {children}
      {glare && <span ref={shine} aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300" />}
    </div>
  );
}
