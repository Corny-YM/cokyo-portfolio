// src/hooks/useDataImages.ts
import { useEffect } from "react";

export function useDataImages() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-img-url]")
    );
    nodes.forEach((el) => {
      const url = el.dataset.imgUrl;
      if (url) el.style.backgroundImage = `url(${url})`;
    });
  }, []);
}
