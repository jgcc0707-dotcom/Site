import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../theme';

/**
 * Mundo 3D em CSS: pista em perspectiva, carros de luz, obstáculos e padaria.
 * Coordenadas em px: x para a direita, y para baixo (chão em y = 0),
 * z para perto da câmera (a pista avança para z negativo).
 */
export type Cam = {x: number; h: number; z: number; pitch: number; roll?: number};
export type Badge = {text: string; color: string; k: number; spinner?: number; mono?: boolean};
export type CarState = {
  id: 'haiku' | 'sonnet' | 'opus';
  name: string;
  color: string;
  x: number;
  z: number;
  drop: number;
  opacity: number;
  glow: number;
  trail: number;
  flash: number;
  dim?: number;
  spin?: number;
  badge?: Badge;
};
export type BoxState = {label: string[]; x: number; z: number; lift: number; opacity: number; hit: number};
export type WorldState = {
  cam: Cam;
  cars: CarState[];
  opacity: number;
  lines: number[];
  gantries: number[];
  boxes: BoxState[];
  bakery?: {x: number; z: number; k: number};
};

export const TRACK = {w: 1300, len: 26000};
export const LANES = [-400, 0, 400];
export const FOCAL = 1100;
export const ORIGIN = {x: 540, y: 1920 * 0.46};
export const LABEL = {lift: 190, h: 86};
export const BOX = {w: 330, h: 230, d: 300};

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

/** Ponto do chão mais perto da câmera que ainda está à frente dela. */
export const nearZ = (cam: Cam) => {
  const pr = (cam.pitch * Math.PI) / 180;
  return cam.z + Math.max(-40, cam.h * Math.tan(pr) - 80 / Math.cos(pr));
};

const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

const Ground: React.FC<{x: number; z: number; w: number; len: number; y?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  x,
  z,
  w,
  len,
  y = 0,
  style,
  children,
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
  >
    {children}
  </div>
);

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

