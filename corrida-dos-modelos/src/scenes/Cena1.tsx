import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FONT} from '../theme';
import {at} from '../timeline';
import {shake} from '../components/shake';

/**
 * Cena 1 · "modelo errado"
 * Seletor "MODELO · Opus ▾" no meio; em "errado" o carimbo vermelho bate com tranco.
 * Um cursor clica e o menu abre com Haiku, Sonnet e Opus acendendo um por um.
 */
export const MODELS = [
  {name: 'Haiku', color: C.haiku},
  {name: 'Sonnet', color: C.sonnet},
  {name: 'Opus', color: C.opus},
] as const;

export const SEL = {w: 680, h: 150, y: 860};
const ROW = 124;

export const cena1Timing = () => {
  const stamp = at(1, 'errado');
  const click = at(1, 'Claude') + 16;
  const lights = [click + 12, click + 21, click + 30];
  return {stamp, click, lights};
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {stamp, click, lights} = cena1Timing();

  // entrada do seletor
  const inS = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  // tranco no carimbo
  const sh = shake(frame, stamp, 22, 14);
  const jolt = frame >= stamp ? Math.exp(-(frame - stamp) / 4) * Math.sin((frame - stamp) * 1.6) : 0;

  // cursor
  const cur = interpolate(frame, [click - 18, click - 2], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const press = frame >= click && frame < click + 5 ? 0.82 : 1;
  const curX = interpolate(cur, [0, 1], [880, 760]);
  const curY = interpolate(cur, [0, 1], [1500, SEL.y + 92]);

  // menu
  const open = spring({frame: frame - click - 2, fps, config: {damping: 16, stiffness: 170}});

  // carimbo
  const st = frame - stamp;
  const stScale = st < 0 ? 0 : interpolate(st, [0, 5], [2.6, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const gone = interpolate(frame, [click - 2, click + 8], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const stOp = st < 0 ? 0 : interpolate(st, [0, 2], [0, 1], clamp) * (1 - gone);

  return (
    <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) rotate(${sh.r}deg)`}}>
      {/* seletor */}
      <div
        style={{
          position: 'absolute',
          left: (1080 - SEL.w) / 2,
          top: SEL.y,
          width: SEL.w,
          height: SEL.h,
          borderRadius: 38,
          background: 'linear-gradient(180deg, rgba(237,237,242,.09), rgba(237,237,242,.03))',
          border: `2px solid ${frame >= click ? 'rgba(155,123,234,.7)' : C.line}`,
          boxShadow: '0 30px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 46px',
          gap: 26,
          opacity: inS,
          transform: `translateY(${interpolate(inS, [0, 1], [40, 0]) + jolt * 26}px) scale(${interpolate(inS, [0, 1], [0.92, 1]) - Math.abs(jolt) * 0.03}) rotate(${jolt * 1.5}deg)`,
        }}
      >
        <span style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 28, letterSpacing: '0.18em', color: C.dim}}>MODELO</span>
        <span style={{width: 8, height: 8, borderRadius: 4, background: C.dim}} />
        <span style={{fontFamily: FONT.title, fontWeight: 700, fontSize: 58, color: C.opus, flex: 1}}>Opus</span>
        <svg width="40" height="40" viewBox="0 0 24 24" style={{transform: `rotate(${open * 180}deg)`}}>
          <path d="M5 9l7 7 7-7" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* menu */}
      <div
        style={{
          position: 'absolute',
          left: (1080 - SEL.w) / 2,
          top: SEL.y + SEL.h + 18,
          width: SEL.w,
          borderRadius: 34,
          padding: 14,
          background: 'rgba(18,18,28,.96)',
          border: `2px solid ${C.line}`,
          boxShadow: '0 40px 90px rgba(0,0,0,.6)',
          transformOrigin: '50% 0',
          transform: `scaleY(${open}) translateY(${(1 - open) * -20}px)`,
          opacity: interpolate(open, [0, 0.3], [0, 1], clamp),
        }}
      >
        {MODELS.map((m, i) => {
          const lit = interpolate(frame, [lights[i], lights[i] + 5], [0, 1], clamp);
          return (
            <div
              key={m.name}
              style={{
                height: ROW,
                borderRadius: 24,
                display: 'flex',
                alignItems: 'center',
                gap: 30,
                padding: '0 34px',
                background: `rgba(${hex(m.color)}, ${0.1 * lit})`,
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  background: lit > 0 ? m.color : 'rgba(237,237,242,.15)',
                  opacity: 0.35 + 0.65 * lit,
                  boxShadow: `0 0 ${36 * lit}px ${10 * lit}px rgba(${hex(m.color)}, .55)`,
                }}
              />
              <span
                style={{
                  fontFamily: FONT.title,
                  fontWeight: 700,
                  fontSize: 54,
                  flex: 1,
                  color: lit > 0.5 ? m.color : 'rgba(237,237,242,.32)',
                  textShadow: `0 0 ${30 * lit}px rgba(${hex(m.color)}, .5)`,
                }}
              >
                {m.name}
              </span>
              {m.name === 'Opus' && (
                <svg width="38" height="38" viewBox="0 0 24 24" style={{opacity: 0.35 + 0.65 * lit}}>
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={C.opus} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* carimbo ERRADO */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: SEL.y - 34,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: stOp,
          transform: `translateY(${-gone * 120}px) scale(${stScale * (1 - gone * 0.4)}) rotate(${-9 - gone * 8}deg)`,
        }}
      >
        <div
          style={{
            border: `9px solid ${C.red}`,
            borderRadius: 22,
            padding: '14px 42px 18px',
            fontFamily: FONT.title,
            fontWeight: 800,
            fontSize: 132,
            letterSpacing: '0.04em',
            color: C.red,
            background: 'rgba(10,10,16,.55)',
            boxShadow: `0 0 60px rgba(229,72,77,.45), inset 0 0 40px rgba(229,72,77,.25)`,
            textShadow: '0 0 30px rgba(229,72,77,.5)',
          }}
        >
          ERRADO
        </div>
      </div>

      {/* cursor */}
      <svg
        width="78"
        height="78"
        viewBox="0 0 24 24"
        style={{
          position: 'absolute',
          left: curX,
          top: curY,
          opacity: interpolate(frame, [click - 18, click - 12, lights[2] + 10, lights[2] + 18], [0, 1, 1, 0], clamp),
          transform: `scale(${press})`,
          transformOrigin: '10% 10%',
          filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.6))',
        }}
      >
        <path d="M4 2.5l15 9.2-6.6 1.3 3.7 7.3-2.7 1.3-3.7-7.3L4 19.2z" fill={C.ink} stroke={C.bg} strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      {/* onda do clique */}
      {frame >= click && frame < click + 14 && (
        <div
          style={{
            position: 'absolute',
            left: 760 - 60,
            top: SEL.y + 92 - 60,
            width: 120,
            height: 120,
            borderRadius: 60,
            border: `4px solid ${C.violet}`,
            opacity: 1 - (frame - click) / 14,
            transform: `scale(${0.3 + (frame - click) / 10})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

function hex(h: string) {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
