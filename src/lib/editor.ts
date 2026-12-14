import { type TileMap, type TileId, createMap } from "./tilemap";

export interface EditorState {
  map: TileMap;
  selectedTile: TileId;
}

export type EditorAction =
  { type: "paint"; x: number; y: number } | { type: "select"; tile: TileId };

export function createInitialState(): EditorState {
  return {
    map: createMap(10, 8),
    selectedTile: 1,
  };
}
