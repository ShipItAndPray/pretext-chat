import { useEffect } from "react";

import type { ChatConfig, ChatMessage } from "../types";
import { measureMessage } from "../utils/measureMessage";

export function useStreamingLayout(
  message: ChatMessage | null,
  config: ChatConfig | undefined,
  onHeightChange?: (height: number) => void
) {
  useEffect(() => {
    if (!message?.isStreaming) {
      return;
    }
    const measured = measureMessage(message, config, false);
    onHeightChange?.(measured.outerHeight);
  }, [config, message, message?.content, onHeightChange]);
}
