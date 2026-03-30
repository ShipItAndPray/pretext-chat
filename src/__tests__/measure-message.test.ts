import { describe, expect, it, vi } from "vitest";

import type { ChatMessage } from "../types";
import { getChatDefaults, measureMessage } from "../utils/measureMessage";

vi.mock("@chenglou/pretext", () => ({
  prepareWithSegments: vi.fn(() => "prepared"),
  layoutWithLines: vi.fn(() => ({
    lineCount: 3,
    lines: [
      { width: 90 },
      { width: 120 },
      { width: 80 }
    ]
  }))
}));

const baseMessage: ChatMessage = {
  id: "1",
  role: "assistant",
  content: "This is a slightly longer assistant reply that should wrap when the bubble width is narrow enough.",
  timestamp: 0
};

describe("getChatDefaults", () => {
  it("fills in expected defaults", () => {
    const defaults = getChatDefaults();

    expect(defaults.font).toBe("15px Inter");
    expect(defaults.lineHeight).toBe(22);
    expect(defaults.messageGap).toBe(4);
    expect(defaults.groupGap).toBe(16);
  });
});

describe("measureMessage", () => {
  it("returns stable bubble dimensions", () => {
    const metrics = measureMessage(baseMessage, {
      maxBubbleWidth: 180,
      bubblePadding: { x: 14, y: 10 },
      lineHeight: 22
    });

    expect(metrics.bubbleWidth).toBeLessThanOrEqual(180);
    expect(metrics.bubbleHeight).toBeGreaterThan(22);
    expect(metrics.lineCount).toBeGreaterThan(1);
    expect(metrics.outerHeight).toBe(metrics.bubbleHeight + 4);
  });

  it("uses group gap for group starts", () => {
    const grouped = measureMessage(baseMessage, undefined, true);
    const ungrouped = measureMessage(baseMessage, undefined, false);

    expect(grouped.outerHeight - grouped.bubbleHeight).toBe(16);
    expect(ungrouped.outerHeight - ungrouped.bubbleHeight).toBe(4);
  });
});
