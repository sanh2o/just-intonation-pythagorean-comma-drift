export function ratioToCents(r) {
  return 1200 * Math.log2(r);
}
export function commaCents(nFifths = 12) {
  const pure = Math.pow(1.5, nFifths) * 1;
  const octaves = Math.round(nFifths * Math.log2(1.5));
  return ratioToCents(pure / Math.pow(2, octaves));
}
export function tetDriftCents(nFifths = 12) {
  return nFifths * (700 - ratioToCents(1.5));
}
