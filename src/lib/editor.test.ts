import { describe, test, expect } from "vitest";
import { createInitialState, editorReducer, type EditorState } from "./editor";
import { createMap } from "./tilemap";
import { INITIAL_TILE_COUNT } from "./tiles";

describe("editorReducer", () => {
  test("描き始めると、今のマップが past に積まれて future は空になり、map は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [createMap(3, 2)],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "startStroke" });
    expect(result.past).toEqual([state.map]);
    expect(result.future).toEqual([]);
    expect(result.map).toBe(state.map);
  });

  test("(1, 0) を塗ると、そのマスだけ選んでいる種類になり、selectedTile は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "paint", x: 1, y: 0 });
    expect(result.map.tiles).toEqual([
      [0, 2, 0],
      [0, 0, 0],
    ]);
    expect(result.selectedTile).toBe(2);
  });

  test("(1, 0) を塗っても、元の state.map は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    editorReducer(state, { type: "paint", x: 1, y: 0 });
    expect(state.map.tiles).toEqual([
      [0, 0, 0],
      [0, 0, 0],
    ]);
  });

  test("(1, 0) を塗っても、past と future は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "paint", x: 1, y: 0 });
    expect(result.past).toBe(state.past);
    expect(result.future).toBe(state.future);
  });

  test("3 を選ぶと、selectedTile が 3 になり、map は元と同じオブジェクトのまま", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "select", tile: 3 });
    expect(result.selectedTile).toBe(3);
    expect(result.map).toBe(state.map);
  });

  test("past が1つあるときに元に戻すと、そのマップに戻り、戻す前のマップが future に積まれる", () => {
    const pastMap = createMap(3, 2);
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [pastMap],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "undo" });
    expect(result.map).toBe(pastMap);
    expect(result.past).toEqual([]);
    expect(result.future).toEqual([state.map]);
  });

  test("past が空のときに元に戻すと、何も変えずに同じ state を返す", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "undo" });
    expect(result).toBe(state);
  });

  test("元に戻してからやり直すと、元に戻す前のマップに戻る", () => {
    const pastMap = createMap(3, 2);
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [pastMap],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const undone = editorReducer(state, { type: "undo" });
    const result = editorReducer(undone, { type: "redo" });
    expect(result.map).toBe(state.map);
  });

  test("future が空のときにやり直すと、何も変えずに同じ state を返す", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "redo" });
    expect(result).toBe(state);
  });

  test("読み込むと、map が読み込んだマップになり、前のマップが past に積まれて future は空になり、selectedTile は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [createMap(1, 1)],
      future: [createMap(4, 4)],
      tileCount: INITIAL_TILE_COUNT,
    };
    const mapData = { width: 2, height: 1, tiles: [[0, 1]] };
    const result = editorReducer(state, {
      type: "load",
      map: mapData,
    });

    expect(result.map).toBe(mapData);
    expect(result.past).toEqual([...state.past, state.map]);
    expect(result.future).toEqual([]);
    expect(result.selectedTile).toBe(state.selectedTile);
  });

  test("読み込んだマップの最大が 2 なら、tileCount は 4 のまま", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: 4,
    };
    const result = editorReducer(state, {
      type: "load",
      map: { width: 2, height: 1, tiles: [[2, 0]] },
    });

    expect(result.tileCount).toBe(4);
  });

  test("読み込んだマップの最大が 6 なら、tileCount は 7 になる", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: 4,
    };
    const result = editorReducer(state, {
      type: "load",
      map: { width: 2, height: 1, tiles: [[6, 0]] },
    });

    expect(result.tileCount).toBe(7);
  });

  test("読み込んだマップの最大が今の種類の数より小さくても、tileCount は減らない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: 6,
    };
    const result = editorReducer(state, {
      type: "load",
      map: { width: 2, height: 1, tiles: [[2, 0]] },
    });

    expect(result.tileCount).toBe(6);
  });

  test("はじめの種類の数は 4", () => {
    const state: EditorState = createInitialState();
    expect(state.tileCount).toBe(4);
  });

  test("種類を追加すると、tileCount が 4 から 5 になる", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: 4,
    };
    const result = editorReducer(state, { type: "addTileType" });
    expect(result.tileCount).toBe(5);
  });

  test("上限の 8 では、種類を追加しても tileCount は 8 のまま", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [],
      tileCount: 8,
    };
    const result = editorReducer(state, { type: "addTileType" });
    expect(result.tileCount).toBe(8);
  });

  test("種類を追加しても、past と future は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [createMap(1, 1)],
      future: [createMap(4, 4)],
      tileCount: INITIAL_TILE_COUNT,
    };
    const result = editorReducer(state, { type: "addTileType" });
    expect(result.past).toBe(state.past);
    expect(result.future).toBe(state.future);
  });
});
