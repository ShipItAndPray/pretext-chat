import type { CSSProperties } from "react";

import type { ChatConfig, ChatMessage } from "./types";
import { getChatDefaults, measureMessage } from "./utils/measureMessage";

export function MessageBubble({
  message,
  config
}: {
  message: ChatMessage;
  config?: ChatConfig;
}) {
  const resolved = getChatDefaults(config);
  const metrics = measureMessage(message, config, false);
  const isUser = message.role === "user";

  const style: CSSProperties = {
    alignSelf: isUser ? "flex-end" : "flex-start",
    maxWidth: resolved.maxBubbleWidth,
    width: metrics.bubbleWidth,
    minHeight: metrics.bubbleHeight,
    padding: `${resolved.bubblePadding.y}px ${resolved.bubblePadding.x}px`,
    borderRadius: resolved.bubbleBorderRadius,
    background: isUser ? resolved.userBubbleColor : resolved.assistantBubbleColor,
    color: isUser ? resolved.userTextColor : resolved.assistantTextColor,
    font: resolved.font,
    lineHeight: `${resolved.lineHeight}px`,
    whiteSpace: "pre-wrap"
  };

  return <div style={style}>{message.content}</div>;
}
