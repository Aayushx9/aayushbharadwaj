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

  };

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    header?.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  const spyLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
  const markActiveSection = () => {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    let current = null;
    spyLinks.forEach((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section && (atEnd || section.getBoundingClientRect().top <= window.innerHeight * 0.4)) current = link;
    });
    spyLinks.forEach((link) => {
      link.classList.toggle("is-active", link === current);
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateScrollUI(); markActiveSection(); ticking = false; });
  };

  setupNavigation();
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  if (year) year.textContent = String(new Date().getFullYear());

  // Scroll reveals. Content is visible by default: only elements still below
  // the fold are hidden, and only when motion is welcome.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, order) => {
      const element = entry.target;
      revealObserver.unobserve(element);
      const delay = Math.min(order, 5) * 90;
      element.style.transitionDelay = `${delay}ms`;
      element.classList.add("is-revealed");
      // Hand the element back to its own hover transitions afterwards.
      setTimeout(() => {
        element.classList.remove("reveal", "is-revealed");
        element.style.transitionDelay = "";
      }, delay + 800);
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".timeline-item, .story, .feature-card, .skill-row, .section-heading, .project-controls, .project-card, .research-intro, .role-card, .education-card, .recognition-list li, .toolkit-group, .contact-layout > div").forEach((element) => {
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
})();
