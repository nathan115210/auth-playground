import { useState, useEffect, useRef, type RefObject } from 'react';

interface UseIntersectionObserverProps {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
  initialInView?: boolean;
}

export function useIntersectionObserver<T extends HTMLElement>({
  threshold = 0.1,
  rootMargin = '0px',
  triggerOnce = true,
  initialInView = false
}: UseIntersectionObserverProps = {}): [RefObject<T | null>, boolean] {
  const [isIntersecting, setIntersecting] = useState(initialInView);
  const ref = useRef<T>(null);

  // Stringify complex dependencies to avoid unnecessary re-renders
  const thresholdKey = JSON.stringify(threshold);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!triggerOnce) {
          setIntersecting(false);
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thresholdKey, rootMargin, triggerOnce]);

  return [ref, isIntersecting];
}
