import { describe, test, expect } from "vitest";
import { squared } from "./squared";

describe("squared", () => {
  test("3の二乗は9", () => {
    expect(squared(3)).toBe(9);
  });
  test("1の二乗は1", () => {
    expect(squared(1)).toBe(1);
  });
  test("0の二乗は0", () => {
    expect(squared(0)).toBe(0);
  });
  test("-3の二乗は9", () => {
    expect(squared(-3)).toBe(9);
  });
});
