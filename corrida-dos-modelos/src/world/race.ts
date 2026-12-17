import {Easing, interpolate} from 'remotion';
import {C, FPS} from '../theme';
import {at, phrase} from '../timeline';
import {Badge, BoxState, Cam, CarState, LANES, WorldState} from './World';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);
const IN = Easing.in(Easing.quad);
const OUT = Easing.out(Easing.cubic);
const IO = Easing.inOut(Easing.cubic);
const LIN = (x: number) => x;
type Ease = (x: number) => number;

/** Segundo em que a palavra é dita. */
const S = (id: number, word: string, nth = 0) => at(id, word, nth) / FPS;

/** Marcos da corrida, presos às palavras da narração (em frames). */
export const T = {
  s2: () => at(2, 'corrida'),
  s3: () => at(3, 'Corrida'),
};

/** Marcos em segundos, usados pelo mundo, pelas camadas 2D e pelos efeitos sonoros. */
export const EV = () => {
  const vai = S(4, 'Vai');
  const lights0 = S(3, 'rápida') + 0.3;
  const c2 = S(6, 'Corrida');
  const c3 = S(8, 'Corrida');
  const start2 = S(6, 'Escrever') - 0.35;
  const voa = S(7, 'voa');
  const start3 = phrase(8).end + 0.06;
  return {
    card1: S(3, 'Corrida'),
    lights: [0, 1, 2, 3, 4].map((i) => lights0 + i * 0.38),
    vai,
    fin1: S(4, 'terminou'),
    haikuW: S(4, 'Haiku'),
    usar: S(5, 'Usar'),
    formula: S(5, 'Fórmula'),
    padaria: S(5, 'padaria'),
    c2,
    fly2: c2 - 0.85,
    start2,
    escrever: S(6, 'Escrever'),
    analisar: S(6, 'analisar'),
    programar: S(6, 'programar'),
    aqui: S(7, 'Aqui'),
    voa,
    rapido: S(7, 'Rápido'),
    end7: phrase(7).end,
    fly3: S(8, 'Corrida') - 1.0,
    c3,
    complexo: S(8, 'complexo'),
    cheio: S(8, 'cheio'),
    obstaculos: S(8, 'obstáculos'),
    start3,
    bateu: S(9, 'bateu'),
    folego: S(9, 'fôlego'),
    passa: S(10, 'passa'),
    end10: phrase(10).end,
    s11: phrase(11).start,
    melhor: S(11, 'melhor'),
    existe2: S(11, 'Existe', 1),
    certo: S(11, 'certo'),
    end11: phrase(11).end,
    park: phrase(11).end + 0.35,
    cta: phrase(12).start,
  };
};

export const GRID_Z = -980;
const G2 = -9000;
const G3 = -18000;
const F1 = -3400;
const F2 = G2 - 5000;
const PARK = -27000;
const BAKERY = {x: 1150, z: -4300};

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

/** Câmera da cena 2: grua que olha de cima e desce para trás dos carros. */
export const camAt = (f: number): Cam => {
  const t = f - T.s2();
  const k = interpolate(t, [20, 52], [0, 1], {...clamp, easing: ease});
  return {
    x: 0,
    h: interpolate(k, [0, 1], [1700, 560]),
    pitch: interpolate(k, [0, 1], [58, 10]),
    z: GRID_Z + interpolate(k, [0, 1], [220, 1380]) - Math.max(0, t - 52) * 3,
  };
};

/** Interpola por quadros-chave [tempo, valor, easing do trecho que chega nesse ponto]. */
const keys = (t: number, k: [number, number, Ease?][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    const [t1, v1, e] = k[i];
    const [t0, v0] = k[i - 1];
    if (t <= t1) return v0 + (v1 - v0) * (e ?? LIN)((t - t0) / Math.max(1e-6, t1 - t0));
  }
  return k[k.length - 1][1];
};

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pop = (u: number) => (u < 0 ? 0 : interpolate(u, [0, 0.22], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.2))}));
/** Cintilação determinística (pane elétrica). */
const flicker = (t: number) => (Math.sin(t * 91.7) * Math.sin(t * 57.3 + 1.3) > 0.05 ? 1 : 0.25);

