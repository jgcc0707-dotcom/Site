import { useEffect, useState } from 'react';

/** true quando o visitante NÃO pediu movimento reduzido. */
export function useMotionOK() {
  const [ok, setOk] = useState(() =>
    typeof window === 'undefined' ? true : !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setOk(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return ok;
}

/** true em dispositivos com mouse (cursor personalizado e efeitos de hover). */
export function useFinePointer() {
  const [fine] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
  return fine;
}
