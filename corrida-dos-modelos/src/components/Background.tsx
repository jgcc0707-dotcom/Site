import {AbsoluteFill} from 'remotion';
import {C} from '../theme';

/** Noite quase preta com brilho violeta no alto. */
export const Background: React.FC<{glow?: number}> = ({glow = 1}) => (
  <AbsoluteFill style={{background: C.bg}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(70% 38% at 50% -6%, rgba(155,123,234,${0.42 * glow}) 0%, rgba(155,123,234,${0.12 * glow}) 45%, transparent 75%)`,
      }}
    />
    <AbsoluteFill
      style={{background: 'radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)'}}
    />
  </AbsoluteFill>
);
