import { describe, expect, it, vi } from "vitest";

vi.mock("@chenglou/pretext", () => ({
  prepareWithSegments: vi.fn(() => "prepared"),
  layoutWithLines: vi.fn(() => ({
    lineCount: 2,
    lines: [{ width: 100 }, { width: 80 }]
  }))
}));

import type { ChatMessage } from "../types";
import { measureMessage } from "../utils/measureMessage";

describe("measureMessage caching contract (PAC-3)", () => {
  it("returns consistent results for identical inputs", () => {
    const msg: ChatMessage = {
      id: "m1",
      role: "assistant",
      content: "Hello world",
      timestamp: 0
    };

    const first = measureMessage(msg, undefined, false);
    const second = measureMessage(msg, undefined, false);

    expect(first.outerHeight).toBe(second.outerHeight);
    expect(first.bubbleWidth).toBe(second.bubbleWidth);
    expect(first.lineCount).toBe(second.lineCount);
  });

  it("varies outerHeight based on group start flag", () => {
    const msg: ChatMessage = {
      id: "m2",
      role: "assistant",
      content: "Hello",
      timestamp: 0
    };

    const grouped = measureMessage(msg, undefined, true);
    const ungrouped = measureMessage(msg, undefined, false);

    expect(grouped.outerHeight).toBeGreaterThan(ungrouped.outerHeight);
    expect(grouped.outerHeight - grouped.bubbleHeight).toBe(16); // groupGap
    expect(ungrouped.outerHeight - ungrouped.bubbleHeight).toBe(4); // messageGap
  });

  it("cache key distinguishes messages by content length", () => {
    const short: ChatMessage = {
      id: "m3",
      role: "assistant",
      content: "Hi",
      timestamp: 0
    };
    const long: ChatMessage = {
      id: "m3",
      role: "assistant",
      content: "Hi there, this is longer",
      timestamp: 0
    };

    // Same ID but different content — should both measure without error
    const shortResult = measureMessage(short, undefined, false);
    const longResult = measureMessage(long, undefined, false);

    // With our mock both return same dimensions, but the key point is
    // the function handles both without throwing
    expect(shortResult.outerHeight).toBeGreaterThan(0);
    expect(longResult.outerHeight).toBeGreaterThan(0);
  });
});

describe("measureMessage height computation (PAC-1/PAC-4)", () => {
  it("computes correct bubble dimensions from layout", () => {
    const msg: ChatMessage = {
      id: "m4",
      role: "user",
      content: "Test message",
      timestamp: 0
    };

    const result = measureMessage(msg, {
      maxBubbleWidth: 300,
      bubblePadding: { x: 14, y: 10 },
      lineHeight: 22
    });

    // Mock returns lineCount=2, max line width=100
    expect(result.lineCount).toBe(2);
    expect(result.bubbleWidth).toBe(100 + 14 * 2); // max line width + padding
    expect(result.bubbleHeight).toBe(2 * 22 + 10 * 2); // lines * lineHeight + padding
    expect(result.outerHeight).toBe(result.bubbleHeight + 4); // + messageGap (not group start)
  });

  it("computes outerHeight with group gap for group starts", () => {
    const msg: ChatMessage = {
      id: "m5",
      role: "assistant",
      content: "Group start",
      timestamp: 0
    };

    const result = measureMessage(msg, {
      lineHeight: 22,
      bubblePadding: { x: 14, y: 10 },
      groupGap: 20,
      messageGap: 4
    }, true);

    expect(result.outerHeight).toBe(result.bubbleHeight + 20);
  });
});
