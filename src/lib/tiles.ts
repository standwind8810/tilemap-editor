export const TILE_COLORS = [
  "#ffffff",
  "#6ab04c",
  "#4a90d9",
  "#8a8a8a",
  "#e1b12c",
  "#c23616",
  "#8c7ae6",
  "#e67e22",
];
export const INITIAL_TILE_COUNT = 4;

export function addTileType(count: number): number {
  return Math.min(count + 1, TILE_COLORS.length);
}