/* ───────────── posições dos carros (z) por corrida ───────────── */

const r1 = (t: number) => {
  const e = EV();
  return {
    haiku: keys(t, [[e.vai, GRID_Z], [e.fin1, F1, IN], [e.fin1 + 0.9, F1 - 650, OUT]]),
    sonnet: keys(t, [[e.vai + 0.12, GRID_Z], [e.fin1 + 0.7, F1, IN], [e.fin1 + 1.6, F1 - 520, OUT]]),
    opus: keys(t, [[e.usar, GRID_Z], [e.padaria + 0.1, -4050, IO]]),
    opusX: keys(t, [[e.formula, LANES[2]], [e.padaria + 0.1, 950, IO]]),
  };
};

const r2 = (t: number) => {
  const e = EV();
  return {
    haiku: keys(t, [[e.start2, G2], [e.analisar - 0.1, G2 - 720, IN], [e.analisar + 0.3, G2 - 780, OUT]]),
    sonnet: keys(t, [
      [e.start2 + 0.05, G2],
      [e.voa, G2 - 2100, Easing.bezier(0.45, 0, 0.7, 1)],
      [e.voa + 1.25, F2, Easing.bezier(0.35, 0.3, 0.6, 1)],
      [e.voa + 2.3, F2 - 700, OUT],
    ]),
    opus: keys(t, [[e.start2 + 0.2, G2], [e.fly3 + 0.6, G2 - 2400, Easing.bezier(0.5, 0, 0.8, 1)]]),
  };
};

const r3 = (t: number) => {
  const e = EV();
  const rel = keys(t, [
    [e.start3 + 0.15, 0],
    [e.passa - 0.8, -1500, Easing.bezier(0.5, 0, 0.8, 1)],
    [e.end10, -3700, IO],
    [e.end10 + 1.6, -4500, OUT],
  ]) - Math.max(0, t - (e.end10 + 1.6)) * 90;
  const lane = keys(-rel, [
    [1600, LANES[2]],
    [1800, LANES[1], IO],
    [2200, LANES[1]],
    [2420, LANES[2], IO],
    [3000, LANES[2]],
    [3200, LANES[1], IO],
  ]);
  return {
    haiku: keys(t, [[e.start3, G3], [e.bateu, G3 - 1430, IN]]),
    sonnet: keys(t, [[e.start3 + 0.08, G3], [e.folego - 1.0, G3 - 2100, Easing.bezier(0.5, 0, 0.7, 1)], [e.folego + 0.75, G3 - 2700, OUT]]),
    opus: G3 + rel,
    opusX: lane,
  };
};

/* ───────────── câmera ───────────── */

/** Mínimo acumulado: a câmera nunca anda para trás. */
const runMin = (fn: (t: number) => number, t0: number, t: number) => {
  let m = Infinity;
  for (let s = t0; s < t; s += 1 / FPS) m = Math.min(m, fn(s));
  return Math.min(m, fn(t));
};

const DRONE = {x: 0, h: 1500, pitch: 32};

const cam1 = (t: number): Cam => {
  const e = EV();
  const f = t * FPS;
  const tA = e.vai - 0.6;
  const base = camAt(Math.min(f, tA * FPS));
  // 1) sobe para um plano aéreo que mostra a reta inteira
  const k = interpolate(t, [tA, e.vai + 1.2], [0, 1], {...clamp, easing: IO});
  const drift = Math.max(0, t - (e.vai + 1.2)) * 40;
  const crane = Math.max(0, t - tA) * 0; // grua congelada após tA
  const drone: Cam = {
    x: mix(0, 170, k),
    h: mix(base.h, DRONE.h, k),
    pitch: mix(base.pitch, DRONE.pitch, k),
    z: base.z - crane - drift,
  };
  // balanço na arrancada
  const u = t - e.vai;
  drone.roll = u > 0 ? 1.4 * Math.sin(u * 7) * Math.exp(-u * 1.8) : 0;
  if (t < tA) return {...base, roll: 0};
  // 2) desce atrás do Opus a caminho da padaria
  const w = interpolate(t, [e.usar - 0.2, e.usar + 1.3], [0, 1], {...clamp, easing: IO});
  if (w <= 0) return drone;
  const o = r1(t);
  return {
    x: mix(drone.x, o.opusX * 1.0, w),
    h: mix(drone.h, 640, w),
    pitch: mix(drone.pitch, 6, w),
    z: Math.min(drone.z, o.opus + 1500),
    roll: drone.roll! * (1 - w),
  };
};

