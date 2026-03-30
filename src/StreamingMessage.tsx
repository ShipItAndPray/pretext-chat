import { useCallback } from "react";

import type { ChatConfig, ChatMessage } from "./types";
import { useStreamingLayout } from "./hooks/useStreamingLayout";
import { MessageBubble } from "./MessageBubble";

const cursorKeyframes = `
@keyframes pretext-cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
`;

export function StreamingMessage({
  message,
  config,
  messageIndex,
  onHeightChange
}: {
  message: ChatMessage;
  config?: ChatConfig;
  messageIndex: number;
  onHeightChange: (index: number, height: number) => void;
}) {
  const handleHeight = useCallback(
    (height: number) => {
      onHeightChange(messageIndex, height);
    },
    [messageIndex, onHeightChange]
  );

  useStreamingLayout(message, config, handleHeight);

  return (
    <>
      <style>{cursorKeyframes}</style>
      <MessageBubble message={message} config={config} showCursor={message.isStreaming} />
    </>
  );
}
