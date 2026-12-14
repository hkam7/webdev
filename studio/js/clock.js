/* Live agency clock — the web is open 24/7, so the footer shows it. */

export function initClock() {
  const clock = document.querySelector("[data-clock]");
  const year = document.querySelector("[data-year]");

  if (year) year.textContent = String(new Date().getFullYear());
  if (!clock) return;

  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Chicago",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const tick = () => {
    clock.textContent = format.format(new Date());
  };

  tick();
  setInterval(tick, 1000);
}
