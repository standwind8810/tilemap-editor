import { type TileMap, type TileId, createMap } from "./tilemap";

export interface EditorState {
  map: TileMap;
  selectedTile: TileId;
}

export function createInitialState(): EditorState {
  const map = createMap(10, 8);
  return {
    map,
    selectedTile: 1,
  };
}
