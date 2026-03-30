import { layoutWithLines, prepareWithSegments } from "@chenglou/pretext";

import type { ChatConfig, ChatMessage } from "../types";

export function getChatDefaults(config?: ChatConfig): Required<ChatConfig> {
  return {
    font: config?.font ?? "15px Inter",
    maxBubbleWidth: config?.maxBubbleWidth ?? 600,
    lineHeight: config?.lineHeight ?? 22,
    userBubbleColor: config?.userBubbleColor ?? "#0084ff",
    assistantBubbleColor: config?.assistantBubbleColor ?? "#f0f0f0",
    userTextColor: config?.userTextColor ?? "#ffffff",
    assistantTextColor: config?.assistantTextColor ?? "#000000",
    bubblePadding: config?.bubblePadding ?? { x: 14, y: 10 },
    bubbleBorderRadius: config?.bubbleBorderRadius ?? 18,
    messageGap: config?.messageGap ?? 4,
    groupGap: config?.groupGap ?? 16
  };
}

export function measureMessage(
  message: ChatMessage,
  config?: ChatConfig,
  isGroupStart = false
) {
  const resolved = getChatDefaults(config);
  const prepared = prepareWithSegments(message.content || " ", resolved.font);
  const layout = layoutWithLines(
    prepared,
    resolved.maxBubbleWidth - resolved.bubblePadding.x * 2,
    resolved.lineHeight
  );

  const bubbleWidth =
    Math.ceil(layout.lines.reduce((max, line) => Math.max(max, line.width), 0)) +
    resolved.bubblePadding.x * 2;
  const bubbleHeight =
    layout.lineCount * resolved.lineHeight + resolved.bubblePadding.y * 2;
  const outerHeight =
    bubbleHeight + (isGroupStart ? resolved.groupGap : resolved.messageGap);

  return {
    bubbleWidth,
    bubbleHeight,
    outerHeight,
    lineCount: layout.lineCount
  };
}
