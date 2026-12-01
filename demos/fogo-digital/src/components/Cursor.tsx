import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useFinePointer, useMotionOK } from '../hooks/useMotionOK';

/** Cursor com brilho (somente mouse). Cresce sobre elementos interativos. */
export function Cursor() {
  const fine = useFinePointer();
  const ok = useMotionOK();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!fine || !ok) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest('a,button,[role="button"],[data-cursor]'));
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [fine, ok, x, y]);

  if (!fine || !ok) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[90] -ml-[150px] -mt-[150px] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.16),transparent_65%)]"
      />
      <motion.div
        aria-hidden
        style={{ x, y }}
        animate={{ scale: hover ? 2.6 : 1, opacity: hover ? 0.9 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[91] -ml-2 -mt-2 h-4 w-4 rounded-full border border-volt bg-fire/40 mix-blend-screen"
      />
    </>
  );
}
