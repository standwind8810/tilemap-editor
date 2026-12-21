import { describe, test, expect } from "vitest";
import { addTileType } from "./tiles";

describe("addTileType", () => {
  test("1つ増やす", () => {
    expect(addTileType(4)).toBe(5);
  });
  test("境目：7 から 8 になる", () => {
    expect(addTileType(7)).toBe(8);
  });
  test("上限の 8 からは増えない", () => {
    expect(addTileType(8)).toBe(8);
  });
});
