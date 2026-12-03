/* The digital half of the hero expands as the hero scrolls past. */

export function initDawn() {
  const dawn = document.querySelector(".dawn");
  if (!dawn) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let queued = false;

  const paint = () => {
    queued = false;
    if (reduce.matches || window.innerWidth <= 760) {
      dawn.style.setProperty("--split", "0");
      return;
    }
    const travel = dawn.offsetHeight - window.innerHeight;
    const passed = -dawn.getBoundingClientRect().top;
    const progress = travel > 0 ? Math.min(1, Math.max(0, passed / travel)) : 0;
    dawn.style.setProperty("--split", progress.toFixed(3));
  };

  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  paint();
}
