import { useCallback, useRef, useState } from "react";

import type { ChatConfig, ChatMessage, VisibleRange } from "../types";
import { measureMessage } from "../utils/measureMessage";
import { lowerBound } from "../utils/virtualizer";

export function useMessageHeights(messages: ChatMessage[], config?: ChatConfig) {
  const cacheRef = useRef<Map<string, number>>(new Map());
  const [revision, setRevision] = useState(0);

  const cache = cacheRef.current;

  // Build heights/offsets, using cache where possible
  const heights: number[] = [];
  const offsets: number[] = [];
  let totalHeight = 0;

  messages.forEach((message, index) => {
    const previous = messages[index - 1];
    const isGroupStart = !previous || previous.role !== message.role;
    const cacheKey = `${message.id}:${message.content.length}:${isGroupStart}`;

    let height = cache.get(cacheKey);
    if (height === undefined) {
      const measured = measureMessage(message, config, isGroupStart);
      height = measured.outerHeight;
      cache.set(cacheKey, height);
    }

    offsets.push(totalHeight);
    heights.push(height);
    totalHeight += height;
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

  const updateMessage = useCallback(
    (index: number, newHeight: number) => {
      const message = messages[index];
      if (!message) return;
      const previous = messages[index - 1];
      const isGroupStart = !previous || previous.role !== message.role;
      const cacheKey = `${message.id}:${message.content.length}:${isGroupStart}`;
      const currentHeight = cache.get(cacheKey);
      if (currentHeight !== newHeight) {
        cache.set(cacheKey, newHeight);
        setRevision((r) => r + 1);
      }
    },
    [cache, messages]
  );

  // Suppress unused variable warning — revision drives re-renders
  void revision;

  return {
    heights,
    offsets,
    totalHeight,
    getVisibleRange,
    updateMessage
  };
}
