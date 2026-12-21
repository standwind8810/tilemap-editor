import { describe, test, expect } from "vitest";
import { createMap, largestTile, setTile } from "./tilemap";

describe("createMap", () => {
  test("2行3列の配列", () => {
    expect(createMap(3, 2)).toEqual({
      width: 3,
      height: 2,
      tiles: [
        [0, 0, 0],
        [0, 0, 0],
      ],
    });
  });
  test("0行0列の配列", () => {
    expect(createMap(0, 0)).toEqual({ width: 0, height: 0, tiles: [] });
  });
});

describe("setTile", () => {
  test("(1, 0) に 5 を置くと、そのマスだけ変わり、元のマップは変わらない", () => {
    const map = createMap(3, 2);
    const result = setTile(map, 1, 0, 5);
    expect(result.tiles).toEqual([
      [0, 5, 0],
      [0, 0, 0],
    ]);
    expect(map.tiles).toEqual([
      [0, 0, 0],
      [0, 0, 0],
    ]);
  });
  test("右下の端 (2, 1) に置ける", () => {
    const map = createMap(3, 2);
    expect(setTile(map, 2, 1, 5).tiles).toEqual([
      [0, 0, 0],
      [0, 0, 5],
    ]);
  });
  test("範囲外のとき、元のマップと同じ", () => {
    const map = createMap(3, 2);
    expect(setTile(map, 3, 0, 5)).toBe(map);
    expect(setTile(map, -1, 0, 5)).toBe(map);
    expect(setTile(map, 0, 2, 5)).toBe(map);
  });
});

describe("largestTile", () => {
  test("全部 0 のマップなら 0", () => {
    expect(largestTile({ width: 2, height: 1, tiles: [[0, 0]] })).toBe(0);
  });

  test("一番大きい値が最初の行になくても見つける", () => {
    expect(
      largestTile({
        width: 2,
        height: 2,
        tiles: [
          [0, 2],
          [6, 1],
        ],
      }),
    ).toBe(6);
  });
});
