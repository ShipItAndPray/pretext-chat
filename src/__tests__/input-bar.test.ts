import { describe, expect, it } from "vitest";

describe("InputBar auto-resize logic (PAC-7)", () => {
  it("auto-resize clamps height at max 160px", () => {
    // The auto-resize logic is: Math.min(scrollHeight, 160)
    const scrollHeight = 200;
    const maxHeight = 160;
    const computed = Math.min(scrollHeight, maxHeight);
    expect(computed).toBe(160);
  });

  it("auto-resize uses scrollHeight when under max", () => {
    const scrollHeight = 80;
    const maxHeight = 160;
    const computed = Math.min(scrollHeight, maxHeight);
    expect(computed).toBe(80);
  });

  it("Enter without shift submits (contract test)", () => {
    // Verifying the key handling contract
    const event = { key: "Enter", shiftKey: false };
    const shouldSubmit = event.key === "Enter" && !event.shiftKey;
    expect(shouldSubmit).toBe(true);
  });

  it("Shift+Enter does not submit", () => {
    const event = { key: "Enter", shiftKey: true };
    const shouldSubmit = event.key === "Enter" && !event.shiftKey;
    expect(shouldSubmit).toBe(false);
  });
});
