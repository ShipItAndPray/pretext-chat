import { useState } from "react";

import type { ChatConfig, ChatMessage } from "./types";
import { useStreamingLayout } from "./hooks/useStreamingLayout";
import { MessageBubble } from "./MessageBubble";

export function StreamingMessage({
  message,
  config
}: {
  message: ChatMessage;
  config?: ChatConfig;
}) {
  const [, setHeight] = useState(0);
  useStreamingLayout(message, config, setHeight);
  return <MessageBubble message={message} config={config} />;
}
