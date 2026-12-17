import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, FPS, SAFE} from '../theme';
import {phrase, wordsOf} from '../timeline';
import {EV} from '../world/race';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const F = (s: number) => Math.round(s * FPS);
const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

/** Entrada de palavra: sobe, desfoca e assenta (a palavra-chave entra grande e pesada). */
const useWord = (from: number, key = false) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f - from;
  const s = spring({frame: t, fps, config: key ? {damping: 10, mass: 0.7, stiffness: 170} : {damping: 16, stiffness: 220}});
  return {
    display: 'inline-block',
    opacity: t < 0 ? 0 : interpolate(t, [0, 3], [0, 1], clamp),
    transform: key ? `scale(${interpolate(s, [0, 1], [2.2, 1])})` : `translateY(${interpolate(s, [0, 1], [30, 0])}px) scale(${interpolate(s, [0, 1], [0.75, 1])})`,
    filter: `blur(${interpolate(t, [0, 5], [10, 0], clamp)}px)`,
  } as React.CSSProperties;
};

const Word: React.FC<{from: number; k?: boolean; color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({from, k, color, children, style}) => {
  const st = useWord(from, k);
  return (
    <span style={{...st, color: color ?? (k ? C.violet : C.ink), textShadow: k ? '0 0 40px rgba(155,123,234,.6)' : undefined, ...style}}>{children}</span>
  );
};

/* ───────────── cartão "CORRIDA N" que cai do topo ───────────── */

type Chip = {text: string; t: number; color?: string};
export const RaceCard: React.FC<{n: number; id: number; words: string[]; keyWords: string[]; chips: Chip[]; tIn: number; tOut: number}> = ({
  n,
  id,
  words,
  keyWords,
  chips,
  tIn,
  tOut,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < F(tIn) - 2 || f > F(tOut) + 14) return null;
  const drop = spring({frame: f - F(tIn), fps, config: {damping: 13, stiffness: 120, mass: 0.9}});
  const out = interpolate(f, [F(tOut), F(tOut) + 12], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const ws = wordsOf(phrase(id));
  const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const seen: Record<string, number> = {};
  const time = (w: string) => {
    const nth = (seen[w] = (seen[w] ?? -1) + 1);
    return ws.filter((x) => clean(x.text) === clean(w))[nth]?.from ?? F(tIn);
  };
  // barra de progresso da corrida, que corre no rodapé do cartão
  const bar = interpolate(f, [F(tIn) + 8, F(tOut)], [0, 1], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE,
        right: SAFE,
        top: 230,
        transform: `translateY(${interpolate(drop, [0, 1], [-560, 0]) - out * 520}px) rotate(${interpolate(drop, [0, 1], [-4, 0])}deg)`,
        opacity: 1 - out,
        borderRadius: 40,
        padding: '40px 52px 46px',
        background: 'linear-gradient(180deg, rgba(26,24,40,.94), rgba(14,13,22,.94))',
        border: '2px solid rgba(155,123,234,.55)',
        boxShadow: '0 30px 80px rgba(0,0,0,.55), 0 0 60px rgba(155,123,234,.22), inset 0 1px 0 rgba(237,237,242,.12)',
        overflow: 'hidden',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT.mono, fontWeight: 700, fontSize: 32, letterSpacing: '0.22em', color: C.violet}}>
        <span style={{width: 14, height: 14, borderRadius: 7, background: C.violet, boxShadow: '0 0 18px 4px rgba(155,123,234,.6)'}} />
        CORRIDA {n}
        <span style={{flex: 1, height: 2, background: 'linear-gradient(90deg, rgba(155,123,234,.6), transparent)'}} />
        <span style={{color: C.dim, letterSpacing: '0.1em'}}>{String(n).padStart(2, '0')}/03</span>
      </div>
      <div
        style={{
          marginTop: 22,
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: '0.3em',
          fontFamily: FONT.title,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1.08,
          textTransform: 'uppercase',
          letterSpacing: '-0.01em',
        }}
      >
        {words.map((w, i) => (
          <Word key={i} from={time(w)} k={keyWords.includes(w)}>
            {w}
          </Word>
        ))}
      </div>
      {chips.length > 0 && (
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 30}}>
          {chips.map((c) => {
            const u = f - F(c.t);
            const s = spring({frame: u, fps, config: {damping: 12, stiffness: 200}});
            const col = c.color ?? C.ink;
            return (
              <div
                key={c.text}
                style={{
                  height: 76,
                  padding: '0 30px',
                  borderRadius: 38,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  border: `2px solid rgba(${rgb(col)}, .55)`,
                  background: `rgba(${rgb(col)}, .1)`,
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 34,
                  color: col,
                  opacity: u < 0 ? 0 : 1,
                  transform: `scale(${interpolate(s, [0, 1], [0.5, 1])})`,
                }}
              >
                <span style={{fontSize: 30, opacity: 0.7}}>›</span>
                {c.text}
              </div>
            );
          })}
        </div>
      )}
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: `${bar * 100}%`, background: 'linear-gradient(90deg, rgba(155,123,234,.2), #9B7BEA)', boxShadow: '0 0 14px #9B7BEA'}} />
    </div>
  );
};

