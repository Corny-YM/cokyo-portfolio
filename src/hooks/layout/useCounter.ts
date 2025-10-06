// src/hooks/useCounter.ts
import { useEffect } from "react";

function animateCount(el: HTMLElement, to: number) {
  const duration = 1500;
  const start = performance.now();
  const from = 0;
  const decimals = el.textContent?.includes("K") ? 0 : 0;
  const step = (t: number) => {
    const progress = Math.min((t - start) / duration, 1);
    const value = Math.floor(progress * (to - from) + from);
    el.textContent = value.toString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function useCounter() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".tokyo_tm_counter")
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (!el.classList.contains("stop")) {
            el.classList.add("stop");
            const to =
              parseInt(el.dataset.to || el.textContent || "0", 10) || 0;
            animateCount(el, to);
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
