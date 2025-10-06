// src/hooks/useProgress.ts
import { useEffect } from "react";

export function useProgress() {
  useEffect(() => {
    const containers = Array.from(
      document.querySelectorAll<HTMLElement>(".tokyo_progress")
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const pWrap = entry.target as HTMLElement;
          const inners = Array.from(
            pWrap.querySelectorAll<HTMLElement>(".progress_inner")
          );
          inners.forEach((progress) => {
            const val = parseInt(progress.dataset.value || "0", 10);
            const color = progress.dataset.color || "";
            const bar = progress.querySelector<HTMLElement>(".bar_in");
            const wrap = progress.querySelector<HTMLElement>(".bar");
            if (bar) {
              bar.style.width = `${val}%`;
              if (color) (bar.style as any).backgroundColor = color;
            }
            if (wrap) wrap.classList.add("open");
          });
          io.unobserve(pWrap);
        });
      },
      { threshold: 0.1 }
    );

    containers.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
}
