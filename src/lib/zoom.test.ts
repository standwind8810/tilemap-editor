import { describe, test, expect } from "vitest";
import { zoomIn, zoomOut } from "./zoom";

describe("zoomIn", () => {
  test("1段階大きくなる", () => {
    expect(zoomIn(32)).toBe(40);
  });
  test("上限ではそのまま", () => {
    expect(zoomIn(64)).toBe(64);
  });
  test("上限の手前では上限で止まる", () => {
    expect(zoomIn(60)).toBe(64);
  });
});

describe("zoomOut", () => {
  test("1段階小さくなる", () => {
    expect(zoomOut(32)).toBe(24);
  });
  test("下限ではそのまま", () => {
    expect(zoomOut(16)).toBe(16);
  });
  test("下限の手前では下限で止まる", () => {
    expect(zoomOut(20)).toBe(16);
  });
});
