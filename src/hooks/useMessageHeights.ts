import { useMemo } from "react";

import type { ChatConfig, ChatMessage, VisibleRange } from "../types";
import { measureMessage } from "../utils/measureMessage";
import { lowerBound } from "../utils/virtualizer";

export function useMessageHeights(messages: ChatMessage[], config?: ChatConfig) {
  return useMemo(() => {
    const heights: number[] = [];
    const offsets: number[] = [];
    let totalHeight = 0;

    messages.forEach((message, index) => {
      const previous = messages[index - 1];
      const isGroupStart = !previous || previous.role !== message.role;
      const measured = measureMessage(message, config, isGroupStart);
      offsets.push(totalHeight);
      heights.push(measured.outerHeight);
      totalHeight += measured.outerHeight;
    });

    const getVisibleRange = (
      scrollTop: number,
      viewportHeight: number,
      overscan = 4
    ): VisibleRange => {
      const start = Math.max(0, lowerBound(offsets, Math.max(0, scrollTop)) - overscan);
      const end = Math.min(
        messages.length,
        lowerBound(offsets, scrollTop + viewportHeight) + overscan + 1
      );

      return {
        start,
        end,
        offsetY: offsets[start] ?? 0
      };
    };

    const updateMessage = (index: number, _newContent: string) => {
      return measureMessage(messages[index], config, index === 0 || messages[index - 1]?.role !== messages[index]?.role);
    };

    return {
      heights,
      offsets,
      totalHeight,
      getVisibleRange,
      updateMessage
    };
  }, [config, messages]);
}
