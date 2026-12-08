import { useState, useEffect, useRef } from "react";

export function useIsOnScreen<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);

  useEffect(() => {
    const observedElement = ref.current;
    if (!observedElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOnScreen(entry.isIntersecting);
      },
      { threshold },
    );

    observer.observe(observedElement);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isOnScreen };
}
