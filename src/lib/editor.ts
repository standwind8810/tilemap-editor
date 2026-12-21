import {
  type TileMap,
  type TileId,
  createMap,
  setTile,
  largestTile,
} from "./tilemap";
import { addTileType, INITIAL_TILE_COUNT } from "./tiles";

export interface EditorState {
  map: TileMap;
  selectedTile: TileId;
  past: TileMap[];
  future: TileMap[];
  tileCount: number;
}

export type EditorAction =
  | { type: "startStroke" }
  | { type: "paint"; x: number; y: number }
  | { type: "select"; tile: TileId }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "load"; map: TileMap }
  | { type: "addTileType" };

export function createInitialState(): EditorState {
  return {
    map: createMap(10, 8),
    selectedTile: 1,
    past: [],
    future: [],
    tileCount: INITIAL_TILE_COUNT,
  };
}

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  if (action.type === "startStroke") {
    return {
      map: state.map,
      selectedTile: state.selectedTile,
      past: [...state.past, state.map],
      future: [],
      tileCount: state.tileCount,
    };
  }
  if (action.type === "paint") {
    return {
      map: setTile(state.map, action.x, action.y, state.selectedTile),
      selectedTile: state.selectedTile,
      past: state.past,
      future: state.future,
      tileCount: state.tileCount,
    };
  }

  if (action.type === "undo") {
    const previous = state.past.at(-1);
    if (previous === undefined) {
      return state;
    }
    return {
      map: previous,
      selectedTile: state.selectedTile,
      past: state.past.slice(0, -1),
      future: [...state.future, state.map],
      tileCount: state.tileCount,
    };
  }

  if (action.type === "redo") {
    const next = state.future.at(-1);
    if (next === undefined) {
      return state;
    }
    return {
      map: next,
      selectedTile: state.selectedTile,
      past: [...state.past, state.map],
      future: state.future.slice(0, -1),
      tileCount: state.tileCount,
    };
  }

  if (action.type === "load") {
    return {
      map: action.map,
      selectedTile: state.selectedTile,
      past: [...state.past, state.map],
      future: [],
      tileCount: Math.max(state.tileCount, largestTile(action.map) + 1),
    };
  }

  if (action.type === "addTileType") {
    return {
      map: state.map,
      selectedTile: state.selectedTile,
      past: state.past,
      future: state.future,
      tileCount: addTileType(state.tileCount),
    };
  }

  return {
    map: state.map,
    selectedTile: action.tile,
    past: state.past,
    future: state.future,
    tileCount: state.tileCount,
  };
}
