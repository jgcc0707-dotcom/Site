import './fonts';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {at} from './timeline';
import {Background} from './components/Background';
import {Captions} from './components/Captions';
import {Cena1} from './scenes/Cena1';
import {Cena2} from './scenes/Cena2';
import {Fog, World} from './world/World';
import {T, raceState} from './world/race';
import {FPS, H, W, sec} from './theme';
import {TOTAL_SECONDS} from './timeline';

/** Câmera lenta sempre andando para a frente (cena 1, antes da pista). */
const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 120], [1, 1.04])})`}}>{children}</AbsoluteFill>;
};

/** Pista e carros: um só mundo 3D, contínuo de uma corrida para a outra. */
/**
 * Desfoque de movimento de verdade, como no After Effects: o mundo é desenhado
 * várias vezes em instantes um pouco anteriores e as imagens viram uma média.
 * Só entra quando a câmera se move rápido (economiza renderização).
 */
const BLUR_WINDOWS = () => [[T.s2() + 18, T.s2() + 56]];
const Race: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.s2() - 4) return null;
  const on = BLUR_WINDOWS().some(([a, b]) => f >= a && f <= b);
  const n = on ? 7 : 1;
  const shutter = 0.6; // fração do frame em que o "obturador" fica aberto
  return (
    <AbsoluteFill>
      {Array.from({length: n}).map((_, i) => (
        <AbsoluteFill key={i} style={{opacity: 1 / (i + 1)}}>
          <World s={raceState(f - (n > 1 ? (shutter * i) / (n - 1) : 0))} fog={false} />
        </AbsoluteFill>
      ))}
      <Fog cam={raceState(f).cam} />
    </AbsoluteFill>
  );
};

/** "Soco" de zoom nas batidas da narração. */
const PUNCHES = () => [at(2, 'corrida')];
const Punch: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  const s = PUNCHES().reduce((acc, p) => {
    const t = f - p;
    if (t < 0) return acc;
    const k = t < 2 ? t / 2 : Math.exp(-(t - 2) / 5);
    return acc + 0.06 * k;
  }, 1);
  return <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

export const Corrida: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Punch>
      <Race />
      <Sequence durationInFrames={T.s2()} name="Cena 1 · modelo errado">
        <Camera><Cena1 /></Camera>
      </Sequence>
      <Sequence from={T.s2()} durationInFrames={T.s3() - T.s2()} name="Cena 2 · corrida">
        <Cena2 />
      </Sequence>
    </Punch>
    {/* Cenas 3 a 12 entram aqui, uma por vez, depois de aprovadas. */}
    <Captions />
    <Audio src={staticFile('audio/narracao.mp3')} />
  </AbsoluteFill>
);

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
