import { useCallback, useRef, useState } from "react";

export function InputBar({ onSend }: { onSend: (text: string) => void }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const next = value.trim();
        if (!next) {
          return;
        }
        onSend(next);
        setValue("");
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      }}
      style={{ display: "flex", gap: 12, padding: 16, borderTop: "1px solid rgba(0,0,0,0.08)" }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          autoResize();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            const next = value.trim();
            if (!next) return;
            onSend(next);
            setValue("");
            if (textareaRef.current) {
              textareaRef.current.style.height = "auto";
            }
          }
        }}
        rows={1}
        style={{
          flex: 1,
          resize: "none",
          borderRadius: 14,
          border: "1px solid rgba(0,0,0,0.1)",
          padding: "12px 14px",
          font: "15px Inter",
          overflow: "auto",
          maxHeight: 160
        }}
      />
      <button
        type="submit"
        style={{
          border: "none",
          borderRadius: 999,
          padding: "0 18px",
          background: "#111827",
          color: "#fff",
          font: "600 14px Inter",
          cursor: "pointer"
        }}
      >
        Send
      </button>
    </form>
  );
}
