import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../theme';

/**
 * Mundo 3D em CSS: pista em perspectiva e carros de luz.
 * Coordenadas em px: x para a direita, y para baixo (chão em y = 0),
 * z para perto da câmera (a pista avança para z negativo).
 */
export type Cam = {x: number; h: number; z: number; pitch: number; roll?: number; sx?: number; sy?: number};
export type CarState = {
  id: 'haiku' | 'sonnet' | 'opus';
  name: string;
  color: string;
  x: number;
  z: number;
  drop: number; // altura acima do chão (queda na largada)
  opacity: number;
  glow: number; // 0 apagado, 1 aceso
  trail: number; // comprimento do rastro
  flash: number; // clarão ao tocar o chão
  dim?: number; // 0..1 apagado no fundo
};
export type WorldState = {cam: Cam; cars: CarState[]; opacity: number};

export const TRACK = {w: 1300, len: 16000, start: -1150};
export const LANES = [-400, 0, 400];
export const FOCAL = 1100;
export const ORIGIN = {x: 540, y: 1920 * 0.46};
export const LABEL = {lift: 190, h: 86};

/** Onde um ponto do mundo aparece na tela (mesma conta que o CSS faz). */
export const project = (x: number, y: number, z: number, cam: Cam) => {
  const px = x - cam.x;
  const py = y + cam.h;
  const pz = z - cam.z;
  const a = (-cam.pitch * Math.PI) / 180;
  const y2 = py * Math.cos(a) - pz * Math.sin(a);
  const z2 = py * Math.sin(a) + pz * Math.cos(a) + FOCAL;
  const k = FOCAL / (FOCAL - z2);
  return {x: ORIGIN.x + px * k, y: ORIGIN.y + y2 * k, k};
};

const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

