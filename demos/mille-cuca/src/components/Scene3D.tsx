import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/format';

/** Carrega a cena 3D sob demanda (three.js fica num arquivo separado). Sem WebGL, mostra uma foto. */
export function Scene3D({ className = '' }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>('loading');
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let alive = true;
    const ok = (() => {
      try {
        return !!document.createElement('canvas').getContext('webgl2');
      } catch {
        return false;
      }
    })();
    if (!ok) {
      setState('fallback');
      return;
    }
    import('../three/cafeScene')
      .then(({ mountCafeScene }) => {
        if (!alive || !host.current) return;
        dispose = mountCafeScene(host.current, {
          reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
          onReady: () => alive && setState('ready'),
        });
      })
      .catch(() => alive && setState('fallback'));
    return () => {
      alive = false;
      dispose?.();
    };
  }, []);
  return (
    <div className={`relative ${className}`}>
      <div ref={host} className={`absolute inset-0 transition-opacity duration-700 ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`} aria-hidden />
      {state === 'fallback' && <img src={asset('img/hero-cookies.webp')} alt="" className="absolute inset-[12%] h-[76%] w-[76%] rounded-full object-cover" />}
      {state === 'loading' && <span aria-hidden className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-laranja/15 blur-xl" />}
    </div>
  );
}
