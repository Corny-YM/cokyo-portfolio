// src/hooks/usePopup.ts
import { useEffect } from "react";

export function usePopup() {
  useEffect(() => {
    // Simple image lightbox
    document
      .querySelectorAll<HTMLElement>(".gallery_zoom a.zoom")
      .forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const href = (a as HTMLAnchorElement).href;
          openImageLightbox(href);
        });
      });

    // iframe popups (youtube/vimeo) - open as modal containing iframe
    document
      .querySelectorAll<HTMLElement>(".popup-youtube, .popup-vimeo")
      .forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const href = (a as HTMLAnchorElement).href;
          openIframeModal(href);
        });
      });

    function openImageLightbox(src: string) {
      const overlay = document.createElement("div");
      overlay.className = "tokyo-popup-overlay";
      overlay.innerHTML = `<div class="tokyo-popup-inner"><img src="${src}" alt="popup"/></div>`;
      overlay.addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    }

    function openIframeModal(src: string) {
      const overlay = document.createElement("div");
      overlay.className = "tokyo-popup-overlay";
      overlay.innerHTML = `<div class="tokyo-popup-inner"><iframe src="${src}" frameborder="0" allowfullscreen></iframe></div>`;
      overlay.addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    }

    return () => {
      // nothing fancy to cleanup (delegated dom nodes removed on overlay click)
    };
  }, []);
}
