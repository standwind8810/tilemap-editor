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
  if (x < 0 || x >= map.width || y < 0 || y >= map.height) {
    return map;
  }
  return {
    width: map.width,
    height: map.height,
    tiles: map.tiles.map((row, j) =>
      j === y ? row.map((v, i) => (i === x ? tile : v)) : row,
    ),
  };
}

export function largestTile(map: TileMap): TileId {
  let largest = 0;
  for (const row of map.tiles) {
    for (const tile of row) {
      if (tile > largest) {
        largest = tile;
      }
    }
  }
  return largest;
}
