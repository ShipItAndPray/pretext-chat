import { useEffect, useMemo, useRef, useState } from "react";

import { InputBar } from "./InputBar";
import { MessageList } from "./MessageList";
import type { ChatConfig, ChatContainerProps } from "./types";
import { getChatDefaults } from "./utils/measureMessage";

export function ChatContainer({
  messages,
  onSend,
  config,
  className,
  style,
  renderMessage
}: ChatContainerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const resolved = useMemo<Required<ChatConfig>>(() => getChatDefaults(config), [config]);
  const [size, setSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    if (!rootRef.current || typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        setSize({ width: rect.width, height: rect.height });
      }
    });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={className}
      style={{
        ...style,
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        minHeight: 320,
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 20,
        overflow: "hidden"
      }}
    >
      <MessageList
        messages={messages}
        config={{ ...resolved, maxBubbleWidth: Math.min(600, size.width * 0.75) }}
        viewportHeight={Math.max(120, size.height - 86)}
        containerWidth={size.width}
        renderMessage={renderMessage}
      />
      <InputBar onSend={onSend} />
    </div>
  );
}
