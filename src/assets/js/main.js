// Sticky navbar: mobile hamburger menu + shadow once the page scrolls.
// Smooth scrolling itself is pure CSS (scroll-behavior in styles.css).
document.addEventListener("DOMContentLoaded", () => {
  // Logo fallback: if the logo image fails to load, show the text wordmark.
  // (Done here rather than an inline onerror so the CSP can forbid inline JS.)
  const logo = document.querySelector(".navbar-logo");
  if (logo) {
    const showWordmark = () => {
      logo.hidden = true;
      if (logo.nextElementSibling) logo.nextElementSibling.hidden = false;
    };
    if (logo.complete && logo.naturalWidth === 0) showWordmark();
    else logo.addEventListener("error", showWordmark);
  }

  const navbar = document.getElementById("navbar");
  const toggle = navbar && navbar.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!navbar || !toggle || !menu) return;

  const desktop = window.matchMedia("(min-width: 900px)");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    navbar.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-locked", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close after choosing a link, on Escape, or when resizing up to desktop.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbar.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  const onScroll = () => navbar.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
