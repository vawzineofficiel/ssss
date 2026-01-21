import { useEffect, type RefObject } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";

/**
 * Computes a 0..1 scroll progress value for an element relative to the viewport.
 * 0 = element top is at/under the top of viewport, 1 = element fully scrolled past the top.
 * This avoids Framer Motion's `useScroll({ target })` hydration invariant in iframe environments.
 */
export function useElementScrollProgress<T extends HTMLElement>(
  targetRef: RefObject<T>
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = targetRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const height = Math.max(rect.height, 1);
      const next = Math.max(0, Math.min(1, -rect.top / height));
      progress.set(next);
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    // Initial measurement
    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [progress, targetRef]);

  return progress;
}