const B2 = (t: number): Cam => ({x: 0, h: 560, pitch: 10, z: G2 + 1380 - Math.max(0, t - EV().c2) * 90});
const cam2 = (t: number): Cam => {
  const e = EV();
  const b = B2(t);
  const follow = (s: number) => {
    const d = keys(s, [[e.voa, 1380], [e.voa + 0.8, 1750, OUT], [e.voa + 2.2, 1450, IO]]);
    return Math.min(B2(s).z, r2(s - 0.18).sonnet + d);
  };
  const z = runMin(follow, e.start2, Math.max(e.start2, t));
  const u = t - e.start2;
  return {...b, z, roll: u > 0 ? 1.0 * Math.sin(u * 6.5) * Math.exp(-u * 1.8) : 0};
};

const B3 = (t: number): Cam => ({x: 0, h: 560, pitch: 10, z: G3 + 1380 - Math.max(0, t - EV().c3) * 90});
const cam3 = (t: number): Cam => {
  const e = EV();
  const sw = e.passa - 1.0;
  const target = (s: number) => Math.min(B3(s).z, r3(s).opus + 1450);
  const z = runMin(target, e.start3, Math.max(e.start3, t));
  const opx = r3(t).opusX;
  const xk = interpolate(t, [sw, sw + 1], [0, 1], {...clamp, easing: IO});
  // plano aberto (vê a batida e o Sonnet sem fôlego), depois desce colado no Opus
  const up = interpolate(t, [e.complexo - 0.2, e.obstaculos + 0.4], [0, 1], {...clamp, easing: IO}) * (1 - interpolate(t, [sw, sw + 1.1], [0, 1], {...clamp, easing: IO}));
  // tranco na batida
  const u = t - e.bateu;
  const sh = u > 0 && u < 0.7 ? Math.exp(-u * 6) : 0;
  const v = t - e.start3;
  return {
    x: opx * 0.35 * xk + sh * 60 * Math.sin(u * 70),
    h: mix(560, 1300, up) + sh * 40 * Math.cos(u * 83),
    pitch: mix(10, 26, up),
    z,
    roll: (v > 0 ? 1.0 * Math.sin(v * 6.5) * Math.exp(-v * 1.8) : 0) + sh * 2.4 * Math.sin(u * 55),
  };
};

const camPark = (t: number): Cam => ({x: 0, h: 600, pitch: 11, z: PARK + 1500 - (t - EV().park) * 25});

const blendCam = (a: Cam, b: Cam, k: number): Cam => ({
  x: mix(a.x, b.x, k),
  h: mix(a.h, b.h, k),
  pitch: mix(a.pitch, b.pitch, k),
  z: mix(a.z, b.z, k),
  roll: mix(a.roll ?? 0, b.roll ?? 0, k),
});

/** Câmera do vídeo inteiro: um plano contínuo, sempre andando para a frente. */
export const camera = (t: number): Cam => {
  const e = EV();
  if (t < e.fly2) return cam1(t);
  if (t < e.c2) return blendCam(cam1(e.fly2), B2(e.c2), interpolate(t, [e.fly2, e.c2], [0, 1], {...clamp, easing: IO}));
  if (t < e.fly3) return cam2(t);
  if (t < e.c3) return blendCam(cam2(e.fly3), B3(e.c3), interpolate(t, [e.fly3, e.c3], [0, 1], {...clamp, easing: IO}));
  if (t < e.park) return cam3(t);
  return camPark(t);
};

