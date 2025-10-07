// src/hooks/useCursor.ts
import { useEffect } from "react";

export function useCursor() {
  useEffect(() => {
    const inner = document.querySelector<HTMLElement>(".cursor-inner");
    const outer = document.querySelector<HTMLElement>(".cursor-outer");
    if (!inner || !outer) return;

    // let visible = true;
    const onMove = (e: MouseEvent) => {
      outer.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      inner.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const onEnter = () => {
      inner.classList.add("cursor-hover");
      outer.classList.add("cursor-hover");
    };
    const onLeave = () => {
      inner.classList.remove("cursor-hover");
      outer.classList.remove("cursor-hover");
    };

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, .cursor-pointer").forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    inner.style.visibility = "visible";
    outer.style.visibility = "visible";

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.querySelectorAll("a, .cursor-pointer").forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      // visible = false;
    };
  }, []);
}
