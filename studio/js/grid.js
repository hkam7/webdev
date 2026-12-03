/* The scaffold: vertical rules draw themselves down as you scroll,
   and the cursor tracer snaps to the same axis. */

const COLUMNS = [0.25, 0.5, 0.75];

export function initGrid() {
  const fills = Array.from(document.querySelectorAll(".grid__fill"));
  if (!fills.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let queued = false;

  const paint = () => {
    queued = false;
    const vh = window.innerHeight;
    fills.forEach((fill, index) => {
      const progress = reduce.matches
        ? 1
        : Math.min(1, Math.max(0, (window.scrollY - index * 140 + vh * 0.18) / (vh * 0.8)));
      fill.style.setProperty("--p", progress.toFixed(3));
    });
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

export function initTracer() {
  const vertical = document.querySelector(".tracer__v");
  const horizontal = document.querySelector(".tracer__h");
  if (!vertical || !horizontal) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rowHeight = 108;
  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.5;
  let x = targetX;
  let y = targetY;
  let running = false;

  const snapX = (value) => {
    const width = window.innerWidth;
    let best = width * 0.5;
    let bestDistance = Infinity;
    COLUMNS.forEach((column) => {
      const line = width * column;
      const distance = Math.abs(line - value);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = line;
      }
    });
    return best;
  };

  const loop = () => {
    x += (targetX - x) * 0.16;
    y += (targetY - y) * 0.16;
    vertical.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    horizontal.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  };

  const kick = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(loop);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      targetX = snapX(event.clientX);
      targetY = Math.round(event.clientY / rowHeight) * rowHeight;
      document.body.classList.add("has-tracer");
      kick();
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    document.body.classList.remove("has-tracer");
  });
}
