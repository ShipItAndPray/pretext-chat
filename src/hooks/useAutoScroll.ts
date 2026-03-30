import { type RefObject, useEffect, useMemo, useState } from "react";

export function useAutoScroll(
  scrollTop: number,
  scrollHeight: number,
  viewportHeight: number,
  containerRef?: RefObject<HTMLDivElement | null>
) {
  const [autoScroll, setAutoScroll] = useState(true);

  const atBottom = useMemo(() => {
    return scrollHeight - (scrollTop + viewportHeight) <= 50;
  }, [scrollHeight, scrollTop, viewportHeight]);

  useEffect(() => {
    if (atBottom) {
      setAutoScroll(true);
    }
  }, [atBottom]);

  // PAC-2: Actually scroll to bottom when autoScroll is true and content grows
  useEffect(() => {
    if (autoScroll && containerRef?.current) {
      containerRef.current.scrollTo({ top: scrollHeight, behavior: "smooth" });
    }
  }, [autoScroll, scrollHeight, containerRef]);

  return {
    autoScroll,
    atBottom,
    disableAutoScroll: () => setAutoScroll(false),
    enableAutoScroll: () => setAutoScroll(true)
  };
}
