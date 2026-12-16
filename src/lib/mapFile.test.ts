import { describe, test, expect } from "vitest";
import { isTileMap, parseMap } from "./mapFile";
import { createMap } from "./tilemap";

describe("isTileMap", () => {
  test("createMap で作ったマップなら true", () => {
    expect(isTileMap(createMap(3, 2))).toBe(true);
  });

  test("null なら false", () => {
    expect(isTileMap(null)).toBe(false);
  });

  test("文字列なら false", () => {
    expect(isTileMap("abc")).toBe(false);
  });

  test("tiles がなければ false", () => {
    expect(isTileMap({ width: 2, height: 1 })).toBe(false);
  });

  test("tiles の行の数が height と違えば false", () => {
    expect(
      isTileMap({
        width: 3,
        height: 2,
        tiles: [
          [0, 0, 0],
          [0, 0, 0],
          [0, 0, 0],
        ],
      }),
    ).toBe(false);
  });

  test("行の長さが width と違えば false", () => {
    expect(
      isTileMap({
        width: 3,
        height: 2,
        tiles: [
          [0, 0, 0],
          [0, 0],
        ],
      }),
    ).toBe(false);
  });

  test("マスの値が文字列なら false", () => {
    expect(
      isTileMap({
        width: 3,
        height: 2,
        tiles: [
          ["1", 0, 0],
          [0, 0, 0],
        ],
      }),
    ).toBe(false);
  });

  test("マスの値が負の数なら false", () => {
    expect(
      isTileMap({
        width: 3,
        height: 2,
        tiles: [
          [-1, 0, 0],
          [0, 0, 0],
        ],
      }),
    ).toBe(false);
  });

  test("マスの値が整数でなければ false", () => {
    expect(
      isTileMap({
        width: 3,
        height: 2,
        tiles: [
          [1.5, 0, 0],
          [0, 0, 0],
        ],
      }),
    ).toBe(false);
  });

  test("width が 0 なら false", () => {
    expect(isTileMap({ width: 0, height: 2, tiles: [[], []] })).toBe(false);
  });

  test("height が 0 なら false", () => {
    expect(isTileMap({ width: 3, height: 0, tiles: [] })).toBe(false);
  });

  test("マスの値が 7（色の数 - 1）なら true", () => {
    expect(isTileMap({ width: 2, height: 1, tiles: [[0, 7]] })).toBe(true);
  });

  test("マスの値が 8（色の数）なら false", () => {
    expect(isTileMap({ width: 2, height: 1, tiles: [[0, 8]] })).toBe(false);
  });
});

describe("parseMap", () => {
  test("保存した文字列を読み込むと、元のマップと同じ中身になる", () => {
    expect(parseMap(JSON.stringify(createMap(3, 2)))).toEqual(createMap(3, 2));
  });

  test("壊れた JSON なら null", () => {
    expect(parseMap("{")).toBe(null);
  });

  test("マップの形でない JSON なら null", () => {
    expect(parseMap("[1, 2]")).toBe(null);
  });

  test("JSON の null なら null", () => {
    expect(parseMap("null")).toBe(null);
  });
});
