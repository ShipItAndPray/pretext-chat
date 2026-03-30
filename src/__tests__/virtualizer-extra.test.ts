import { describe, expect, it } from "vitest";

import { lowerBound } from "../utils/virtualizer";

describe("lowerBound edge cases", () => {
  it("handles empty and duplicate arrays", () => {
    expect(lowerBound([], 5)).toBe(0);
    expect(lowerBound([0, 10, 10, 20], 10)).toBe(1);
    expect(lowerBound([0, 10, 10, 20], 11)).toBe(3);
  });
});
