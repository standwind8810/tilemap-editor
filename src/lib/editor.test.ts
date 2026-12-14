import { describe, test, expect } from "vitest";
import { editorReducer, type EditorState } from "./editor";
import { createMap } from "./tilemap";

describe("editorReducer", () => {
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

  test("(1, 0) を塗ると、塗る前のマップが past に積まれ、future は空になる", () => {
    const state: EditorState = {
      map: createMap(3, 2),
      selectedTile: 2,
      past: [],
      future: [createMap(3, 2)],
    };
    const result = editorReducer(state, { type: "paint", x: 1, y: 0 });
    expect(result.past.length).toBe(1);
    expect(result.past[0]).toBe(state.map);
    expect(result.future).toEqual([]);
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
});
