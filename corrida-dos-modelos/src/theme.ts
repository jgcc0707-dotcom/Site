// Paleta fechada do vídeo. Não use cores fora daqui.
export const C = {
  bg: '#0A0A10',
  violet: '#9B7BEA',
  haiku: '#C4E88A',
  sonnet: '#9B7BEA',
  opus: '#EDEDF2',
  red: '#E5484D',
  amber: '#F5A524',
  ink: '#EDEDF2',
  dim: 'rgba(237,237,242,.45)',
  line: 'rgba(237,237,242,.12)',
};

export const FONT = {
  title: '"Unbounded", sans-serif',
  mono: '"JetBrains Mono", monospace',
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;
/** Margem de segurança: nenhum texto encosta na borda. */
export const SAFE = 90;

export const sec = (s: number) => Math.round(s * FPS);
