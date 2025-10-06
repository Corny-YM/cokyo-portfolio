// src/hooks/useMenu.ts
import { useEffect } from "react";

export function useMenu() {
  useEffect(() => {
    const list = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".leftpart .menu ul li, .tokyo_tm_mobile_menu .menu ul li"
      )
    );

    const vContent = document.querySelector(".tokyo_tm_all_wrap");
    const vSection = Array.from(
      document.querySelectorAll<HTMLElement>(".tokyo_tm_section")
    );

    function onClick(e: Event) {
      const el = e.currentTarget as HTMLElement;
      if (!el.classList.contains("active")) {
        list.forEach((l) => l.classList.remove("active"));
        el.classList.add("active");
        vSection.forEach((s) => s.classList.remove("active"));
        const a = el.querySelector<HTMLAnchorElement>("a");
        const href = a?.getAttribute("href") || "";
        const target = vContent?.querySelector<HTMLElement>(href);
        if (target) target.classList.add("active");
        // scrollTop behavior if needed
      }
    }

    list.forEach((li) => li.addEventListener("click", onClick));
    return () => list.forEach((li) => li.removeEventListener("click", onClick));
  }, []);
}
