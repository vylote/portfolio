export function setupNavigation(onPageChange) {
  const navbar = document.querySelector(".navbar");
  const navigationLinks = [...navbar.querySelectorAll("[data-nav-link]")];
  const pages = document.querySelectorAll("[data-page]");
  let activeNavLink = navbar.querySelector('[aria-current="page"]');

  function updateNavIndicator() {
    const navBounds = navbar.getBoundingClientRect();
    document.documentElement.style.setProperty("--navbar-height", `${navBounds.height}px`);
    const linkBounds = activeNavLink.getBoundingClientRect();
    navbar.style.setProperty("--nav-indicator-x", `${linkBounds.left - navBounds.left - navbar.clientLeft + 7}px`);
    navbar.style.setProperty("--nav-indicator-y", `${linkBounds.bottom - navBounds.top - navbar.clientTop - 8}px`);
    navbar.style.setProperty("--nav-indicator-width", `${linkBounds.width - 14}px`);
  }

  for (const link of navigationLinks) {
    link.addEventListener("click", () => {
      if (link === activeNavLink) return;
      onPageChange();
      const pageName = link.dataset.navLink;
      for (const page of pages) page.classList.toggle("active", page.dataset.page === pageName);

      activeNavLink.classList.remove("active");
      activeNavLink.removeAttribute("aria-current");
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
      activeNavLink = link;

      updateNavIndicator();
      window.scrollTo(0, 0);
    });
  }

  updateNavIndicator();
  const navResizeObserver = new ResizeObserver(updateNavIndicator);
  navResizeObserver.observe(navbar);
  for (const link of navigationLinks) navResizeObserver.observe(link);
}

export function setupBackToTop() {
  const backToTop = document.querySelector("[data-back-to-top]");
  const backToTopThreshold = 300;

  function updateBackToTop() {
    backToTop.hidden = window.scrollY < backToTopThreshold;
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("pageshow", updateBackToTop);
  updateBackToTop();

  backToTop.addEventListener("click", () => {
    const currentHeading = document.querySelector("[data-page].active .article-title");
    currentHeading.tabIndex = -1;
    currentHeading.focus({ preventScroll: true });
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
}
