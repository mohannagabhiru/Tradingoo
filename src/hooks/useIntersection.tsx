import { useState, useEffect, useRef } from 'react';

interface UseIntersectionOptions extends IntersectionObserverInit {
  triggerOnce?: boolean;
}

export const useIntersection = (options: UseIntersectionOptions = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
        console.log(entry.isIntersecting)
      setIsIntersecting(entry.isIntersecting);

      // Optimization: Stop observing if we only need to trigger once
      if (entry.isIntersecting && options.triggerOnce) {
        observer.unobserve(element);
      }
    }, options);

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [options.threshold, options.root, options.rootMargin, options.triggerOnce]);

  return [elementRef, isIntersecting] as const;
};