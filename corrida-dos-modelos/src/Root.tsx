import './fonts';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {at} from './timeline';
import {Background} from './components/Background';
import {Captions} from './components/Captions';
import {CTA, Cena11, Placar, RaceCard, StartLights} from './components/Overlays';
import {Cena1, cena1Timing} from './scenes/Cena1';
import {Cena2} from './scenes/Cena2';
import {Fog, World} from './world/World';
import {BLUR_WINDOWS, EV, T, fallTiming, raceState} from './world/race';
import {C, FPS, H, W, sec} from './theme';
import {TOTAL_SECONDS} from './timeline';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const F = (s: number) => Math.round(s * FPS);

/** Câmera lenta sempre andando para a frente (cena 1, antes da pista). */
const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 120], [1, 1.04])})`}}>{children}</AbsoluteFill>;
};

/**
 * Pista e carros: um só mundo 3D, contínuo de uma corrida para a outra.
 * Desfoque de movimento de verdade, como no After Effects: o mundo é desenhado
 * várias vezes em instantes um pouco anteriores e as imagens viram uma média.
 * Só entra quando a câmera se move rápido (economiza renderização).
 */
const Race: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.s2() - 4) return null;
  const on = BLUR_WINDOWS().some(([a, b]) => f >= a && f <= b);
  const n = on ? 6 : 1;
  const shutter = 0.6;
  const e = EV();
  // cena 11 e CTA: o mundo vira fundo desfocado
  const blur = f < F(e.cta) ? interpolate(f, [F(e.s11) - 4, F(e.s11) + 10], [0, 14], clamp) : interpolate(f, [F(e.cta) - 6, F(e.cta) + 14], [14, 3], clamp);
  return (
    <AbsoluteFill style={{filter: blur > 0.1 ? `blur(${blur}px)` : undefined}}>
      {Array.from({length: n}).map((_, i) => (
        <AbsoluteFill key={i} style={{opacity: 1 / (i + 1)}}>
          <World s={raceState(f - (n > 1 ? (shutter * i) / (n - 1) : 0))} fog={false} />
        </AbsoluteFill>
      ))}
      <Fog cam={raceState(f).cam} />
    </AbsoluteFill>
  );
};

/** Escurece o fundo nas cenas de texto (11 e CTA). */
const Scrim: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV();
  const k = f < F(e.cta) ? interpolate(f, [F(e.s11) - 4, F(e.s11) + 10], [0, 0.72], clamp) : interpolate(f, [F(e.cta) - 6, F(e.cta) + 14], [0.72, 0.45], clamp);
  if (k <= 0) return null;
  return <AbsoluteFill style={{background: `rgba(10,10,16,${k})`}} />;
};

/** "Soco" de zoom nas batidas da narração. */
const PUNCHES = () => {
  const e = EV();
  return [at(2, 'corrida'), F(e.vai), F(e.c2), F(e.voa), F(e.c3), F(e.bateu), F(e.passa), F(e.certo)].map((p, i) => ({p, a: i === 5 ? 0.09 : 0.05}));
};
const Punch: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const s = PUNCHES().reduce((acc, {p, a}) => {
    const t = f - p;
    if (t < 0) return acc;
    const k = t < 2 ? t / 2 : Math.exp(-(t - 2) / 5);
    return acc + a * k;
  }, 1);
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

/** Clarão branco rápido em momentos de impacto (vai!, batida). */
const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const e = EV();
  const k = [F(e.vai), F(e.bateu)].reduce((m, p) => Math.max(m, f >= p ? Math.exp(-(f - p) / 2.5) : 0), 0);
  const red = f >= F(e.bateu) ? Math.exp(-(f - F(e.bateu)) / 6) : 0;
  return (
    <>
      {k > 0.01 && <AbsoluteFill style={{background: `rgba(237,237,242,${0.22 * k})`, mixBlendMode: 'screen'}} />}
      {red > 0.01 && <AbsoluteFill style={{boxShadow: `inset 0 0 ${260 * red}px rgba(229,72,77,${0.8 * red})`}} />}
    </>
  );
};

/* ───────────── efeitos sonoros ───────────── */

type Cue = {s: string; t: number; v?: number};
const cues = (): Cue[] => {
  const e = EV();
  const c1 = cena1Timing();
  const fr = (f: number) => f / FPS;
  return [
    {s: 'stamp', t: fr(c1.stamp), v: 0.55},
    {s: 'click', t: fr(c1.click), v: 0.5},
    ...c1.lights.map((l) => ({s: 'tick', t: fr(l), v: 0.3})),
    {s: 'whoosh', t: fr(T.s2()) - 0.1, v: 0.45},
    ...[0, 1, 2].map((i) => ({s: 'land', t: fr(fallTiming(i).land), v: 0.45})),
    {s: 'riser', t: fr(T.s2() + 20), v: 0.25},
    // corrida 1
    {s: 'whoosh', t: e.card1 - 0.2, v: 0.4},
    {s: 'land', t: e.card1 + 0.12, v: 0.4},
    {s: 'pop', t: at(3, 'Resumir') / FPS, v: 0.35},
    ...e.lights.map((l) => ({s: 'beep', t: l, v: 0.35})),
    {s: 'go', t: e.vai, v: 0.4},
    {s: 'engine', t: e.vai, v: 0.5},
    {s: 'ding', t: e.fin1, v: 0.35},
    ...[0, 1, 2].map((i) => ({s: 'tick', t: e.fin1 + 0.3 + i * 0.13, v: 0.3})),
    {s: 'engine', t: e.usar + 0.1, v: 0.3},
    {s: 'land', t: e.formula + 0.1, v: 0.4},
    {s: 'ding', t: e.padaria, v: 0.2},
    // corrida 2
    {s: 'whoosh', t: e.fly2, v: 0.5},
    {s: 'land', t: e.c2 + 0.12, v: 0.4},
    {s: 'engine', t: e.start2, v: 0.4},
    ...[e.escrever, e.analisar, e.programar].map((t) => ({s: 'pop', t, v: 0.3})),
    {s: 'glitch', t: e.analisar, v: 0.4},
    {s: 'boost', t: e.voa - 0.05, v: 0.55},
    {s: 'pop', t: e.rapido, v: 0.3},
    ...[0, 1, 2].map((i) => ({s: 'tick', t: e.voa + 1.55 + i * 0.13, v: 0.3})),
    // corrida 3
    {s: 'whoosh', t: e.fly3, v: 0.5},
    {s: 'land', t: e.c3 + 0.12, v: 0.4},
    {s: 'drop', t: e.complexo - 0.02, v: 0.45},
    {s: 'drop', t: e.cheio - 0.02, v: 0.45},
    {s: 'drop', t: e.obstaculos - 0.02, v: 0.45},
    {s: 'drop', t: e.obstaculos + 0.38, v: 0.45},
    {s: 'engine', t: e.start3, v: 0.4},
    {s: 'crash', t: e.bateu, v: 0.6},
    {s: 'powerdown', t: e.folego, v: 0.5},
    {s: 'boost', t: e.passa - 0.8, v: 0.5},
    // final
    {s: 'boom', t: e.s11, v: 0.45},
    {s: 'dissolve', t: e.existe2 - 0.6, v: 0.4},
    {s: 'boom', t: e.certo, v: 0.35},
    ...[0, 1, 2].map((i) => ({s: 'pop', t: e.certo + (4 + i * 7) / FPS, v: 0.3})),
    {s: 'whoosh', t: e.cta - 0.3, v: 0.35},
    {s: 'cta', t: e.cta + 0.05, v: 0.4},
  ];
};

const Sound: React.FC = () => (
  <>
    <Audio src={staticFile('sfx/bed.wav')} volume={0.16} />
    {cues().map((c, i) => (
      <Sequence key={i} from={Math.max(0, F(c.t))} name={`sfx ${c.s}`}>
        <Audio src={staticFile(`sfx/${c.s}.wav`)} volume={c.v ?? 0.4} />
      </Sequence>
    ))}
  </>
);

export const Corrida: React.FC = () => {
  const e = EV();
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Background />
      <Punch>
        <Race />
        <Flash />
        <Sequence durationInFrames={T.s2()} name="Cena 1 · modelo errado">
          <Camera>
            <Cena1 />
          </Camera>
        </Sequence>
        <Sequence from={T.s2()} durationInFrames={T.s3() - T.s2()} name="Cena 2 · corrida">
          <Cena2 />
        </Sequence>
      </Punch>
      <Scrim />
      <RaceCard
        n={1}
        id={3}
        words={['Tarefa', 'rápida']}
        keyWords={['rápida']}
        chips={[{text: 'Resumir um e-mail', t: at(3, 'Resumir') / FPS}]}
        tIn={e.card1}
        tOut={e.vai - 0.2}
      />
      <StartLights />
      <Placar
        n={1}
        tIn={e.fin1 + 0.2}
        tOut={e.usar - 0.3}
        rows={[
          {name: 'Haiku', color: C.haiku, time: '1,0 s'},
          {name: 'Sonnet', color: C.sonnet, time: '+0,7 s'},
          {name: 'Opus', color: C.opus, time: 'pensando…', timeColor: C.dim},
        ]}
      />
      <RaceCard
        n={2}
        id={6}
        words={['O', 'dia', 'a', 'dia']}
        keyWords={['dia', 'a']}
        chips={[
          {text: 'Escrever', t: e.escrever},
          {text: 'Analisar', t: e.analisar},
          {text: 'Programar', t: e.programar},
        ]}
        tIn={e.c2}
        tOut={e.aqui - 0.4}
      />
      <Placar
        n={2}
        tIn={e.voa + 1.45}
        tOut={e.fly3 + 0.5}
        rows={[
          {name: 'Sonnet', color: C.sonnet, time: '1,4 s'},
          {name: 'Opus', color: C.opus, time: '+2,6 s'},
          {name: 'Haiku', color: C.haiku, time: 'ERRO', timeColor: C.red},
        ]}
      />
      <RaceCard n={3} id={8} words={['Projeto', 'complexo']} keyWords={['complexo']} chips={[]} tIn={e.c3} tOut={e.start3 + 0.4} />
      <Captions />
      <Cena11 />
      <CTA />
      <Audio src={staticFile('audio/narracao.mp3')} />
      <Sound />
    </AbsoluteFill>
  );
};

/** Prévia de um trecho do vídeo (para aprovar cena por cena). */
const Trecho: React.FC<{from: number}> = ({from}) => (
  <Sequence from={-from}>
    <Corrida />
  </Sequence>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Corrida" component={Corrida} durationInFrames={sec(TOTAL_SECONDS)} fps={FPS} width={W} height={H} />
    <Composition id="Cena1" component={Corrida} durationInFrames={T.s2()} fps={FPS} width={W} height={H} />
    <Composition
      id="Cena2"
      component={Trecho}
      defaultProps={{from: T.s2() - 30}}
      durationInFrames={T.s3() - T.s2() + 30 + 15}
      fps={FPS}
      width={W}
      height={H}
    />
  </>
);
