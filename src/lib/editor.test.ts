import { describe, test, expect } from "vitest";
import { editorReducer, type EditorState } from "./editor";
import { createMap } from "./tilemap";

describe("editorReducer", () => {
  test("描き始めると、今のマップが past に積まれて future は空になり、map は変わらない", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [createMap(3, 2)],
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
});
