import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SAFE, sec} from '../theme';
import {PHRASES, Pos, wordsOf} from '../timeline';

const TOP: Record<Pos, number> = {top: 250, upper: 420, center: 760, lower: 1180};

/** Legenda palavra por palavra, presa à narração. Palavra-chave em violeta, maior e com peso. */
/** Frases cujo texto já aparece desenhado na cena (cartões, CTA). */
const HIDE = [3, 6, 8, 11, 12];

export const Captions: React.FC<{only?: number[]; size?: number}> = ({only, size = 76}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = PHRASES.find(
    (x) => (!only || only.includes(x.id)) && (only || !HIDE.includes(x.id)) && frame >= sec(x.start) - 2 && frame < sec(x.end) + 10,
  );
  if (!p) return null;
  const out = interpolate(frame, [sec(p.end) + 2, sec(p.end) + 10], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{padding: `${TOP[p.pos]}px ${SAFE}px 0`, opacity: out}}>
      {/* sombra discreta atrás da legenda, para ler sobre qualquer fundo */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(10,10,16,.0) ${TOP[p.pos] - 220}px, rgba(10,10,16,.62) ${TOP[p.pos] + 40}px, rgba(10,10,16,.5) ${TOP[p.pos] + 300}px, rgba(10,10,16,0) ${TOP[p.pos] + 560}px)`,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: '0.28em',
          rowGap: 6,
          fontFamily: FONT.title,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.1,
          textTransform: 'uppercase',
          color: C.ink,
          textAlign: 'center',
          letterSpacing: '-0.01em',
        }}
      >
        {wordsOf(p).map((w) => {
          const t = frame - w.from;
          // "VOA!" gigante na frase do Sonnet
          const giant = p.id === 7 && /^voa/i.test(w.text);
          const s = spring({frame: t, fps, config: w.key ? {damping: 9, mass: 0.6, stiffness: 180} : {damping: 16, stiffness: 220}});
          const scale = w.key || giant ? interpolate(s, [0, 1], [2.1, 1]) : interpolate(s, [0, 1], [0.7, 1]);
          const y = w.key ? 0 : interpolate(s, [0, 1], [28, 0]);
          const blur = interpolate(t, [0, w.key ? 4 : 5], [10, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <span
              key={w.i}
              style={{
                display: 'inline-block',
                opacity: t < 0 ? 0 : interpolate(t, [0, 3], [0, 1], {extrapolateRight: 'clamp'}),
                transform: `translateY(${y}px) scale(${scale})`,
                filter: `blur(${blur}px)`,
                color: w.key || giant ? C.violet : C.ink,
                fontSize: giant ? '2.4em' : w.key ? '1.32em' : '1em',
                textShadow: w.key || giant ? '0 0 40px rgba(155,123,234,.55)' : '0 4px 24px rgba(0,0,0,.6)',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
