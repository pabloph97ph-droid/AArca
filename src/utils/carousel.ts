export interface PortalTransform {
  offset: number;
  translateXPercent: number;
  translateZPx: number;
  rotateYDeg: number;
  scale: number;
  opacity: number;
  zIndex: number;
  isCenter: boolean;
}

export function wrapIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

/**
 * Calcula o menor deslocamento circular entre um item e o item ativo no Salão dos Vitrais.
 * Para 6 vitrais, retorna valores no intervalo [-2, 3] onde 0 é o vitral central em destaque.
 */
export function getSignedCircularOffset(
  itemIndex: number,
  activeIndex: number,
  total: number
): number {
  if (total <= 0) return 0;
  let diff = wrapIndex(itemIndex, total) - wrapIndex(activeIndex, total);
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff <= -half) diff += total;
  return diff;
}

export function getPortalTransform(
  itemIndex: number,
  activeIndex: number,
  total: number
): PortalTransform {
  const offset = getSignedCircularOffset(itemIndex, activeIndex, total);
  const absOffset = Math.abs(offset);
  const isCenter = offset === 0;

  if (isCenter) {
    return {
      offset,
      translateXPercent: 0,
      translateZPx: 80,
      rotateYDeg: 0,
      scale: 1,
      opacity: 1,
      zIndex: 30,
      isCenter: true,
    };
  }

  const direction = Math.sign(offset);
  const translateXPercent =
    absOffset === 1 ? direction * 86 : absOffset === 2 ? direction * 155 : direction * 205;
  const translateZPx = absOffset === 1 ? -110 : absOffset === 2 ? -240 : -340;
  const rotateYDeg = direction * (absOffset === 1 ? -20 : -34);
  const scale = absOffset === 1 ? 0.84 : absOffset === 2 ? 0.68 : 0.56;
  const opacity = absOffset === 1 ? 0.84 : absOffset === 2 ? 0.52 : 0.22;
  const zIndex = 30 - absOffset * 8;

  return {
    offset,
    translateXPercent,
    translateZPx,
    rotateYDeg,
    scale,
    opacity,
    zIndex,
    isCenter: false,
  };
}