/* ───────────── luzes de largada ───────────── */

export const StartLights: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV();
  const a = F(e.lights[0]) - 10;
  const off = F(e.vai);
  if (f < a || f > off + 16) return null;
  const inK = interpolate(f, [a, a + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.5))});
  const outK = interpolate(f, [off + 4, off + 14], [0, 1], clamp);
  return (
    <div
      style={{
        position: 'absolute',
        left: 150,
        right: 150,
        top: 640,
        height: 170,
        borderRadius: 34,
        background: 'linear-gradient(180deg, #17151f, #0c0b12)',
        border: '2px solid rgba(237,237,242,.14)',
        boxShadow: '0 24px 60px rgba(0,0,0,.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        transform: `translateY(${(1 - inK) * -80 - outK * 60}px)`,
        opacity: inK * (1 - outK),
      }}
    >
      {e.lights.map((l, i) => {
        const on = f >= F(l) && f < off;
        const just = f - F(l);
        return (
          <div
            key={i}
            style={{
              width: 104,
              height: 104,
              borderRadius: 52,
              background: on ? 'radial-gradient(circle at 40% 35%, #ff9a9d, #E5484D 45%, #7a1418)' : 'radial-gradient(circle at 40% 35%, #2a2733, #121018)',
              boxShadow: on ? `0 0 ${40 + (just < 4 ? 40 : 0)}px 8px rgba(229,72,77,.75), inset 0 0 0 3px rgba(255,255,255,.15)` : 'inset 0 0 0 3px rgba(237,237,242,.08)',
              transform: `scale(${on && just < 4 ? 1.12 : 1})`,
            }}
          />
        );
      })}
    </div>
  );
};

/* ───────────── placar estilo transmissão de F1 ───────────── */

type Row = {name: string; color: string; time: string; timeColor?: string};
export const Placar: React.FC<{n: number; rows: Row[]; tIn: number; tOut: number}> = ({n, rows, tIn, tOut}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < F(tIn) || f > F(tOut) + 14) return null;
  const out = interpolate(f, [F(tOut), F(tOut) + 12], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const head = spring({frame: f - F(tIn), fps, config: {damping: 15, stiffness: 160}});
  return (
    <div style={{position: 'absolute', left: SAFE + 20, right: SAFE + 20, top: 1440, opacity: 1 - out, transform: `translateX(${out * -120}px)`}}>
      <div
        style={{
          height: 70,
          borderRadius: '22px 22px 0 0',
          background: C.violet,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 30px',
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: '0.16em',
          color: C.bg,
          transform: `scaleX(${head})`,
          transformOrigin: '0 50%',
        }}
      >
        <span>CORRIDA {n} · RESULTADO</span>
        <span>● AO VIVO</span>
      </div>
      {rows.map((r, i) => {
        const s = spring({frame: f - F(tIn) - 5 - i * 4, fps, config: {damping: 16, stiffness: 180}});
        return (
          <div
            key={r.name}
            style={{
              height: 104,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              padding: '0 30px',
              background: i % 2 ? 'rgba(18,17,28,.94)' : 'rgba(24,22,36,.94)',
              borderRadius: i === rows.length - 1 ? '0 0 22px 22px' : 0,
              borderLeft: '2px solid rgba(237,237,242,.08)',
              borderRight: '2px solid rgba(237,237,242,.08)',
              borderBottom: '2px solid rgba(237,237,242,.06)',
              transform: `translateX(${(1 - s) * -140}px)`,
              opacity: s,
            }}
          >
            <span style={{width: 70, fontFamily: FONT.title, fontWeight: 800, fontSize: 46, color: i === 0 ? C.violet : C.ink}}>{i + 1}º</span>
            <span style={{width: 10, height: 56, borderRadius: 5, background: r.color, boxShadow: `0 0 18px rgba(${rgb(r.color)}, .6)`}} />
            <span style={{flex: 1, fontFamily: FONT.title, fontWeight: 700, fontSize: 46, color: C.ink, textTransform: 'uppercase'}}>{r.name}</span>
            <span style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 38, color: r.timeColor ?? C.ink}}>{r.time}</span>
          </div>
        );
      })}
    </div>
  );
};

