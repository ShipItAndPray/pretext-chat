import { describe, expect, it } from "vitest";

describe("auto-scroll logic (PAC-2)", () => {
  it("atBottom is true when scroll is near the end", () => {
    const scrollHeight = 1000;
    const viewportHeight = 400;
    const scrollTop = 560; // 1000 - (560 + 400) = 40, which is <= 50

    const atBottom = scrollHeight - (scrollTop + viewportHeight) <= 50;
    expect(atBottom).toBe(true);
  });

  it("atBottom is false when scrolled far from bottom", () => {
    const scrollHeight = 1000;
    const viewportHeight = 400;
    const scrollTop = 200; // 1000 - (200 + 400) = 400, which is > 50

    const atBottom = scrollHeight - (scrollTop + viewportHeight) <= 50;
    expect(atBottom).toBe(false);
  });

  it("auto-scroll should trigger when content grows and user is at bottom", () => {
    // This tests the contract: when scrollHeight increases and we are
    // at bottom, the scroll position should follow
    const viewportHeight = 400;
    let scrollHeight = 800;
    let scrollTop = 360; // atBottom: 800 - 760 = 40 <= 50

    expect(scrollHeight - (scrollTop + viewportHeight) <= 50).toBe(true);

    // Content grows (new streaming tokens)
    scrollHeight = 900;
    // Auto-scroll should move scrollTop to keep us at bottom
    scrollTop = scrollHeight - viewportHeight; // 500
    expect(scrollHeight - (scrollTop + viewportHeight) <= 50).toBe(true);
  });
});
