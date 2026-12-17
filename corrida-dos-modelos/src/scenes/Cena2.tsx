import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {GRID_Z, T, camAt, fallTiming} from '../world/race';
import {LABEL, LANES, project} from '../world/World';
import {C, FONT} from '../theme';
import {MODELS, SEL} from './Cena1';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

/**
 * Cena 2 · "corrida": os três itens do menu caem na pista e viram os carros.
 * (A pista e os carros são o mundo 3D, desenhado por baixo desta camada.)
 */
export const Cena2: React.FC = () => {
  const f = useCurrentFrame();
  const top = SEL.y + SEL.h + 18 + 14;
  return (
    <AbsoluteFill>
      {/* seletor sobe e some */}
      <div
        style={{
          position: 'absolute',
          left: (1080 - SEL.w) / 2,
          top: SEL.y,
          width: SEL.w,
          height: SEL.h,
          borderRadius: 38,
          border: '2px solid rgba(155,123,234,.7)',
          background: 'linear-gradient(180deg, rgba(237,237,242,.09), rgba(237,237,242,.03))',
          display: 'flex',
          alignItems: 'center',
          padding: '0 46px',
          gap: 26,
          opacity: interpolate(f, [0, 8], [1, 0], clamp),
          transform: `translateY(${interpolate(f, [0, 8], [0, -80], clamp)}px) scale(${interpolate(f, [0, 8], [1, 0.9], clamp)})`,
        }}
      >
        <span style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 28, letterSpacing: '0.18em', color: C.dim}}>MODELO</span>
        <span style={{width: 8, height: 8, borderRadius: 4, background: C.dim}} />
        <span style={{fontFamily: FONT.title, fontWeight: 700, fontSize: 58, color: C.opus}}>Opus</span>
      </div>
      {/* itens do menu caem na pista e viram a etiqueta de cada carro */}
      {MODELS.map((m, i) => {
        const {start, land} = fallTiming(i);
        const k = interpolate(f + T.s2(), [start, land], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
        const cl = camAt(land);
        const L = LABEL.lift + LABEL.h / 2; // etiqueta gira de frente para a câmera, presa à base do carro
        const pr = (cl.pitch * Math.PI) / 180;
        const tgt = project(LANES[i], -L * Math.cos(pr), GRID_Z - L * Math.sin(pr), cl);
        const x0 = 540;
        const y0 = top + i * 124 + 62;
        const cx = interpolate(k, [0, 1], [x0, tgt.x]);
        const cy = interpolate(k, [0, 1], [y0, tgt.y]) - Math.sin(k * Math.PI) * 60;
        const w = interpolate(k, [0, 1], [SEL.w - 28, 250 * tgt.k]);
        const h = interpolate(k, [0, 1], [124, 74 * tgt.k]);
        const fs = interpolate(k, [0, 1], [54, 38 * tgt.k]);
        const op = f + T.s2() >= land ? 0 : 1;
        return (
          <div
            key={m.name}
            style={{
              position: 'absolute',
              left: cx - w / 2,
              top: cy - h / 2,
              width: w,
              height: h,
              borderRadius: h / 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: k > 0.5 ? 'center' : 'flex-start',
              gap: interpolate(k, [0, 1], [30, 14 * tgt.k]),
              padding: `0 ${interpolate(k, [0, 1], [34, 20 * tgt.k])}px`,
              background: `rgba(${rgb(m.color)}, ${interpolate(k, [0, 1], [0.1, 0.25])})`,
              border: `${interpolate(k, [0, 1], [0, 3])}px solid ${m.color}`,
              opacity: op,
              filter: `blur(${Math.sin(k * Math.PI) * 3}px)`,
              boxShadow: `0 0 ${30 * k}px rgba(${rgb(m.color)}, .5)`,
            }}
          >
            <span style={{flex: 'none', width: fs * 0.5, height: fs * 0.5, borderRadius: fs, background: m.color, boxShadow: `0 0 26px 6px rgba(${rgb(m.color)}, .55)`}} />
            <span style={{fontFamily: FONT.title, fontWeight: 700, fontSize: fs, color: m.color, whiteSpace: 'nowrap'}}>{m.name}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
