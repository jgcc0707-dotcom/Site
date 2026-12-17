import {Easing, interpolate} from 'remotion';
import {C} from '../theme';
import {at} from '../timeline';
import {Cam, CarState, LANES, WorldState} from './World';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);

/** Marcos da corrida, presos às palavras da narração. */
export const T = {
  s2: () => at(2, 'corrida'),
  s3: () => at(3, 'Corrida'),
};

export const GRID_Z = -980;

export const BASE: Pick<CarState, 'id' | 'name' | 'color'>[] = [
  {id: 'haiku', name: 'Haiku', color: C.haiku},
  {id: 'sonnet', name: 'Sonnet', color: C.sonnet},
  {id: 'opus', name: 'Opus', color: C.opus},
];

/** Quando cada item do menu cai e vira carro. */
export const fallTiming = (i: number) => {
  const start = T.s2() + i * 4;
  return {start, land: start + 12};
};

export const camAt = (f: number): Cam => {
  const t = f - T.s2();
  // 1) olhando de cima para a pista, logo abaixo do menu: os itens caem no grid
  // 2) a câmera sobe o olhar e se posiciona atrás dos carros, mostrando a reta
  // 3) daí em diante, sempre andando para a frente
  const k = interpolate(t, [20, 52], [0, 1], {...clamp, easing: ease});
  return {
    x: 0,
    h: interpolate(k, [0, 1], [1700, 560]),
    pitch: interpolate(k, [0, 1], [58, 10]),
    z: GRID_Z + interpolate(k, [0, 1], [220, 1380]) - Math.max(0, t - 52) * 3,
  };
};

/** Estado do mundo 3D em cada frame do vídeo inteiro. */
export const raceState = (f: number): WorldState => {
  const t = f - T.s2();
  const cars: CarState[] = BASE.map((b, i) => {
    const {land} = fallTiming(i);
    const after = f - land;
    const bounce = after > 0 ? 34 * Math.exp(-after / 3.5) * Math.abs(Math.sin(after * 0.9)) : 0;
    return {
      ...b,
      x: LANES[i],
      z: GRID_Z,
      drop: bounce,
      opacity: after >= 0 ? 1 : 0,
      glow: after >= 0 ? interpolate(after, [0, 8], [0.5, 1], clamp) : 0,
      trail: 0,
      flash: after >= 0 ? Math.exp(-after / 4) : 0,
    };
  });
  return {cam: camAt(f), cars, opacity: interpolate(t, [-2, 8], [0, 1], clamp)};
};
