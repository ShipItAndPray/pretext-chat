import { describe, expect, it } from "vitest";

import { lowerBound } from "../utils/virtualizer";

describe("lowerBound", () => {
  it("returns the first matching index or insertion point", () => {
    expect(lowerBound([0, 10, 30], 0)).toBe(0);
    expect(lowerBound([0, 10, 30], 9)).toBe(1);
    expect(lowerBound([0, 10, 30], 25)).toBe(2);
    expect(lowerBound([0, 10, 30], 31)).toBe(3);
  });
});
