import type { TileMap } from "./tilemap";
import { TILE_COLORS } from "./tiles";

export function isTileMap(value: unknown): value is TileMap {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (!("width" in value)) {
    return false;
  }
  if (typeof value.width !== "number") {
    return false;
  }
  if (!Number.isInteger(value.width) || value.width < 1) {
    return false;
  }

  if (!("height" in value)) {
    return false;
  }
  if (typeof value.height !== "number") {
    return false;
  }
  if (!Number.isInteger(value.height) || value.height < 1) {
    return false;
  }

  if (!("tiles" in value)) {
    return false;
  }
  if (!Array.isArray(value.tiles)) {
    return false;
  }
  if (value.tiles.length !== value.height) {
    return false;
  }
  const tiles: unknown[] = value.tiles;
  for (const row of tiles) {
    if (!Array.isArray(row)) {
      return false;
    }
    if (row.length !== value.width) {
      return false;
    }
    const cells: unknown[] = row;
    for (const tile of cells) {
      if (typeof tile !== "number") {
        return false;
      }
      if (!Number.isInteger(tile) || tile < 0) {
        return false;
      }
      if (tile >= TILE_COLORS.length) {
        return false;
      }
    }
  }
  return true;
}

export function parseMap(text: string): TileMap | null {
  try {
    const data: unknown = JSON.parse(text);
    if (isTileMap(data)) {
      return data;
    }
  } catch {
    return null;
  }
  return null;
}
