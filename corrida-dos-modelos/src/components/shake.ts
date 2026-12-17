/** Tremida que decai a partir de um frame. */
export const shake = (frame: number, at: number, power = 18, len = 12) => {
  const t = frame - at;
  if (t < 0 || t > len) return {x: 0, y: 0, r: 0};
  const k = power * (1 - t / len) ** 2;
  return {x: Math.sin(t * 2.9) * k, y: Math.cos(t * 3.7) * k * 0.8, r: Math.sin(t * 2.3) * k * 0.05};
};