const Pill: React.FC<{b: Badge}> = ({b}) => {
  const col = rgb(b.color);
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        height: 70,
        padding: '0 26px',
        borderRadius: 35,
        background: `rgba(${col}, .18)`,
        border: `3px solid ${b.color}`,
        boxShadow: `0 0 34px rgba(${col}, .55)`,
        fontFamily: b.mono ? FONT.mono : FONT.title,
        fontWeight: b.mono ? 700 : 800,
        fontSize: b.mono ? 34 : 36,
        letterSpacing: b.mono ? '0.02em' : '0.04em',
        color: b.color,
        whiteSpace: 'nowrap',
        transform: `scale(${b.k})`,
        transformOrigin: '50% 100%',
      }}
    >
      {b.spinner !== undefined && (
        <svg width="34" height="34" viewBox="0 0 24 24" style={{transform: `rotate(${b.spinner}deg)`}}>
          <circle cx="12" cy="12" r="9" fill="none" stroke={`rgba(${col}, .25)`} strokeWidth="3" />
          <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke={b.color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {b.text}
    </div>
  );
};

const Car: React.FC<{c: CarState; near: number; face: number}> = ({c, near, face}) => {
  const col = rgb(c.color);
  const dim = c.dim ?? 0;
  const g = c.glow * (1 - dim * 0.85);
  const op = c.opacity;
  const trail = Math.min(c.trail, near - 20 - (c.z + 40));
  const spin = c.spin ?? 0;
  return (
    <>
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
      {trail > 4 && (
        <Ground
          x={c.x - 70}
          z={c.z + 40 + trail}
          w={140}
          len={trail}
          style={{
            opacity: op * Math.min(1, g * 1.2),
            background: `linear-gradient(0deg, rgba(${col}, .95), rgba(${col}, .3) 40%, transparent)`,
            filter: 'blur(5px)',
            borderRadius: 70,
          }}
        />
      )}
      {c.z + 200 < near && (
        <Ground
          x={c.x - 230}
          z={c.z + 200}
          w={460}
          len={420}
          style={{
            opacity: op * (0.3 + 0.7 * g),
            background: `radial-gradient(closest-side, rgba(${col}, ${0.5 + 0.45 * c.flash}), transparent)`,
          }}
        />
      )}
      <Stand x={c.x} z={c.z} w={300} h={150} lift={c.drop} face={face} style={{opacity: op}}>
        <svg
          width="300"
          height="150"
          viewBox="0 0 300 150"
          style={{overflow: 'visible', transform: `rotate(${spin}deg)`, filter: `drop-shadow(0 0 ${8 + 26 * g}px rgba(${col}, ${0.3 + 0.55 * g}))`}}
        >
          <rect x="14" y="84" width="46" height="62" rx="12" fill="#06060A" stroke={`rgba(${col}, ${0.3 + 0.45 * g})`} strokeWidth="3" />
          <rect x="240" y="84" width="46" height="62" rx="12" fill="#06060A" stroke={`rgba(${col}, ${0.3 + 0.45 * g})`} strokeWidth="3" />
          <path
            d="M48 128 L62 84 Q70 62 98 56 L202 56 Q230 62 238 84 L252 128 Z"
            fill={`rgba(${col}, ${0.06 + 0.14 * g})`}
            stroke={c.color}
            strokeOpacity={0.35 + 0.65 * g}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M112 56 Q118 32 150 30 Q182 32 188 56" fill="none" stroke={c.color} strokeOpacity={0.3 + 0.6 * g} strokeWidth="4" />
          <rect x="26" y="20" width="248" height="14" rx="7" fill={`rgba(${col}, ${0.15 + 0.55 * g})`} stroke={c.color} strokeOpacity={0.45 + 0.55 * g} strokeWidth="3" />
          <line x1="96" y1="34" x2="104" y2="58" stroke={c.color} strokeOpacity={0.4 + 0.6 * g} strokeWidth="4" />
          <line x1="204" y1="34" x2="196" y2="58" stroke={c.color} strokeOpacity={0.4 + 0.6 * g} strokeWidth="4" />
          <rect x="80" y="96" width="44" height="12" rx="6" fill="#fff" opacity={0.15 + 0.85 * g} />
          <rect x="176" y="96" width="44" height="12" rx="6" fill="#fff" opacity={0.15 + 0.85 * g} />
          <rect x="74" y="92" width="56" height="20" rx="10" fill={c.color} opacity={0.35 * g} />
          <rect x="170" y="92" width="56" height="20" rx="10" fill={c.color} opacity={0.35 * g} />
        </svg>
      </Stand>
      {c.flash > 0.01 && (
        <Stand x={c.x} z={c.z + 2} w={520} h={260} lift={-60} face={face} style={{opacity: c.flash}}>
          <div style={{width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,255,255,.9), rgba(${col}, .55) 40%, transparent)`}} />
        </Stand>
      )}
      <Stand x={c.x} z={c.z} w={340} h={LABEL.h} lift={c.drop + LABEL.lift} face={face} style={{opacity: op * (1 - dim * 0.55), display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            height: 74,
            padding: '0 28px',
            borderRadius: 37,
            background: 'rgba(10,10,16,.82)',
            border: `3px solid rgba(${col}, ${0.35 + 0.65 * g})`,
            boxShadow: `0 0 ${30 * g}px rgba(${col}, .45)`,
            fontFamily: FONT.title,
            fontWeight: 700,
            fontSize: 38,
            color: c.color,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{width: 18, height: 18, borderRadius: 9, background: c.color, boxShadow: `0 0 16px 3px rgba(${col}, ${0.2 + 0.6 * g})`}} />
          {c.name}
        </div>
      </Stand>
      {c.badge && c.badge.k > 0.01 && (
        <Stand x={c.x} z={c.z} w={900} h={80} lift={c.drop + LABEL.lift + LABEL.h + 14} face={face} style={{opacity: op * Math.min(1, c.badge.k * 1.5), display: 'flex', justifyContent: 'center'}}>
          <Pill b={c.badge} />
        </Stand>
      )}
    </>
  );
};

const Box: React.FC<{b: BoxState}> = ({b}) => {
  const {w, h, d} = BOX;
  const y = -h - b.lift;
  const edge = b.hit > 0 ? `rgba(229,72,77,${0.5 + 0.5 * b.hit})` : 'rgba(237,237,242,.75)';
  const glow = b.hit > 0 ? `0 0 ${50 * b.hit}px rgba(229,72,77,.7)` : '0 0 26px rgba(155,123,234,.35)';
  const face: React.CSSProperties = {position: 'absolute', left: 0, top: 0, border: `3px solid ${edge}`, opacity: b.opacity};
  return (
    <>
      <Ground
        x={b.x - w / 2 - 40}
        z={b.z + d / 2 + 40}
        w={w + 80}
        len={d + 80}
        style={{opacity: b.opacity * 0.6 * Math.max(0, 1 - b.lift / 900), background: 'radial-gradient(closest-side, rgba(0,0,0,.8), transparent)'}}
      />
      {[b.x - w / 2, b.x + w / 2].map((sx) => (
        <div
          key={sx}
          style={{
            ...face,
            width: d,
            height: h,
            transformOrigin: '0 0',
            transform: `translate3d(${sx}px, ${y}px, ${b.z + d / 2}px) rotateY(90deg)`,
            background: 'rgba(22,20,32,.97)',
          }}
        />
      ))}
      <div
        style={{
          ...face,
          width: w,
          height: d,
          transformOrigin: '0 0',
          transform: `translate3d(${b.x - w / 2}px, ${y}px, ${b.z + d / 2}px) rotateX(-90deg)`,
          background: 'rgba(60,56,84,.96)',
        }}
      />
      <div
        style={{
          ...face,
          width: w,
          height: h,
          transform: `translate3d(${b.x - w / 2}px, ${y}px, ${b.z + d / 2}px)`,
          background: 'linear-gradient(180deg, rgba(30,28,44,.97), rgba(16,16,26,.97))',
          boxShadow: `${glow}, inset 0 0 40px rgba(155,123,234,.12)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 36,
          letterSpacing: '0.04em',
          color: b.hit > 0 ? C.red : C.ink,
          textAlign: 'center',
          lineHeight: 1.05,
        }}
      >
        {b.label.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </>
  );
};

const Bakery: React.FC<{x: number; z: number; k: number; face: number}> = ({x, z, k, face}) => (
  <Stand x={x} z={z} w={1000} h={820} face={face}>
    <div style={{width: '100%', height: '100%', transform: `scaleY(${k})`, transformOrigin: '50% 100%', opacity: Math.min(1, k * 2)}}>
      <svg width="1000" height="820" viewBox="0 0 1000 820" style={{overflow: 'visible'}}>
        <defs>
          <pattern id="toldo" width="100" height="10" patternUnits="userSpaceOnUse">
            <rect width="50" height="10" fill="#9B7BEA" />
            <rect x="50" width="50" height="10" fill="#EDEDF2" />
          </pattern>
          <filter id="neon" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="40" y="150" width="920" height="670" rx="16" fill="#15131F" stroke="rgba(237,237,242,.18)" strokeWidth="4" />
        <rect x="200" y="40" width="600" height="150" rx="26" fill="#0A0A10" stroke="rgba(237,237,242,.2)" strokeWidth="4" />
        <text x="500" y="146" textAnchor="middle" fontFamily="Unbounded" fontWeight="800" fontSize="86" letterSpacing="8" fill="none" stroke="#EDEDF2" strokeWidth="5" filter="url(#neon)">
          PADARIA
        </text>
        <path d="M60 300 L940 300 L990 420 L10 420 Z" fill="url(#toldo)" />
        <path
          d="M10 420 Q60 460 110 420 Q160 460 210 420 Q260 460 310 420 Q360 460 410 420 Q460 460 510 420 Q560 460 610 420 Q660 460 710 420 Q760 460 810 420 Q860 460 910 420 Q950 450 990 420"
          fill="#9B7BEA"
        />
        <rect x="90" y="490" width="300" height="230" rx="14" fill="rgba(155,123,234,.28)" stroke="rgba(237,237,242,.35)" strokeWidth="4" />
        <rect x="610" y="490" width="300" height="230" rx="14" fill="rgba(155,123,234,.28)" stroke="rgba(237,237,242,.35)" strokeWidth="4" />
        {[150, 230, 310, 670, 750, 830].map((px) => (
          <ellipse key={px} cx={px} cy={680} rx={34} ry={20} fill="rgba(237,237,242,.55)" />
        ))}
        <rect x="430" y="470" width="140" height="350" rx="12" fill="#0A0A10" stroke="#EDEDF2" strokeOpacity=".6" strokeWidth="5" />
        <circle cx="548" cy="650" r="8" fill="#EDEDF2" />
      </svg>
    </div>
  </Stand>
);

const Gantry: React.FC<{z: number; face: number}> = ({z, face}) => (
  <Stand x={0} z={z} w={1560} h={760} face={face}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 30, height: 760, background: 'linear-gradient(90deg, #2a2838, #EDEDF2 50%, #2a2838)', boxShadow: '0 0 30px rgba(155,123,234,.5)'}} />
    <div style={{position: 'absolute', right: 0, top: 0, width: 30, height: 760, background: 'linear-gradient(90deg, #2a2838, #EDEDF2 50%, #2a2838)', boxShadow: '0 0 30px rgba(155,123,234,.5)'}} />
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: 90,
        background: 'repeating-conic-gradient(#EDEDF2 0 25%, #0A0A10 0 50%) 0 0 / 90px 90px',
        border: '4px solid #EDEDF2',
        boxShadow: '0 0 50px rgba(155,123,234,.55)',
      }}
    />
  </Stand>
);

