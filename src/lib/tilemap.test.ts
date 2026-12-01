import { describe, test, expect } from "vitest";
import { createMap } from "./tilemap";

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
