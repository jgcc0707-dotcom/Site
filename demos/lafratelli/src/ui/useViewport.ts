import { useEffect, useState } from 'react';

/** Dimensões da janela, atualizadas no resize (para animações calculadas em px). */
export function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [v, setV] = useState(read);
  useEffect(() => {
    const on = () => setV(read());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return { ...v, desk: v.w >= 768 };
}
