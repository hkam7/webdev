/* Before / after: the range input is the accessible, draggable handle. */

export function initCompare() {
  const root = document.querySelector("[data-compare]");
  if (!root) return;
  const range = root.querySelector(".compare__range");
  if (!range) return;

  const set = (value) => {
    root.style.setProperty("--pos", value + "%");
  };

  set(Number(range.value));
  range.addEventListener("input", () => set(Number(range.value)));

  let dragging = false;

  const move = (event) => {
    const box = root.getBoundingClientRect();
    const percent = Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100));
    range.value = String(percent);
    set(percent);
  };

  root.addEventListener("pointerdown", (event) => {
    dragging = true;
    root.setPointerCapture?.(event.pointerId);
    move(event);
  });

  root.addEventListener("pointermove", (event) => {
    if (dragging) move(event);
  });

  const stop = () => {
    dragging = false;
  };

  root.addEventListener("pointerup", stop);
  root.addEventListener("pointercancel", stop);
}
