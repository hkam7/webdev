/* Full-bleed index overlay. */

export function initMenu() {
  const button = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  if (!button || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    document.documentElement.classList.toggle("menu-open", open);
    if (open) menu.querySelector("a")?.focus();
  };

  button.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      button.focus();
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}
