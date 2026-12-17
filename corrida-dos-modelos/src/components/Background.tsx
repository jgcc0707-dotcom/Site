import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {C} from '../theme';

/**
 * Noite quase preta com brilho violeta no alto, chão em perspectiva que
 * anda sempre para a frente, partículas de luz e granulação de filme.
 */
export const Background: React.FC<{glow?: number; floor?: number; speed?: number}> = ({glow = 1, floor = 1, speed = 1}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      {/* brilho violeta no alto */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(70% 36% at 50% -6%, rgba(155,123,234,${0.5 * glow}) 0%, rgba(155,123,234,${0.14 * glow}) 45%, transparent 75%)`,
        }}
      />
      {/* chão em perspectiva, andando para a frente */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1120, height: 800, perspective: 520, perspectiveOrigin: '50% 0%', opacity: floor}}>
        <div
          style={{
            position: 'absolute',
            left: -1600,
            right: -1600,
            top: 0,
            height: 3200,
            transformOrigin: '50% 0%',
            transform: 'rotateX(78deg)',
            backgroundImage:
              'linear-gradient(rgba(237,237,242,.16) 3px, transparent 3px), linear-gradient(90deg, rgba(155,123,234,.24) 3px, transparent 3px)',
            backgroundSize: '130px 130px, 130px 130px',
            backgroundPosition: `0 ${(f * 9 * speed) % 130}px, 50% 0`,
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 70%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 70%, transparent 100%)',
          }}
        />
      </div>
      {/* linha do horizonte */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 1116,
          height: 2,
          opacity: 0.6 * floor,
          background: 'linear-gradient(90deg, transparent, rgba(155,123,234,.8), transparent)',
          boxShadow: '0 0 40px 6px rgba(155,123,234,.35)',
        }}
      />
      {/* partículas de luz */}
      {Array.from({length: 26}).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const y0 = random(`y${i}`) * 1920;
        const sp = 0.4 + random(`s${i}`) * 1.2;
        const y = (y0 - f * sp * 2 + 1920 * 4) % 1920;
        const r = 2 + random(`r${i}`) * 5;
        const tw = 0.25 + 0.35 * Math.sin(f / 9 + i);
        const col = i % 3 === 0 ? '237,237,242' : '155,123,234';
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: r,
              background: `rgba(${col},${tw})`,
              boxShadow: `0 0 ${r * 4}px rgba(${col},${tw * 0.8})`,
              filter: r > 5 ? 'blur(1.5px)' : undefined,
            }}
          />
        );
      })}
      {/* vinheta */}
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, transparent 50%, rgba(0,0,0,.62) 100%)'}} />
    </AbsoluteFill>
  );
};

/** Granulação de filme por cima de tudo. */
export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.22}}>
      <svg width="1080" height="1920">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
