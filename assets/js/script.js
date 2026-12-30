export function setupSidebar() {
  const sidebar = document.querySelector("[data-sidebar]");
  const toggle = sidebar.querySelector("[data-sidebar-btn]");
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(sidebar.classList.toggle("active")));
  });
}

export function setupTestimonials() {
  const modal = document.querySelector("[data-modal-container]");
  const close = modal.querySelector("[data-modal-close-btn]");
  const overlay = modal.querySelector("[data-overlay]");
  const image = modal.querySelector("[data-modal-img]");
  const title = modal.querySelector("[data-modal-title]");
  const text = modal.querySelector("[data-modal-text]");

  function setOpen(open) {
    modal.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
  }

  for (const item of document.querySelectorAll("[data-testimonials-item]")) {
    item.addEventListener("click", () => {
      const avatar = item.querySelector("[data-testimonials-avatar]");
      image.src = avatar.src;
      image.alt = avatar.alt;
      title.textContent = item.querySelector("[data-testimonials-title]").textContent;
      const quote = item.querySelector("[data-testimonials-text]").cloneNode(true);
      text.replaceChildren(...quote.childNodes);
      setOpen(true);
    });
  }

  close.addEventListener("click", () => setOpen(false));
  overlay.addEventListener("click", () => setOpen(false));
}