export const World: React.FC<{s: WorldState; fog?: boolean}> = ({s, fog = true}) => {
  const {cam} = s;
  const half = TRACK.w / 2;
  const z0 = nearZ(cam);
  const phase = (p: number) => `${(((z0 % p) + p) % p).toFixed(1)}px`;
  const face = cam.pitch;
  const ahead = (z: number, m = 0) => z + m < z0;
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
          transform: `translateZ(${FOCAL}px) rotateZ(${cam.roll ?? 0}deg) rotateX(${-cam.pitch}deg) translate3d(${-cam.x}px, ${cam.h}px, ${-cam.z}px)`,
        }}
      >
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
        {[-200, 200].map((x) => (
          <Ground
            key={x}
            x={x - 6}
            z={z0}
            w={12}
            len={TRACK.len}
            style={{backgroundImage: 'repeating-linear-gradient(180deg, rgba(237,237,242,.85) 0 150px, transparent 150px 360px)', backgroundPositionY: phase(360)}}
          />
        ))}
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
        {s.lines
          .filter((z) => ahead(z))
          .map((z) => (
            <Ground key={z} x={-half} z={z} w={TRACK.w} len={110} style={{background: 'repeating-conic-gradient(#EDEDF2 0 25%, #0A0A10 0 50%) 0 0 / 110px 110px'}} />
          ))}
        {s.gantries
          .filter((z) => ahead(z, 900))
          .map((z) => (
            <Gantry key={`g${z}`} z={z} face={face} />
          ))}
        {s.bakery && ahead(s.bakery.z, 60) && <Bakery x={s.bakery.x} z={s.bakery.z} k={s.bakery.k} face={face} />}
        {s.boxes
          .filter((b) => b.opacity > 0 && ahead(b.z + BOX.d / 2 + 120))
          .map((b) => (
            <Box key={b.label.join()} b={b} />
          ))}
        {s.cars
          .filter((c) => c.opacity > 0 && ahead(c.z, 60))
          .map((c) => (
            <Car key={c.id} c={c} near={z0} face={face} />
          ))}
      </div>
      {fog && <Fog cam={cam} />}
    </AbsoluteFill>
  );
};

export const Fog: React.FC<{cam: Cam}> = ({cam}) => {
  const hz = project(0, 0, cam.z - 30000, cam).y;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, transparent ${hz - 70}px, ${C.bg} ${hz}px, rgba(10,10,16,0) ${hz + 160}px)`,
        pointerEvents: 'none',
      }}
    />
  );
};
