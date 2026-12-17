import './fonts';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Grain} from './components/Background';
import {Captions} from './components/Captions';
import {Cena1} from './scenes/Cena1';
import {FPS, H, W, sec} from './theme';
import {TOTAL_SECONDS, at} from './timeline';

/** Câmera lenta sempre andando para a frente. */
const Camera: React.FC<{children: React.ReactNode}> = ({children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, 120], [1, 1.04])})`}}>{children}</AbsoluteFill>;
};

const CENA1_END = () => at(2, 'corrida');

export const Corrida: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Sequence durationInFrames={CENA1_END()} name="Cena 1 · modelo errado">
      <Camera><Cena1 /></Camera>
    </Sequence>
    {/* Cenas 2 a 12 entram aqui, uma por vez, depois de aprovadas. */}
    <Captions />
    <Grain />
    <Audio src={staticFile('audio/narracao.mp3')} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <>
    <Composition id="Corrida" component={Corrida} durationInFrames={sec(TOTAL_SECONDS)} fps={FPS} width={W} height={H} />
    <Composition id="Cena1" component={Corrida} durationInFrames={CENA1_END()} fps={FPS} width={W} height={H} />
  </>
);
