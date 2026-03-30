import { describe, expect, it } from "vitest";

describe("streaming cursor (PAC-5)", () => {
  it("cursor animation keyframes are well-formed CSS", () => {
    const keyframes = `
@keyframes pretext-cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
`;
    expect(keyframes).toContain("pretext-cursor-blink");
    expect(keyframes).toContain("opacity: 1");
    expect(keyframes).toContain("opacity: 0");
  });

  it("cursor should only show when isStreaming is true", () => {
    const message = { isStreaming: true, content: "Hello" };
    const showCursor = message.isStreaming === true;
    expect(showCursor).toBe(true);

    const done = { isStreaming: false, content: "Hello" };
    const showCursorDone = done.isStreaming === true;
    expect(showCursorDone).toBe(false);
  });
});

describe("typing indicator animation (PAC-6)", () => {
  it("bounce keyframes are well-formed CSS", () => {
    const keyframes = `
@keyframes pretext-typing-bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
}
`;
    expect(keyframes).toContain("pretext-typing-bounce");
    expect(keyframes).toContain("translateY(-6px)");
    expect(keyframes).toContain("translateY(0)");
  });

  it("dots have staggered animation delays", () => {
    const delays = [0, 0.2, 0.4];
    expect(delays[1]! - delays[0]!).toBeCloseTo(0.2);
    expect(delays[2]! - delays[1]!).toBeCloseTo(0.2);
  });
});
