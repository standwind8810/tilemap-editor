import { type TileMap, type TileId, createMap, setTile } from "./tilemap";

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

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  if (action.type === "paint") {
    return {
      map: setTile(state.map, action.x, action.y, state.selectedTile),
      selectedTile: state.selectedTile,
    };
  }
  return {
    map: state.map,
    selectedTile: action.tile,
  };
}
