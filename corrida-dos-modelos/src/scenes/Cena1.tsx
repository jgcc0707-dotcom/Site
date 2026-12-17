import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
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

export const SEL = {w: 700, h: 156, y: 840};
const ROW = 126;
const X0 = (1080 - SEL.w) / 2;

export const cena1Timing = () => {
  const stamp = at(1, 'errado');
  const click = at(1, 'Claude') + 16;
  const lights = [click + 12, click + 21, click + 30];
  return {stamp, click, lights};
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

/** O seletor (usado também no reflexo do chão). */
const Selector: React.FC<{open: number; active: boolean; glow: number}> = ({open, active, glow}) => (
  <div
    style={{
      width: SEL.w,
      height: SEL.h,
      borderRadius: 40,
      background: 'linear-gradient(180deg, rgba(237,237,242,.11), rgba(237,237,242,.03))',
      border: `2px solid ${active ? 'rgba(155,123,234,.85)' : 'rgba(237,237,242,.16)'}`,
      boxShadow: `0 30px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.12), 0 0 ${70 * glow}px ${8 * glow}px rgba(155,123,234,.35)`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 48px',
      gap: 26,
      backdropFilter: 'blur(14px)',
    }}
  >
    <span style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 28, letterSpacing: '0.2em', color: C.dim}}>MODELO</span>
    <span style={{width: 8, height: 8, borderRadius: 4, background: C.dim}} />
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: 11,
        background: C.opus,
        boxShadow: '0 0 18px 4px rgba(237,237,242,.55)',
      }}
    />
    <span style={{fontFamily: FONT.title, fontWeight: 700, fontSize: 60, color: C.opus, flex: 1, letterSpacing: '-0.01em'}}>Opus</span>
    <svg width="42" height="42" viewBox="0 0 24 24" style={{transform: `rotate(${open * 180}deg)`}}>
      <path d="M5 9l7 7 7-7" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {stamp, click, lights} = cena1Timing();

  // entrada do seletor: sobe do chão com brilho
  const inS = spring({frame: frame - 2, fps, config: {damping: 15, stiffness: 120}});
  // impacto do carimbo
  const sh = shake(frame, stamp + 3, 26, 16);
  const st = frame - stamp;
  const hit = st >= 3 ? Math.exp(-(st - 3) / 5) : 0; // 1 no impacto, decai
  const jolt = st >= 3 ? Math.exp(-(st - 3) / 4) * Math.sin((st - 3) * 1.7) : 0;
  const punch = 1 + 0.045 * hit;

  // cursor: entra em curva vindo de baixo à direita
  const k = interpolate(frame, [click - 20, click - 1], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const P0 = {x: 940, y: 1560};
  const P1 = {x: 980, y: 1060};
  const P2 = {x: 790, y: SEL.y + 96};
  const bx = (1 - k) ** 2 * P0.x + 2 * (1 - k) * k * P1.x + k ** 2 * P2.x;
  const by = (1 - k) ** 2 * P0.y + 2 * (1 - k) * k * P1.y + k ** 2 * P2.y;
  const press = frame >= click && frame < click + 5 ? 0.8 : 1;

  // menu
  const open = spring({frame: frame - click - 2, fps, config: {damping: 15, stiffness: 160}});
  const active = frame >= click;
  const selGlow = interpolate(frame, [click, click + 8], [0, 1], clamp);

  // carimbo: desce de muito perto (escala 2.8) e crava em 4 frames
  const stScale = st < 0 ? 0 : interpolate(st, [0, 3], [2.8, 1], {...clamp, easing: Easing.in(Easing.quad)}) * (1 + 0.06 * hit);
  const gone = interpolate(frame, [click - 2, click + 8], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const stOp = st < 0 ? 0 : interpolate(st, [0, 2], [0, 1], clamp) * (1 - gone);
  const stampTf = `translateY(${-gone * 140}px) scale(${stScale * (1 - gone * 0.45)}) rotate(${-9 - gone * 10}deg)`;

  const selTf = `translateY(${interpolate(inS, [0, 1], [70, 0]) + jolt * 30}px) scale(${interpolate(inS, [0, 1], [0.9, 1]) - Math.abs(jolt) * 0.035}) rotate(${jolt * 1.8}deg)`;

  return (
    <AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px) rotate(${sh.r}deg) scale(${punch})`}}>
      {/* filtro de tinta do carimbo */}
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id="ink" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="3" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.72" result="holes" />
          <feComposite in="d" in2="holes" operator="in" />
        </filter>
      </svg>

      {/* reflexo do seletor no chão */}
      <div
        style={{
          position: 'absolute',
          left: X0,
          top: SEL.y + SEL.h + 8,
          opacity: 0.22 * inS * (1 - open),
          transform: `scaleY(-1) ${selTf}`,
          transformOrigin: '50% 0',
          maskImage: 'linear-gradient(0deg, rgba(0,0,0,.9), transparent 70%)',
          WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,.9), transparent 70%)',
          filter: 'blur(2px)',
        }}
      >
        <Selector open={open} active={active} glow={selGlow} />
      </div>

      {/* seletor */}
      <div style={{position: 'absolute', left: X0, top: SEL.y, opacity: inS, transform: selTf}}>
        <Selector open={open} active={active} glow={selGlow} />
      </div>

      {/* menu */}
      <div
        style={{
          position: 'absolute',
          left: X0,
          top: SEL.y + SEL.h + 18,
          width: SEL.w,
          borderRadius: 36,
          padding: 14,
          background: 'linear-gradient(180deg, rgba(24,22,36,.97), rgba(14,14,22,.97))',
          border: '2px solid rgba(237,237,242,.12)',
          boxShadow: '0 50px 110px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.06)',
          transformOrigin: '50% 0',
          transform: `perspective(1200px) rotateX(${(1 - open) * -40}deg) scaleY(${0.4 + 0.6 * open})`,
          opacity: interpolate(open, [0, 0.25], [0, 1], clamp),
          overflow: 'hidden',
        }}
      >
        {MODELS.map((m, i) => {
          const t = frame - lights[i];
          const lit = interpolate(t, [0, 5], [0, 1], clamp);
          const sweep = interpolate(t, [0, 12], [-0.3, 1.3], clamp); // rastro de farol
          const pulse = t >= 0 ? 1 + 0.5 * Math.exp(-t / 4) : 1;
          return (
            <div
              key={m.name}
              style={{
                position: 'relative',
                height: ROW,
                borderRadius: 26,
                display: 'flex',
                alignItems: 'center',
                gap: 30,
                padding: '0 36px',
                overflow: 'hidden',
                background: `linear-gradient(90deg, rgba(${rgb(m.color)}, ${0.16 * lit}), rgba(${rgb(m.color)}, ${0.03 * lit}))`,
                transform: `translateX(${interpolate(open, [0, 1], [-30 * (i + 1), 0])}px)`,
              }}
            >
              {t >= 0 && t < 14 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: `${sweep * 100 - 22}%`,
                    width: '22%',
                    background: `linear-gradient(90deg, transparent, rgba(${rgb(m.color)}, .35), transparent)`,
                    mixBlendMode: 'screen',
                  }}
                />
              )}
              <span
                style={{
                  position: 'relative',
                  width: 30,
                  height: 30,
                  borderRadius: 15,
                  background: lit > 0 ? m.color : 'rgba(237,237,242,.14)',
                  transform: `scale(${pulse})`,
                  boxShadow: `0 0 ${40 * lit}px ${12 * lit}px rgba(${rgb(m.color)}, .6)`,
                }}
              />
              <span
                style={{
                  position: 'relative',
                  fontFamily: FONT.title,
                  fontWeight: 700,
                  fontSize: 56,
                  flex: 1,
                  color: lit > 0.5 ? m.color : 'rgba(237,237,242,.3)',
                  textShadow: `0 0 ${34 * lit}px rgba(${rgb(m.color)}, .55)`,
                }}
              >
                {m.name}
              </span>
              {m.name === 'Opus' && (
                <svg width="40" height="40" viewBox="0 0 24 24" style={{position: 'relative', opacity: 0.3 + 0.7 * lit}}>
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={C.opus} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* carimbo ERRADO: fantasmas de impacto + carimbo com textura de tinta */}
      {[
        {dx: -10, col: 'rgba(229,72,77,.5)', op: hit * 0.8},
        {dx: 10, col: 'rgba(155,123,234,.45)', op: hit * 0.7},
        {dx: 0, col: C.red, op: 1},
      ].map((g, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: SEL.y - 40,
            display: 'flex',
            justifyContent: 'center',
            opacity: stOp * g.op,
            transform: `translateX(${g.dx * hit * 2}px) ${stampTf}`,
            mixBlendMode: i < 2 ? 'screen' : 'normal',
          }}
        >
          <div
            style={{
              border: `10px solid ${g.col}`,
              borderRadius: 24,
              padding: '14px 44px 20px',
              fontFamily: FONT.title,
              fontWeight: 800,
              fontSize: 138,
              letterSpacing: '0.04em',
              color: g.col,
              background: i === 2 ? 'rgba(10,10,16,.5)' : 'transparent',
              boxShadow: i === 2 ? '0 0 70px rgba(229,72,77,.5), inset 0 0 40px rgba(229,72,77,.25)' : undefined,
              filter: i === 2 ? 'url(#ink)' : 'blur(1px)',
            }}
          >
            ERRADO
          </div>
        </div>
      ))}

      {/* anel de choque no impacto */}
      {st >= 3 && st < 20 && (
        <div
          style={{
            position: 'absolute',
            left: 540 - 300,
            top: SEL.y + SEL.h / 2 - 300,
            width: 600,
            height: 600,
            borderRadius: 300,
            border: `${6 * (1 - (st - 3) / 17)}px solid rgba(229,72,77,.7)`,
            opacity: 1 - (st - 3) / 17,
            transform: `scale(${0.4 + ((st - 3) / 17) * 1.4})`,
          }}
        />
      )}

      {/* clarão vermelho nas bordas */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: hit * 0.9,
          background: 'radial-gradient(90% 70% at 50% 46%, transparent 45%, rgba(229,72,77,.55) 100%)',
        }}
      />

      {/* cursor */}
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        style={{
          position: 'absolute',
          left: bx,
          top: by,
          opacity: interpolate(frame, [click - 20, click - 14, lights[2] + 8, lights[2] + 16], [0, 1, 1, 0], clamp),
          transform: `scale(${press}) rotate(${(1 - k) * -14}deg)`,
          transformOrigin: '12% 10%',
          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,.7))',
        }}
      >
        <path d="M4 2.5l15 9.2-6.6 1.3 3.7 7.3-2.7 1.3-3.7-7.3L4 19.2z" fill={C.ink} stroke={C.bg} strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      {/* onda do clique */}
      {frame >= click && frame < click + 16 && (
        <div
          style={{
            position: 'absolute',
            left: P2.x - 70,
            top: P2.y - 70,
            width: 140,
            height: 140,
            borderRadius: 70,
            border: `4px solid ${C.violet}`,
            boxShadow: '0 0 30px rgba(155,123,234,.6)',
            opacity: 1 - (frame - click) / 16,
            transform: `scale(${0.25 + (frame - click) / 11})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
