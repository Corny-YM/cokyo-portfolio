// src/hooks/usePortfolios.ts
import { useEffect } from "react";

export function usePortfolios() {
  useEffect(() => {
    // hover title follow
    const items = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".tokyo_tm_portfolio_animation_wrap"
      )
    );
    const titlesEl = document.querySelector<HTMLElement>(
      ".tokyo_tm_portfolio_titles"
    );
    if (items.length && titlesEl) {
      items.forEach((it) => {
        it.addEventListener("mouseenter", (ev) => {
          const target = ev.currentTarget as HTMLElement;
          const title = target.dataset.title || "";
          const category = target.dataset.category || "";
          titlesEl.innerHTML = `${title}<span class="work__cat">${category}</span>`;
          titlesEl.classList.add("visible");
          const onMove = (e: MouseEvent) => {
            titlesEl.style.left = `${e.clientX - 10}px`;
            titlesEl.style.top = `${e.clientY + 25}px`;
          };
          document.addEventListener("mousemove", onMove);
          (it as any)._onMove = onMove;
        });
        it.addEventListener("mouseleave", (ev) => {
          titlesEl.classList.remove("visible");
          const onMove = (it as any)._onMove;
          if (onMove) document.removeEventListener("mousemove", onMove);
        });
      });
    }

    // simple filter
    const filterLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".portfolio_filter a")
    );
    const list = Array.from(
      document.querySelectorAll<HTMLElement>(".portfolio_list li")
    );
    filterLinks.forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        filterLinks.forEach((l) => l.classList.remove("current"));
        a.classList.add("current");
        const sel = a.dataset.filter || "*";
        list.forEach((li) => {
          if (sel === "*" || li.classList.contains(sel.replace(".", ""))) {
            li.style.display = "";
          } else {
            li.style.display = "none";
          }
        });
      });
    });

    return () => {
      // cleanup if needed (not exhaustive)
    };
  }, []);
}
