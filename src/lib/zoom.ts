export const DEFAULT_CELL_SIZE = 32;
export const MIN_CELL_SIZE = 16;
export const MAX_CELL_SIZE = 64;
export const CELL_SIZE_STEP = 8;
export const WHEEL_THRESHOLD = 100;

export function zoomIn(size: number): number {
  return Math.min(size + CELL_SIZE_STEP, MAX_CELL_SIZE);
}

export function zoomOut(size: number): number {
  return Math.max(size - CELL_SIZE_STEP, MIN_CELL_SIZE);
}
