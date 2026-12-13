(() => {
  "use strict";

  const header = document.querySelector("#site-header");
  const nav = document.querySelector("#primary-navigation");
  const navToggle = document.querySelector(".nav-toggle");
  const progress = document.querySelector("#reading-progress > span");
  const year = document.querySelector("#current-year");
  const mobileQuery = window.matchMedia("(max-width: 900px)");
  let menuReturnFocus = null;

  document.documentElement.classList.add("js-enabled");

  const closeMenu = (returnFocus = false) => {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    nav.inert = mobileQuery.matches;
    document.body.classList.remove("menu-open");
    if (returnFocus) (menuReturnFocus || navToggle).focus();
    menuReturnFocus = null;
  };

  const openMenu = () => {
    if (!nav || !navToggle) return;
    menuReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : navToggle;
    nav.inert = false;
    nav.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");
    document.body.classList.add("menu-open");
    nav.querySelector("a")?.focus();
  };

  const setupNavigation = () => {
    if (!nav || !navToggle) return;
    nav.inert = mobileQuery.matches;

    navToggle.addEventListener("click", () => {
      if (navToggle.getAttribute("aria-expanded") === "true") closeMenu(true);
      else openMenu();
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches) closeMenu();
      });
    });

    document.addEventListener("click", (event) => {
      if (!mobileQuery.matches || !nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      if (document.querySelector("dialog[open]")) return;
      closeMenu(true);
    });

    document.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = [navToggle, ...nav.querySelectorAll("a")].filter((element) => !element.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const onBreakpointChange = () => {
      if (mobileQuery.matches) {
        nav.inert = !nav.classList.contains("is-open");
      } else {
        nav.classList.remove("is-open");
        nav.inert = false;
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");
      }
    };
    if (typeof mobileQuery.addEventListener === "function") mobileQuery.addEventListener("change", onBreakpointChange);
    else mobileQuery.addListener(onBreakpointChange);

    const navLinks = [...nav.querySelectorAll("a[href^='#']")];
    const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-30% 0px -60%", threshold: 0 });
      sections.forEach((section) => observer.observe(section));
    }
  };

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    header?.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  setupNavigation();
  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  if (year) year.textContent = String(new Date().getFullYear());
})();
