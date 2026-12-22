// Hiệu ứng phía trình duyệt: hiện dần khi cuộn và con trỏ tuỳ chỉnh.
// Trang vẫn đọc được đầy đủ khi script này không chạy.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((item) => observer.observe(item));
}

function setupCursor(): void {
  if (reduceMotion || !matchMedia('(pointer: fine)').matches) return;
  const dot = document.querySelector<HTMLElement>('.cursor-dot');
  const ring = document.querySelector<HTMLElement>('.cursor-ring');
  if (!dot || !ring) return;

  const root = document.documentElement;
  let x = 0;
  let y = 0;
  let ringX = 0;
  let ringY = 0;
  let running = false;

  // Vòng đuổi theo chấm, dừng vòng lặp khi đã bắt kịp
  const follow = (): void => {
    ringX += (x - ringX) * 0.2;
    ringY += (y - ringY) * 0.2;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    if (Math.abs(x - ringX) + Math.abs(y - ringY) > 0.2) {
      requestAnimationFrame(follow);
    } else {
      running = false;
    }
  };

  addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      if (!root.classList.contains('has-cursor')) {
        ringX = event.clientX;
        ringY = event.clientY;
        root.classList.add('has-cursor');
      }
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!running) {
        running = true;
        requestAnimationFrame(follow);
      }
    },
    { passive: true },
  );

  document.addEventListener('pointerover', (event) => {
    const target = event.target;
    ring.classList.toggle('is-hover', target instanceof Element && !!target.closest('a, button'));
  });
  root.addEventListener('pointerleave', () => root.classList.remove('has-cursor'));
}

setupReveal();
setupCursor();
