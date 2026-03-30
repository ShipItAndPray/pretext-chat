import { useEffect, useMemo, useState } from "react";

export function useAutoScroll(scrollTop: number, scrollHeight: number, viewportHeight: number) {
  const [autoScroll, setAutoScroll] = useState(true);

  const atBottom = useMemo(() => {
    return scrollHeight - (scrollTop + viewportHeight) <= 50;
  }, [scrollHeight, scrollTop, viewportHeight]);

  useEffect(() => {
    if (atBottom) {
      setAutoScroll(true);
    }
  }, [atBottom]);

  return {
    autoScroll,
    atBottom,
    disableAutoScroll: () => setAutoScroll(false),
    enableAutoScroll: () => setAutoScroll(true)
  };
}