/* ───────────── estado do mundo ───────────── */

const speedOf = (fn: (t: number) => number, t: number) => Math.abs(fn(t) - fn(t - 1 / FPS)) * FPS;
const trailOf = (v: number) => Math.min(1500, Math.max(0, v - 150) * 0.32);

const car = (i: number, p: Partial<CarState>): CarState => ({
  ...BASE[i],
  x: LANES[i],
  z: GRID_Z,
  drop: 0,
  opacity: 1,
  glow: 1,
  trail: 0,
  flash: 0,
  ...p,
});

const badge = (text: string, color: string, u: number, extra: Partial<Badge> = {}): Badge | undefined =>
  u < 0 ? undefined : {text, color, k: pop(u), ...extra};

/** Carros aparecem num grid novo com um clarão de luz. */
const appear = (t: number, t0: number) => {
  const u = t - t0;
  return {flash: u >= 0 ? Math.exp(-u / 0.14) : 0, opacity: interpolate(u, [0, 0.1], [0, 1], clamp)};
};

const BOXES = (): {label: string[]; x: number; z: number; t: number}[] => {
  const e = EV();
  return [
    {label: ['CONTEXTO', 'LONGO'], x: LANES[0], z: G3 - 1600, t: e.complexo},
    {label: ['DECISÕES'], x: LANES[2], z: G3 - 2000, t: e.cheio},
    {label: ['MIL', 'ARQUIVOS'], x: LANES[0], z: G3 - 2750, t: e.obstaculos},
    {label: ['BUGS'], x: LANES[2], z: G3 - 3400, t: e.obstaculos + 0.4},
  ];
};

