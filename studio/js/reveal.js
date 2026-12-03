/* Headlines assemble from scattered letterforms; blocks rise into place. */

function splitLetters(element) {
  const walk = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        if (!child.textContent.trim()) return;
        const fragment = document.createDocumentFragment();
        Array.from(child.textContent).forEach((character) => {
          if (character === " ") {
            fragment.appendChild(document.createTextNode(" "));
            return;
          }
          const span = document.createElement("span");
          span.className = "ch";
          span.textContent = character;
          span.setAttribute("aria-hidden", "true");
          span.style.setProperty("--dx", ((Math.random() * 2 - 1) * 1.1).toFixed(2) + "em");
          span.style.setProperty("--dy", ((Math.random() * 2 - 1) * 0.7).toFixed(2) + "em");
          span.style.setProperty("--dr", ((Math.random() * 2 - 1) * 28).toFixed(1) + "deg");
          span.style.setProperty("--d", (Math.random() * 0.45).toFixed(2) + "s");
          fragment.appendChild(span);
        });
        child.replaceWith(fragment);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(element);
}

export function initReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-assemble]").forEach((element) => {
    const spoken = (element.innerText || element.textContent).replace(/\s+/g, " ").trim();
    element.setAttribute("aria-label", spoken);
    if (!reduce) splitLetters(element);
  });

  const targets = document.querySelectorAll("[data-assemble], [data-reveal]");
  if (!("IntersectionObserver" in window) || reduce) {
    targets.forEach((element) => element.classList.add("is-built"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-built");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  targets.forEach((element) => observer.observe(element));
}
