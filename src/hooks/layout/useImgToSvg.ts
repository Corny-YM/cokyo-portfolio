// src/hooks/useImgToSvg.ts
import { useEffect } from "react";

export function useImgToSvg() {
  useEffect(() => {
    const imgs = Array.from(
      document.querySelectorAll<HTMLImageElement>("img.svg")
    );
    imgs.forEach((img) => {
      const imgURL = img.src;
      fetch(imgURL)
        .then((res) => res.text())
        .then((text) => {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(text, "image/svg+xml");
          const svg = xmlDoc.querySelector("svg");
          if (!svg) return;
          const imgClass = img.getAttribute("class");
          if (imgClass) svg.setAttribute("class", imgClass + " replaced-svg");
          svg.removeAttribute("xmlns:a");
          img.replaceWith(svg);
        })
        .catch(() => {});
    });
  }, []);
}