/** Um plano deitado no chão: canto em (x, z), largura w, comprimento len para a frente (-z). */
const Ground: React.FC<{x: number; z: number; w: number; len: number; y?: number; style?: React.CSSProperties}> = ({
  x,
  z,
  w,
  len,
  y = 0,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: w,
      height: len,
      transformOrigin: '0 0',
      transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(-90deg)`,
      ...style,
    }}
  />
);

/** Algo em pé, de frente para a câmera, com a base no chão em (x, z). */
const Stand: React.FC<{x: number; z: number; w: number; h: number; lift?: number; face?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  x,
  z,
  w,
  h,
  lift = 0,
  face = 0,
  children,
  style,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: w,
      height: h,
      transformOrigin: `50% ${h + lift}px`,
      transform: `translate3d(${x - w / 2}px, ${-h - lift}px, ${z}px) rotateX(${face}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

const Car: React.FC<{c: CarState; camZ: number; face: number}> = ({c, camZ, face}) => {
  const trail = Math.min(c.trail, camZ - 80 - (c.z + 40));
  const col = rgb(c.color);
  const g = c.glow * (1 - (c.dim ?? 0) * 0.8);
  const op = c.opacity;
  return (
    <>
      {/* farol: luz projetada à frente no chão */}
      <Ground
        x={c.x - 170}
        z={c.z - 40}
        w={340}
        len={900}
        style={{
          opacity: op * g * 0.55,
          background: `linear-gradient(180deg, rgba(${col}, .55), rgba(${col}, .12) 55%, transparent)`,
          clipPath: 'polygon(38% 0, 62% 0, 100% 100%, 0 100%)',
          filter: 'blur(6px)',
        }}
      />
      {/* rastro de luz atrás do carro (para perto da câmera) */}
      {trail > 4 && (
        <Ground
          x={c.x - 70}
          z={c.z + 40 + trail}
          w={140}
          len={trail}
          style={{
            opacity: op * g,
            background: `linear-gradient(0deg, rgba(${col}, .9), rgba(${col}, .25) 45%, transparent)`,
            filter: 'blur(5px)',
            borderRadius: 70,
          }}
        />
      )}
      {/* brilho no chão embaixo do carro */}
      <Ground
        x={c.x - 230}
        z={c.z + 200}
        w={460}
        len={420}
        style={{
          opacity: op * (0.35 + 0.65 * g) * (1 - Math.min(1, c.drop / 900)),
          background: `radial-gradient(closest-side, rgba(${col}, ${0.55 + 0.4 * c.flash}), transparent)`,
        }}
      />
      {/* corpo do carro, feito de luz (vista de trás) */}
      <Stand x={c.x} z={c.z} w={300} h={150} lift={c.drop} face={face} style={{opacity: op}}>
        <svg width="300" height="150" viewBox="0 0 300 150" style={{overflow: 'visible', filter: `drop-shadow(0 0 ${10 + 26 * g}px rgba(${col}, ${0.35 + 0.5 * g}))`}}>
          {/* rodas */}
          <rect x="14" y="84" width="46" height="62" rx="12" fill="#06060A" stroke={`rgba(${col}, ${0.35 + 0.4 * g})`} strokeWidth="3" />
          <rect x="240" y="84" width="46" height="62" rx="12" fill="#06060A" stroke={`rgba(${col}, ${0.35 + 0.4 * g})`} strokeWidth="3" />
          {/* carroceria */}
          <path
            d="M48 128 L62 84 Q70 62 98 56 L202 56 Q230 62 238 84 L252 128 Z"
            fill={`rgba(${col}, ${0.08 + 0.12 * g})`}
            stroke={c.color}
            strokeOpacity={0.45 + 0.55 * g}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* cockpit */}
          <path d="M112 56 Q118 32 150 30 Q182 32 188 56" fill="none" stroke={c.color} strokeOpacity={0.4 + 0.5 * g} strokeWidth="4" />
          {/* aerofólio */}
          <rect x="26" y="20" width="248" height="14" rx="7" fill={`rgba(${col}, ${0.2 + 0.5 * g})`} stroke={c.color} strokeOpacity={0.6 + 0.4 * g} strokeWidth="3" />
          <line x1="96" y1="34" x2="104" y2="58" stroke={c.color} strokeOpacity={0.5 + 0.5 * g} strokeWidth="4" />
          <line x1="204" y1="34" x2="196" y2="58" stroke={c.color} strokeOpacity={0.5 + 0.5 * g} strokeWidth="4" />
          {/* luzes traseiras */}
          <rect x="80" y="96" width="44" height="12" rx="6" fill="#fff" opacity={0.25 + 0.75 * g} />
          <rect x="176" y="96" width="44" height="12" rx="6" fill="#fff" opacity={0.25 + 0.75 * g} />
          <rect x="74" y="92" width="56" height="20" rx="10" fill={c.color} opacity={0.35 * g} />
          <rect x="170" y="92" width="56" height="20" rx="10" fill={c.color} opacity={0.35 * g} />
        </svg>
      </Stand>
      {/* clarão ao tocar o chão */}
      {c.flash > 0.01 && (
        <Stand x={c.x} z={c.z + 2} w={520} h={260} lift={-60} face={face} style={{opacity: c.flash}}>
          <div style={{width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,255,255,.9), rgba(${col}, .55) 40%, transparent)`}} />
        </Stand>
      )}
      {/* etiqueta com o nome */}
      <Stand x={c.x} z={c.z} w={320} h={LABEL.h} lift={c.drop + LABEL.lift} face={face} style={{opacity: op * (1 - (c.dim ?? 0) * 0.6), display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            height: 74,
            padding: '0 28px',
            borderRadius: 37,
            background: 'rgba(10,10,16,.82)',
            border: `3px solid rgba(${col}, ${0.5 + 0.5 * g})`,
            boxShadow: `0 0 ${30 * g}px rgba(${col}, .45)`,
            fontFamily: FONT.title,
            fontWeight: 700,
            fontSize: 38,
            color: c.color,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{width: 18, height: 18, borderRadius: 9, background: c.color, boxShadow: `0 0 16px 3px rgba(${col}, .7)`}} />
          {c.name}
        </div>
      </Stand>
    </>
  );
};

export const World: React.FC<{s: WorldState; fog?: boolean}> = ({s, fog = true}) => {
  const {cam} = s;
  const half = TRACK.w / 2;
  // a pista começa logo à frente da câmera (o CSS desenha errado o que fica atrás dela)
  // ponto do chão mais perto da câmera que ainda está à frente dela
  const pr = (cam.pitch * Math.PI) / 180;
  const z0 = cam.z + Math.max(-40, cam.h * Math.tan(pr) - 80 / Math.cos(pr));
  const phase = (p: number) => `${(((z0 % p) + p) % p).toFixed(1)}px`;
  // ordena de longe para perto (o mais perto da câmera desenha por cima)
  const cars = [...s.cars].sort((a, b) => a.z - b.z);
  return (
    <AbsoluteFill style={{perspective: FOCAL, perspectiveOrigin: '50% 46%', opacity: s.opacity, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '46%',
          width: 0,
          height: 0,
          transformStyle: 'preserve-3d',
          transform: `scale(${cam.sx ?? 1}, ${cam.sy ?? 1}) translateZ(${FOCAL}px) rotateZ(${cam.roll ?? 0}deg) rotateX(${-cam.pitch}deg) translate3d(${-cam.x}px, ${cam.h}px, ${-cam.z}px)`,
        }}
      >
        {/* asfalto */}
        <Ground
          x={-half}
          z={z0}
          w={TRACK.w}
          len={TRACK.len}
          style={{
            background: `linear-gradient(90deg, rgba(237,237,242,.9) 0 12px, transparent 12px calc(100% - 12px), rgba(237,237,242,.9) calc(100% - 12px)),
              linear-gradient(90deg, #17161f, #201e2b 50%, #17161f)`,
          }}
        />
        {/* faixas brancas tracejadas entre as pistas */}
        {[-200, 200].map((x) => (
          <Ground
            key={x}
            x={x - 6}
            z={z0}
            w={12}
            len={TRACK.len}
            style={{
              backgroundImage: 'repeating-linear-gradient(180deg, rgba(237,237,242,.85) 0 150px, transparent 150px 360px)',
              backgroundPositionY: phase(360),
            }}
          />
        ))}
        {/* zebras nas bordas */}
        {[-half - 60, half].map((x) => (
          <Ground
            key={x}
            x={x}
            z={z0}
            w={60}
            len={TRACK.len}
            style={{
              backgroundImage: 'repeating-linear-gradient(180deg, rgba(237,237,242,.55) 0 90px, rgba(155,123,234,.35) 90px 180px)',
              backgroundPositionY: phase(180),
            }}
          />
        ))}
        {/* largada xadrez */}
        <Ground
          x={-half}
          z={TRACK.start}
          w={TRACK.w}
          len={110}
          style={{background: 'repeating-conic-gradient(#EDEDF2 0 25%, #0A0A10 0 50%) 0 0 / 110px 110px'}}
        />
        {cars.map((c) => (
          <Car key={c.id} c={c} camZ={cam.z} face={cam.pitch} />
        ))}
      </div>
      {/* névoa no horizonte */}
      {fog && <Fog cam={cam} />}
    </AbsoluteFill>
  );
};

/** Névoa na linha do horizonte (desenhada uma vez, fora do desfoque). */
export const Fog: React.FC<{cam: Cam}> = ({cam}) => {
  const hz = project(0, 0, cam.z - 30000, cam).y;
  return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, transparent ${hz - 260}px, ${C.bg} ${hz - 10}px, rgba(10,10,16,0) ${hz + 160}px)`,
          pointerEvents: 'none',
        }}
      />
  );
};