export const raceState = (f: number): WorldState => {
  const e = EV();
  const t = f / FPS;
  const t2 = f - T.s2();
  const cam = camera(t);
  const base = {cam, opacity: interpolate(t2, [-2, 8], [0, 1], clamp), boxes: [] as BoxState[]};

  // ── corrida 1 (inclui a cena 2: itens caem no grid) ──
  if (t < e.c2 - 0.1) {
    const p = r1(t);
    const cars = BASE.map((_, i) => {
      const {land} = fallTiming(i);
      const after = f - land;
      const bounce = after > 0 ? 34 * Math.exp(-after / 3.5) * Math.abs(Math.sin(after * 0.9)) : 0;
      const z = [p.haiku, p.sonnet, p.opus][i];
      const v = speedOf((s) => [r1(s).haiku, r1(s).sonnet, r1(s).opus][i], t);
      return car(i, {
        z,
        x: i === 2 ? p.opusX : LANES[i],
        drop: bounce,
        opacity: after >= 0 ? 1 : 0,
        glow: after >= 0 ? interpolate(after, [0, 8], [0.5, 1], clamp) : 0,
        trail: trailOf(v),
        flash: after >= 0 ? Math.exp(-after / 4) : 0,
      });
    });
    // Opus "pensando" enquanto os outros correm
    const think = t - (e.vai + 0.6);
    if (think >= 0 && t < e.usar) {
      const n = Math.max(1, Math.floor(t - e.vai - 0.8));
      cars[2].badge = badge(`Pensando… há ${n} s`, C.opus, think, {mono: true, spinner: t * 430});
      cars[2].glow = 0.55 + 0.2 * Math.sin(t * 5);
    }
    const rise = interpolate(t, [e.formula - 0.2, e.formula + 0.35], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
    return {
      ...base,
      cars,
      lines: [-1150, F1],
      gantries: [F1],
      bakery: rise > 0 ? {...BAKERY, k: rise} : undefined,
    };
  }

  // ── corrida 2: o dia a dia ──
  if (t < e.c3 - 0.1) {
    const p = r2(t);
    const ap = appear(t, e.c2 - 0.1);
    const v = (i: number) => speedOf((s) => [r2(s).haiku, r2(s).sonnet, r2(s).opus][i], t);
    const err = t - e.analisar;
    const cars = [
      car(0, {
        ...ap,
        z: p.haiku,
        x: LANES[0] + (err > 0 && err < 0.5 ? Math.sin(err * 120) * 14 : 0),
        glow: err > 0 ? (err < 0.7 ? flicker(t) : 0.3) : 1,
        trail: err > 0 ? 0 : trailOf(v(0)),
        badge: badge('ERRO', C.red, err),
      }),
      car(1, {...ap, z: p.sonnet, trail: trailOf(v(1)) * (t > e.voa ? 1.6 : 1), badge: badge('Rápido', C.violet, t - e.rapido)}),
      car(2, {...ap, z: p.opus, trail: trailOf(v(2))}),
    ];
    return {...base, cars, lines: [G2 - 170, F2], gantries: [F2]};
  }

  // ── corrida 3: projeto complexo ──
  if (t < e.park) {
    const p = r3(t);
    const ap = appear(t, e.c3 - 0.1);
    const v = (i: number) => speedOf((s) => [r3(s).haiku, r3(s).sonnet, r3(s).opus][i], t);
    const hit = t - e.bateu;
    const crash = hit > 0 ? 1 - Math.exp(-hit / 0.18) : 0;
    const tired = t - e.folego;
    const cars = [
      car(0, {
        ...ap,
        z: p.haiku + 200 * crash,
        x: LANES[0] - 110 * crash,
        drop: hit > 0 ? Math.max(0, 70 * Math.sin(Math.min(Math.PI, hit * 9))) : 0,
        spin: hit > 0 ? -150 * crash + 12 * Math.sin(hit * 20) * Math.exp(-hit * 4) : 0,
        glow: hit > 0 ? (hit < 0.6 ? flicker(t) : 0.25) : 1,
        trail: hit > 0 ? 0 : trailOf(v(0)),
        flash: hit > 0 ? 0.9 * Math.exp(-hit / 0.12) : ap.flash,
        badge: badge('DNF', C.red, hit - 0.12),
      }),
      car(1, {
        ...ap,
        z: p.sonnet,
        glow: tired > 0 ? mix(1, 0.3, Math.min(1, tired / 0.8)) * (tired < 0.9 ? flicker(t + 3) * 0.5 + 0.5 : 1) : 1,
        trail: trailOf(v(1)),
        badge: badge('SEM FÔLEGO', C.amber, tired),
      }),
      car(2, {...ap, z: p.opus, x: p.opusX, trail: trailOf(v(2)) * 1.2}),
    ];
    const boxes: BoxState[] = BOXES().map((b, i) => {
      const u = t - b.t;
      const lift = u < 0 ? 1600 : keys(u, [[0, 1600], [0.28, 0, IN], [0.4, 70, OUT], [0.52, 0, IN]]);
      return {
        label: b.label,
        x: b.x,
        z: b.z,
        lift,
        opacity: u < 0 ? 0 : 1,
        hit: i === 0 && hit > 0 ? Math.max(0.65, Math.exp(-hit / 0.5)) : 0,
      };
    });
    return {...base, cars, boxes, lines: [G3 - 170], gantries: []};
  }

  // ── fim: carros parados, apagados, no fundo ──
  const ap = appear(t, e.park);
  return {
    ...base,
    cars: BASE.map((_, i) => car(i, {z: PARK, opacity: ap.opacity, dim: 0.55, glow: 0.9})),
    lines: [PARK + 300],
    gantries: [],
  };
};

/** Janelas (em frames) em que a câmera anda rápido e o desfoque de movimento entra. */
export const BLUR_WINDOWS = (): [number, number][] => {
  const e = EV();
  const w = (a: number, b: number): [number, number] => [Math.round(a * FPS), Math.round(b * FPS)];
  return [
    [T.s2() + 18, T.s2() + 56],
    w(e.vai - 0.1, e.fin1 + 1.8),
    w(e.usar, e.c2 + 0.3),
    w(e.start2, e.c3 + 0.3),
    w(e.start3, e.end10 + 1.2),
  ];
};
