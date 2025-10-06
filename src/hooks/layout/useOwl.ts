import { useEffect } from "react";

export function useOwl() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".partners .owl-carousel");
    if (!el) return;

    // Swiper được load qua CDN => truy cập qua window
    const SwiperClass = (window as any).Swiper;
    if (!SwiperClass) {
      console.warn("Swiper CDN chưa được load.");
      return;
    }

    const swiper = new SwiperClass(el, {
      loop: true,
      slidesPerView: 4,
      spaceBetween: 50,
      autoplay: { delay: 7000 },
      // pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        0: { slidesPerView: 1 },
        480: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1200: { slidesPerView: 3 },
        1600: { slidesPerView: 4 },
      },
    });

    return () => swiper.destroy();
  }, []);
}
