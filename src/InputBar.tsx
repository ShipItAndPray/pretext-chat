import { useState } from "react";

export function InputBar({ onSend }: { onSend: (text: string) => void }) {
  const [value, setValue] = useState("");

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
      }}
      style={{ display: "flex", gap: 12, padding: 16, borderTop: "1px solid rgba(0,0,0,0.08)" }}
    >
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        rows={1}
        style={{
          flex: 1,
          resize: "vertical",
          borderRadius: 14,
          border: "1px solid rgba(0,0,0,0.1)",
          padding: "12px 14px",
          font: "15px Inter"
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
