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

export function setTile(
  map: TileMap,
  x: number,
  y: number,
  tile: TileId,
): TileMap {
  return {
    width: map.width,
    height: map.height,
    tiles: map.tiles.map((row, j) =>
      j === y ? row.map((v, i) => (i === x ? tile : v)) : row,
    ),
  };
}
