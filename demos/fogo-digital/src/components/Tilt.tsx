import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMotionOK } from '../hooks/useMotionOK';

/**
 * Inclinação 3D que segue o mouse ou o dedo (pointer events), com reflexo de luz
 * acompanhando o ponteiro. Volta suavemente ao soltar/sair.
 */
export function Tilt({ children, className = '', max = 12, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const ok = useMotionOK();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 18, mass: 0.6 };
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const scale = useSpring(1, spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,194,26,0.35), rgba(255,90,31,0.12) 30%, transparent 60%)`;
  const glareOpacity = useSpring(0, spring);

  if (!ok) return <div className={className}>{children}</div>;

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    scale.set(1);
    glareOpacity.set(0);
  };

  return (
    <div className={`[perspective:900px] ${className}`}>
      <motion.div
        onPointerMove={move}
        onPointerEnter={() => {
          scale.set(1.03);
          glareOpacity.set(1);
        }}
        onPointerDown={() => {
          scale.set(1.03);
          glareOpacity.set(1);
        }}
        onPointerLeave={reset}
        onPointerUp={(e) => e.pointerType !== 'mouse' && reset()}
        onPointerCancel={reset}
        style={{ rotateX: rx, rotateY: ry, scale, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full touch-pan-y will-change-transform"
      >
        {children}
        {glare && (
          <motion.span aria-hidden style={{ background: glareBg, opacity: glareOpacity }} className="pointer-events-none absolute inset-0 z-10 mix-blend-screen" />
        )}
      </motion.div>
    </div>
  );
}
