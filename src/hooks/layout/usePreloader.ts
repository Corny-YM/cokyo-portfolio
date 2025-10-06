// src/hooks/usePreloader.ts
import { useEffect } from "react";

export function usePreloader() {
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(
      navigator.userAgent
    );
    const pre = document.getElementById("preloader");
    const speed = 500;

    const doPre = () => {
      if (!pre) return;
      if (!isMobile) {
        setTimeout(() => pre.classList.add("preloaded"), 800);
        setTimeout(() => pre.remove(), 2000);
      } else {
        pre.remove();
      }
    };

    // call on load
    window.addEventListener("load", () => {
      setTimeout(doPre, speed);
    });

    // Also try immediately if already loaded
    if (document.readyState === "complete") {
      setTimeout(doPre, speed);
    }

    return () => {
      // nothing to cleanup
    };
  }, []);
}
