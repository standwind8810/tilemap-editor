export type TileId = number;

export interface TileMap {
  width: number;
  height: number;
  tiles: TileId[][];
}

export function createMap(width: number, height: number): TileMap {
  return {
    width: width,
    height: height,
    tiles: Array.from({ length: height }, () =>
      Array.from({ length: width }, () => 0),
    ),
  };
}
