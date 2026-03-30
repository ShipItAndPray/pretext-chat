import { useMemo, useRef, useState } from "react";

import { useAutoScroll } from "./hooks/useAutoScroll";
import { useMessageHeights } from "./hooks/useMessageHeights";
import { MessageBubble } from "./MessageBubble";
import { StreamingMessage } from "./StreamingMessage";
import type { ChatConfig, ChatMessage } from "./types";

export function MessageList({
  messages,
  config,
  viewportHeight,
  containerWidth,
  renderMessage
}: {
  messages: ChatMessage[];
  config?: ChatConfig;
  viewportHeight: number;
  containerWidth: number;
  renderMessage?: (message: ChatMessage) => React.ReactNode;
}) {
  const [scrollTop, setScrollTop] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const { heights, offsets, totalHeight, getVisibleRange, updateMessage } = useMessageHeights(messages, config);
  const range = useMemo(() => getVisibleRange(scrollTop, viewportHeight), [getVisibleRange, scrollTop, viewportHeight]);
  const { autoScroll, atBottom, disableAutoScroll, enableAutoScroll } = useAutoScroll(
    scrollTop,
    totalHeight,
    viewportHeight,
    ref
  );

  const visible = messages.slice(range.start, range.end);

  return (
    <div style={{ position: "relative", flex: 1 }}>
      <div
        ref={ref}
        onScroll={(event) => {
          const next = event.currentTarget.scrollTop;
          setScrollTop(next);
          if (totalHeight - (next + viewportHeight) > 50) {
            disableAutoScroll();
          }
        }}
        style={{ height: viewportHeight, overflowY: "auto", position: "relative" }}
      >
        <div style={{ height: totalHeight, position: "relative", width: containerWidth }}>
          {visible.map((message, index) => {
            const actualIndex = range.start + index;
            return (
              <div
                key={message.id}
                style={{
                  position: "absolute",
                  top: offsets[actualIndex] ?? 0,
                  left: 0,
                  right: 0,
                  paddingBottom: heights[actualIndex] ? 0 : undefined,
                  display: "flex",
                  justifyContent: message.role === "user" ? "flex-end" : "flex-start"
                }}
              >
                {renderMessage
                  ? renderMessage(message)
                  : message.isStreaming
                    ? <StreamingMessage
                        message={message}
                        config={config}
                        messageIndex={actualIndex}
                        onHeightChange={updateMessage}
                      />
                    : <MessageBubble message={message} config={config} />}
              </div>
            );
          })}
        </div>
      </div>
      {!atBottom && !autoScroll ? (
        <button
          type="button"
          onClick={() => {
            ref.current?.scrollTo({ top: totalHeight, behavior: "smooth" });
            enableAutoScroll();
          }}
          style={{
            position: "absolute",
            right: 20,
            bottom: 20,
            border: "none",
            borderRadius: 999,
            padding: "10px 14px",
            background: "#111827",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Scroll to bottom
        </button>
      ) : null}
    </div>
  );
}
