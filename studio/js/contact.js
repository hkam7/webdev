/* Spec-sheet form: validates in place, then hands the brief to email. */

const MAILBOX = "hello@sitezero.studio";

const escape = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[character];
  });

export function initSpec() {
  const form = document.getElementById("spec-form");
  const done = document.getElementById("spec-done");
  if (!form || !done) return;

  const fields = Array.from(form.querySelectorAll("input, textarea, select"));

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      field.closest(".spec__field")?.classList.remove("is-invalid");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    fields.forEach((field) => {
      const wrapper = field.closest(".spec__field");
      if (!wrapper) return;
      if (!field.checkValidity()) {
        wrapper.classList.add("is-invalid");
        if (!firstInvalid) firstInvalid = field;
      } else {
        wrapper.classList.remove("is-invalid");
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const rows = [
      ["Business", data.get("business")],
      ["Trade", data.get("trade")],
      ["City", data.get("city")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone")],
      ["Found today", data.get("source")],
    ];

    const body = rows.map(([label, value]) => `${label}: ${value || "—"}`).join("\n");
    const subject = `Site brief — ${data.get("business")}`;
    const href = `mailto:${MAILBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `New site brief\n\n${body}\n`
    )}`;

    const link = done.querySelector("[data-mailto]");
    if (link) link.href = href;

    const summary = done.querySelector("[data-summary]");
    if (summary) {
      summary.innerHTML = rows
        .map(([label, value]) => `<li><span>${label}</span><b>${escape(value || "—")}</b></li>`)
        .join("");
    }

    form.hidden = true;
    done.hidden = false;
    done.focus();
    done.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  done.querySelector("[data-reset]")?.addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    form.querySelector("input")?.focus();
  });
}