/* ───────────── cena 11: não existe melhor, existe o certo ───────────── */

const CARDS = [
  {name: 'Haiku', color: C.haiku, title: 'Tarefas rápidas', sub: 'resumir · classificar · responder rápido'},
  {name: 'Sonnet', color: C.sonnet, title: 'Dia a dia', sub: 'escrever · analisar · programar'},
  {name: 'Opus', color: C.opus, title: 'Projetos complexos', sub: 'sistemas grandes · decisões difíceis'},
];

export const Cena11: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = EV();
  if (f < F(e.s11) - 2 || f > F(e.cta) + 10) return null;
  const ws = wordsOf(phrase(11));
  const w = (i: number) => ws[i].from;
  // "melhor" se desfaz letra por letra
  const dis = F(e.existe2) - 18;
  const part1Out = interpolate(f, [dis + 12, dis + 22], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const out = interpolate(f, [F(e.cta) - 12, F(e.cta)], [0, 1], clamp);
  const letters = 'MELHOR'.split('');
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      {/* parte 1 */}
      <div
        style={{
          position: 'absolute',
          left: SAFE,
          right: SAFE,
          top: 700,
          textAlign: 'center',
          fontFamily: FONT.title,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.12,
          textTransform: 'uppercase',
          opacity: 1 - part1Out,
          transform: `translateY(${-part1Out * 260}px) scale(${1 - part1Out * 0.2})`,
        }}
      >
        <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.3em', flexWrap: 'wrap'}}>
          <Word from={w(0)}>Não</Word>
          <Word from={w(1)}>existe</Word>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.3em', flexWrap: 'wrap'}}>
          <Word from={w(2)}>modelo</Word>
        </div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 8}}>
          <Word from={w(3)} k style={{fontSize: 140}}>
            {letters.map((l, i) => {
              const u = f - dis - i * 2.2;
              const k = interpolate(u, [0, 9], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    opacity: 1 - k,
                    filter: `blur(${k * 18}px)`,
                    transform: `translate(${k * (i - 2.5) * 30}px, ${-k * 120}px) scale(${1 + k * 0.6})`,
                  }}
                >
                  {l}
                </span>
              );
            })}
          </Word>
          {/* risco vermelho atravessa a palavra antes dela sumir */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              right: -10,
              top: '52%',
              height: 14,
              borderRadius: 7,
              background: C.red,
              boxShadow: '0 0 24px rgba(229,72,77,.8)',
              transformOrigin: '0 50%',
              transform: `scaleX(${interpolate(f, [dis - 12, dis - 4], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)})})`,
              opacity: interpolate(f, [dis + 2, dis + 10], [1, 0], clamp),
            }}
          />
        </div>
      </div>
      {/* parte 2 */}
      <div
        style={{
          position: 'absolute',
          left: SAFE,
          right: SAFE,
          top: 260,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: '0.28em',
          fontFamily: FONT.title,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1.12,
          textTransform: 'uppercase',
        }}
      >
        <Word from={w(4)}>Existe</Word>
        <Word from={w(5)}>o</Word>
        <Word from={w(6)}>modelo</Word>
        <Word from={w(7)} k style={{fontSize: 110}}>
          certo
        </Word>
        <Word from={w(8)}>pra</Word>
        <Word from={w(9)}>cada</Word>
        <Word from={w(10)}>corrida</Word>
      </div>
      {/* três cartões empilhados */}
      {CARDS.map((c, i) => {
        const t0 = F(e.certo) + 4 + i * 7;
        const s = spring({frame: f - t0, fps, config: {damping: 15, stiffness: 150}});
        return (
          <div
            key={c.name}
            style={{
              position: 'absolute',
              left: SAFE,
              right: SAFE,
              top: 760 + i * 250,
              height: 220,
              borderRadius: 34,
              padding: '0 44px',
              display: 'flex',
              alignItems: 'center',
              gap: 34,
              background: 'linear-gradient(180deg, rgba(26,24,40,.95), rgba(14,13,22,.95))',
              border: `2px solid rgba(${rgb(c.color)}, .5)`,
              boxShadow: `0 24px 60px rgba(0,0,0,.5), 0 0 50px rgba(${rgb(c.color)}, .18)`,
              opacity: f < t0 ? 0 : s,
              transform: `translateY(${(1 - s) * 140}px) scale(${interpolate(s, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 30,
                flex: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `rgba(${rgb(c.color)}, .14)`,
                border: `3px solid ${c.color}`,
                boxShadow: `0 0 34px rgba(${rgb(c.color)}, .45)`,
              }}
            >
              <span style={{width: 34, height: 34, borderRadius: 17, background: c.color, boxShadow: `0 0 22px 6px rgba(${rgb(c.color)}, .6)`}} />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0}}>
              <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 30, letterSpacing: '0.18em', color: c.color, textTransform: 'uppercase'}}>{c.name}</div>
              <div style={{fontFamily: FONT.title, fontWeight: 800, fontSize: 52, color: C.ink, textTransform: 'uppercase', lineHeight: 1.05}}>{c.title}</div>
              <div style={{fontFamily: FONT.mono, fontWeight: 500, fontSize: 28, color: C.dim}}>{c.sub}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ───────────── CTA: comenta "GUIA" ───────────── */

export const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = EV();
  const t0 = F(e.cta);
  if (f < t0 - 2) return null;
  const s = spring({frame: f - t0, fps, config: {damping: 11, stiffness: 140, mass: 0.8}});
  const sub = spring({frame: f - t0 - 14, fps, config: {damping: 16, stiffness: 160}});
  const pulse = f > t0 + 30 ? 1 + 0.035 * Math.max(0, Math.sin((f - t0 - 30) / 7)) : 1;
  const ring = ((f - t0 - 30) % 42) / 42;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', flexDirection: 'column', gap: 56, padding: `500px ${SAFE}px 0`}}>
      <div style={{fontFamily: FONT.mono, fontWeight: 700, fontSize: 32, letterSpacing: '0.24em', color: C.violet, opacity: sub, transform: `translateY(${(1 - sub) * -20}px)`}}>
        GUIA DO CLAUDE · INICIANTES
      </div>
      <div style={{position: 'relative'}}>
        {f > t0 + 30 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 80,
              border: '4px solid rgba(155,123,234,.8)',
              transform: `scale(${1 + ring * 0.25})`,
              opacity: 1 - ring,
            }}
          />
        )}
        <div
          style={{
            height: 160,
            padding: '0 64px',
            borderRadius: 80,
            background: C.ink,
            display: 'flex',
            alignItems: 'center',
            gap: 30,
            boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 90px rgba(155,123,234,.45)',
            transform: `scale(${interpolate(s, [0, 1], [0.4, 1]) * pulse})`,
            opacity: f < t0 ? 0 : Math.min(1, s * 1.5),
          }}
        >
          <svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke={C.bg} strokeWidth="2.2" strokeLinejoin="round">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
            <path d="M8 8.5h8M8 12h5" strokeLinecap="round" />
          </svg>
          <span style={{fontFamily: FONT.title, fontWeight: 800, fontSize: 60, color: C.bg, textTransform: 'uppercase', whiteSpace: 'nowrap'}}>
            Comenta <span style={{color: C.violet}}>“GUIA”</span>
          </span>
        </div>
      </div>
      <div
        style={{
          fontFamily: FONT.title,
          fontWeight: 700,
          fontSize: 44,
          lineHeight: 1.3,
          color: C.ink,
          textAlign: 'center',
          opacity: sub,
          transform: `translateY(${(1 - sub) * 30}px)`,
        }}
      >
        e eu te mando o guia do Claude
        <br />
        pra iniciantes
      </div>
    </AbsoluteFill>
  );
};
