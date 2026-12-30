/**
 * ============================================================================
 * MAIN APPLICATION CONTROLLER
 * ============================================================================
 * Handles mobile navigation drawer, scroll-reveal animations, and config sync.
 */
(function initMain() {
  const cfg = window.PORTFOLIO_CONFIG || {};

  // Sync display name & role from config
  const aboutName = document.getElementById("about-name");
  const aboutRole = document.getElementById("about-role");
  if (aboutName && cfg.DISPLAY_NAME) aboutName.textContent = cfg.DISPLAY_NAME;
  if (aboutRole && cfg.ROLE) aboutRole.textContent = cfg.ROLE;

  // Mobile Navigation Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // IntersectionObserver Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
