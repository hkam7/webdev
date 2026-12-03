/* Horizontal sheets: arrow controls plus a progress rule. */

export function initMethod() {
  const section = document.querySelector(".method");
  const track = section?.querySelector("[data-method-track]");
  if (!section || !track) return;

  const bar = section.querySelector(".method__progress span");

  const paint = () => {
    const max = track.scrollWidth - track.clientWidth;
    if (bar) bar.style.width = (max > 0 ? (track.scrollLeft / max) * 100 : 100) + "%";
  };

  const step = () => {
    const sheet = track.querySelector(".sheet");
    return sheet ? sheet.getBoundingClientRect().width + 1 : track.clientWidth;
  };

  const go = (direction) => {
    track.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  section.querySelector("[data-method-prev]")?.addEventListener("click", () => go(-1));
  section.querySelector("[data-method-next]")?.addEventListener("click", () => go(1));

  track.addEventListener("scroll", paint, { passive: true });
  window.addEventListener("resize", paint);
  paint();
}
