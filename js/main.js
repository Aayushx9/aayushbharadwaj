(() => {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];
  const featuredProjects = projects.filter((project) => project.tier === 1);
  const secondaryProjects = projects.filter((project) => project.tier === 2);
  const foundationProjects = projects.filter((project) => project.tier === 3 && project.categories.includes("scientific-computing"));
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navigation = document.querySelector(".primary-nav");
  const modal = document.querySelector("#project-modal");
  const modalContent = document.querySelector("#modal-content");
  const modalClose = document.querySelector(".modal-close");
  const profileTrigger = document.querySelector(".profile-trigger");
  const profileModal = document.querySelector("#profile-modal");
  const profileFigure = document.querySelector("#profile-figure");
  const profileClose = document.querySelector(".profile-modal-close");
  // Profile photo source, relative to the page. Point this at another file to swap the portrait.
  const PROFILE_IMAGE = "./assets/images/profile.jpg";
  const profileFallback = `<div class="profile-fallback" role="img" aria-label="Profile photo area">AB</div>`;
  let profileReturnFocus = null;
  const searchInput = document.querySelector("#project-search");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const projectGrid = document.querySelector("#project-grid");
  const resultStatus = document.querySelector("#project-results-status");
  const emptyState = document.querySelector("#project-empty");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const visualTemplates = {
    anomaly: `<div class="sev">
      <div class="sev-plot">
        <div class="sev-col"><span class="sev-count">642</span><i class="sev-bar low" style="--h:62%"></i><span class="sev-name">LOW</span><span class="sev-band">0-25</span></div>
        <div class="sev-col"><span class="sev-count">1,031</span><i class="sev-bar mid" style="--h:100%"></i><span class="sev-name">MEDIUM</span><span class="sev-band">25-50</span></div>
        <div class="sev-col"><span class="sev-count">719</span><i class="sev-bar high" style="--h:70%"></i><span class="sev-name">HIGH</span><span class="sev-band">50-75</span></div>
        <div class="sev-col"><span class="sev-count">589</span><i class="sev-bar crit" style="--h:57%"></i><span class="sev-name">CRITICAL</span><span class="sev-band">75-100</span></div>
      </div>
      <span class="sev-axis-y">WINDOWS</span>
      <span class="sev-axis-x">LOGIQ SCORE BAND &middot; 2,981 WINDOWS SCORED</span>
    </div>`,
    chart: `<div class="cm">
      <div class="cm-axis"><span></span><span class="cm-span">PREDICTED</span><span></span></div>
      <div class="cm-grid">
        <span class="cm-corner">ACTUAL</span><span class="cm-head">Non-Hit</span><span class="cm-head">Hit</span>
        <span class="cm-row">Non-Hit</span><b class="cm-cell ok">619</b><b class="cm-cell miss">381</b>
        <span class="cm-row">Hit</span><b class="cm-cell miss">269</b><b class="cm-cell ok">731</b>
      </div>
      <span class="cm-foot">2,000-SONG TEST SET &middot; ACCURACY 67.5% &middot; HIT-CLASS RECALL 73%</span>
    </div>`,
    evaluation: `<div class="ef">
      <div class="ef-band"><span class="ef-tag">AGENT</span><span class="ef-body"><b>INSPECT CSV</b><i>&rarr;</i><b>REASON</b><i>&rarr;</i><b>GENERATE CODE</b><i>&rarr;</i><b>EXECUTE</b><em>AST-VALIDATED</em></span></div>
      <div class="ef-band"><span class="ef-tag">EVIDENCE</span><span class="ef-body">ANSWER + EVIDENCE + JSON TRACE</span></div>
      <div class="ef-band"><span class="ef-tag">EVALUATOR</span><span class="ef-body ef-dims"><em>NUMERICAL</em><em>DATA GROUNDING</em><em>METHOD</em><em>COMPLETENESS</em><em>HALLUCINATION</em></span></div>
      <div class="ef-band"><span class="ef-tag">PASS GATE</span><span class="ef-body">MEAN OF THE 5 DIMENSIONS AT 0.70 OR ABOVE</span></div>
      <div class="ef-band"><span class="ef-tag">BENCHMARK</span><span class="ef-body">8 CONTROLLED CASES &middot; ONE INJECTED ERROR EACH &middot; GROUND-TRUTH LABELS</span></div>
    </div>`,
    fraud: `<div class="pr">
      <div class="pr-block"><span class="pr-class real">REAL POSTING</span><div class="pr-metrics"><span class="pr-line"><em class="pr-lab">PRECISION</em><span class="pr-bar"><i class="real" style="--w:.99"></i></span><b>0.99</b></span><span class="pr-line"><em class="pr-lab">RECALL</em><span class="pr-bar"><i class="real" style="--w:.96"></i></span><b>0.96</b></span></div></div>
      <div class="pr-block"><span class="pr-class fake">FRAUDULENT</span><div class="pr-metrics"><span class="pr-line"><em class="pr-lab">PRECISION</em><span class="pr-bar"><i class="fake" style="--w:.53"></i></span><b>0.53</b></span><span class="pr-line"><em class="pr-lab">RECALL</em><span class="pr-bar"><i class="fake" style="--w:.86"></i></span><b>0.86</b></span></div></div>
      <span class="pr-foot">BEHAVIORAL MODEL &middot; 3,576 HELD-OUT POSTINGS &middot; 4.8% FRAUD RATE</span>
    </div>`,
    network: `<div class="fb">
      <div class="fb-panel"><span class="fb-head">TOP-N EXPOSURE</span><div class="fb-strip"><i></i><i></i><i></i><i></i><i></i></div><span class="fb-foot">ONE CLUSTER DOMINATES</span></div>
      <span class="fb-arrow"></span>
      <div class="fb-panel"><span class="fb-head">FAIRNESS-AWARE RANKING</span><div class="fb-strip spread"><i></i><i></i><i></i><i></i><i></i></div><span class="fb-foot">EXPOSURE SPREAD ACROSS CLUSTERS</span></div>
    </div>`,
    mastery: `<div class="mastery-chart"><span class="mastery-axis-x"></span><span class="mastery-axis-y"></span><span class="mastery-curve"></span><i class="mastery-point"></i><i class="mastery-point"></i><i class="mastery-point"></i><span class="mastery-label">POSTERIOR</span><span class="mastery-label">MASTERY</span></div>`,
    regression: `<div class="r2">
      <div class="r2-plot">
        <div class="r2-col"><i class="r2-bar" style="--v:0"></i><span class="r2-val">0.000</span></div>
        <div class="r2-col"><i class="r2-bar" style="--v:.94"></i><span class="r2-val">0.576</span></div>
        <div class="r2-col"><i class="r2-bar" style="--v:.95"></i><span class="r2-val">0.582</span></div>
        <div class="r2-col"><i class="r2-bar" style="--v:.95"></i><span class="r2-val">0.584</span></div>
        <div class="r2-col"><i class="r2-bar" style="--v:.95"></i><span class="r2-val">0.584</span></div>
        <div class="r2-col"><i class="r2-bar full" style="--v:1"></i><span class="r2-val">0.612</span></div>
      </div>
      <span class="r2-foot">MODEL R&sup2; &middot; DS1 n = 751</span>
    </div>`,
    audit: `<div class="ax">
      <div class="ax-row"><span class="ax-step">CAPTURE FLOWS</span><i>&rarr;</i><span class="ax-step">CLASSIFY DARK PATTERNS</span><i>&rarr;</i><span class="ax-step">SCORE SEVERITY</span></div>
      <div class="ax-meta"><span>DATA COLLECTION PRACTICES</span><span>NLP CLASSIFICATION</span><span>FTC / EU DSA CATEGORIES</span><span>BENCHMARKED</span></div>
    </div>`,
    schema: `<div class="schema-diagram"><div class="schema-table"><strong>USERS</strong><span class="schema-line"></span><span class="schema-line"></span><span class="schema-line"></span></div><div class="schema-table"><strong>ORDERS</strong><span class="schema-line"></span><span class="schema-line"></span><span class="schema-line"></span></div><div class="schema-table"><strong>ITEMS</strong><span class="schema-line"></span><span class="schema-line"></span><span class="schema-line"></span></div><span class="schema-connector"></span><span class="schema-arrow">SQL DDL ↗</span></div>`,
    orbit: `<div class="orbit-system"><span class="orbit-ring"></span><span class="orbit-ring"></span><span class="orbit-ring"></span><span class="orbit-core"></span><i class="orbit-moon"></i></div>`,
    cosmos: `<div class="orbit-system"><span class="orbit-ring"></span><span class="orbit-ring"></span><span class="orbit-ring"></span><span class="orbit-core"></span><i class="orbit-moon"></i></div>`,
    statistics: `<div class="stat-grid"></div><span class="stat-wave"></span>`,
    spectrum: `<div class="sp">
      <div class="sp-side"><span class="sp-wave noisy"></span><span class="sp-cap">NOISY INPUT</span></div>
      <span class="sp-mid">ENHANCE</span>
      <div class="sp-side"><span class="sp-wave clean"></span><span class="sp-cap">ENHANCED OUTPUT</span></div>
    </div>`,
    methods: `<div class="method-lines"><span></span><span></span><span></span><span></span></div>`,
    equations: `<div class="method-lines"><span></span><span></span><span></span><span></span></div>`,
    field: `<div class="ss">
      <div class="ss-track"><span class="ss-tick"></span><span class="ss-tick"></span><span class="ss-tick"></span><span class="ss-tick cut"></span><span class="ss-tick"></span><span class="ss-tick"></span><span class="ss-tick"></span><span class="ss-tick"></span><span class="ss-tick"></span>
        <span class="ss-seg first"></span><span class="ss-seg second"></span>
      </div>
      <div class="ss-legend"><span>FRAMES</span><span>SCENE CUT</span><span>SEGMENTS</span></div>
      <span class="ss-foot">CLIP LABELS &rarr; SUMMARY</span>
    </div>`,
    nfl: `<div class="wf">
      <div class="wf-feats"><span>TOTAL YARDS</span><span>TURNOVERS</span><span>POSSESSION</span><span>PENALTIES</span><span>TEMPERATURE</span><span>ROOF / SNOW</span></div>
      <span class="wf-arrow"></span>
      <div class="wf-out">WIN<br>PROBABILITY</div>
    </div>`
  };

  const escapeHTML = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const visualMarkup = (project) => {
    const generatedVisual = visualTemplates[project.visual] || visualTemplates.methods;
    const image = project.image
      ? `<img class="project-image" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || `${project.name} project screenshot`)}" loading="lazy">`
      : "";
    return `<div class="generated-visual" aria-hidden="true">${generatedVisual}</div>${image}`;
  };

  const metricMarkup = (project) => {
    if (!project.metric) return "";
    return `<div class="project-metric"><strong>${escapeHTML(project.metric.value)}</strong><span>${escapeHTML(project.metric.label)}</span></div>`;
  };

  const tagsMarkup = (project, limit = project.tags.length) =>
    `<div class="project-tags">${project.tags
      .slice(0, limit)
      .map((tag) => `<span>${escapeHTML(tag)}</span>`)
      .join("")}</div>`;

  const projectActions = (project, includeDetails = true) => {
    const github = project.github
      ? `<a class="project-link" href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>`
      : "";
    const live = project.liveUrl
      ? `<a class="project-link" href="${escapeHTML(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live site <span aria-hidden="true">↗</span></a>`
      : "";
    const details = includeDetails
      ? `<button class="detail-button" type="button" data-project-id="${escapeHTML(project.id)}">Details <span aria-hidden="true">+</span></button>`
      : "";
    return `${github}${live}${details}`;
  };

  const featuredCard = (project, index) => `
    <article class="project-card project-card--${escapeHTML(project.id)}${index === 0 ? " project-card--flagship" : ""} reveal" data-reveal data-project-id="${escapeHTML(project.id)}">
      <div class="project-content">
        <span class="project-index">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        ${project.badge ? `<span class="project-badge">${escapeHTML(project.badge)}</span>` : ""}
        <h3>${escapeHTML(project.name)}</h3>
        <p class="project-category">${escapeHTML(project.category)}</p>
        <p class="project-description">${escapeHTML(project.description)}</p>
        ${metricMarkup(project)}
        <div class="project-actions">${projectActions(project)}</div>
      </div>
      <div class="project-visual visual-${escapeHTML(project.visual)}" aria-hidden="true">
        <span class="visual-code">${escapeHTML(project.shortName.toUpperCase())} / SYSTEM MAP</span>
        ${visualMarkup(project)}
        <span class="visual-metric">${project.metric ? `<b>${escapeHTML(project.metric.value)}</b> ${escapeHTML(project.metric.label)}` : "MODEL → EVIDENCE"}</span>
      </div>
    </article>`;

  const explorerCard = (project) => `
    <article class="explorer-card reveal" data-project-id="${escapeHTML(project.id)}" data-search="${escapeHTML([project.name, project.category, project.description, ...project.tags].join(" ").toLowerCase())}">
      <div class="card-visual visual-${escapeHTML(project.visual)}" aria-hidden="true">
        <span class="visual-code">${escapeHTML(project.shortName.toUpperCase())}</span>
        ${visualMarkup(project)}
        <span class="visual-metric">${project.metric ? `<b>${escapeHTML(project.metric.value)}</b> ${escapeHTML(project.metric.label)}` : "OPEN DETAILS ↗"}</span>
      </div>
      <div class="explorer-card-content">
        <span class="card-category">${escapeHTML(project.category)}</span>
        <h3>${escapeHTML(project.name)}</h3>
        <p class="card-description">${escapeHTML(project.description)}</p>
        ${tagsMarkup(project, 4)}
        <div class="card-footer">
          ${projectActions(project)}
          ${project.externalRepository ? '<span class="external-note">external</span>' : ""}
        </div>
      </div>
    </article>`;

  const renderFeatured = () => {
    const container = document.querySelector("#featured-projects");
    if (container) container.innerHTML = featuredProjects.map(featuredCard).join("");
  };

  const renderExplorer = () => {
    if (projectGrid) projectGrid.innerHTML = secondaryProjects.map(explorerCard).join("");
  };

  const sectionMarkup = (title, content) => {
    if (!title || !content) return "";
    const body = Array.isArray(content)
      ? `<ul>${content.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
      : `<p>${escapeHTML(content)}</p>`;
    return `<section class="modal-section"><h3>${escapeHTML(title)}</h3><div>${body}</div></section>`;
  };

  const getProjectById = (projectId) => projects.find((item) => item.id === projectId);

  const openProject = (projectId, trigger) => {
    const project = getProjectById(projectId);
    if (!project || !modal || !modalContent) return;
    const details = project.details || {};
    const sections = [
      sectionMarkup("PROBLEM", details.problem),
      sectionMarkup("APPROACH", details.approach),
      sectionMarkup("TECHNOLOGY", details.technology),
      sectionMarkup("RESULTS", details.results),
      sectionMarkup("TAKEAWAY", details.takeaway)
    ].join("");

    modalContent.innerHTML = `
      <p class="modal-category">${escapeHTML(project.category)}</p>
      <h2 id="modal-title">${escapeHTML(project.name)}</h2>
      <p class="modal-description">${escapeHTML(project.description)}</p>
      ${metricMarkup(project)}
      <div class="modal-sections">${sections}</div>
      <div class="modal-actions">${projectActions(project, false)}</div>`;

    modal.setAttribute("aria-label", `${project.name} details`);
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    document.body.style.overflow = "hidden";
    if (trigger) modal._returnFocus = trigger;
    modalClose?.focus();
  };

  const closeProject = () => {
    if (!modal) return;
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  };

  const applyFilters = () => {
    if (!projectGrid) return;
    const query = (searchInput?.value || "").trim().toLowerCase();
    const activeFilter = filterButtons.find((button) => button.classList.contains("is-active"))?.dataset.filter || "all";
    let visibleCount = 0;

    projectGrid.querySelectorAll(".explorer-card").forEach((card) => {
      const project = projects.find((item) => item.id === card.dataset.projectId);
      const categoryMatch = activeFilter === "all" || Boolean(project?.categories.includes(activeFilter));
      const searchMatch = !query || card.dataset.search.includes(query);
      const visible = Boolean(categoryMatch && searchMatch);
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (resultStatus) {
      const label = visibleCount === 1 ? "project" : "projects";
      resultStatus.textContent = `${String(visibleCount).padStart(2, "0")} ${label} in view`;
    }
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  };

  const closeMobileNavigation = () => {
    if (!navToggle || !navigation) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  const openProjectFromEvent = (event) => {
    const detailButton = event.target.closest("[data-project-id]");
    if (!detailButton || detailButton.tagName !== "BUTTON") return;
    openProject(detailButton.dataset.projectId, detailButton);
  };

  const renderFoundations = () => {
    const container = document.querySelector("#foundation-projects");
    if (!container) return;
    container.innerHTML = foundationProjects.map((project) => `
      <article class="foundation-row reveal" data-project-id="${escapeHTML(project.id)}">
        <div class="foundation-index">${String(foundationProjects.indexOf(project) + 1).padStart(2, "0")}</div>
        <div class="foundation-copy"><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p></div>
        <div class="foundation-meta">${project.tags.slice(0, 3).map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
        <div class="foundation-actions">
          ${project.github ? `<a class="project-link" href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>` : ""}
          <button class="detail-button" type="button" data-project-id="${escapeHTML(project.id)}">Details <span aria-hidden="true">+</span></button>
        </div>
      </article>`).join("");
  };

  const setupNavigation = () => {
    let lastFocusedTrigger = null;
    navToggle?.addEventListener("click", () => {
      const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
      if (willOpen) lastFocusedTrigger = document.activeElement;
      navToggle.setAttribute("aria-expanded", String(willOpen));
      navToggle.setAttribute("aria-label", willOpen ? "Close navigation menu" : "Open navigation menu");
      navigation?.classList.toggle("is-open", willOpen);
      document.body.style.overflow = willOpen ? "hidden" : "";
      if (willOpen) navigation?.querySelector("a")?.focus();
    });

    navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileNavigation));

    // The mobile panel no longer covers the page, so a tap outside dismisses it.
    document.addEventListener("click", (event) => {
      if (!navigation?.classList.contains("is-open")) return;
      if (document.querySelector("dialog[open]")) return;
      if (navigation.contains(event.target) || navToggle?.contains(event.target)) return;
      closeMobileNavigation();
      (lastFocusedTrigger || navToggle)?.focus();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation?.classList.contains("is-open")) {
        closeMobileNavigation();
        (lastFocusedTrigger || navToggle)?.focus();
      }
      if (event.key === "Tab" && navigation?.classList.contains("is-open")) {
        const focusable = [navToggle, ...navigation.querySelectorAll("a")].filter((element) => !element.hasAttribute("disabled"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const navLinks = [...document.querySelectorAll(".primary-nav a[href^='#']")];
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);
    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
          });
        },
        { rootMargin: "-35% 0px -58%", threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  };

  const setupModal = () => {
    document.addEventListener("click", openProjectFromEvent);
    modalClose?.addEventListener("click", closeProject);
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) closeProject();
    });
    modal?.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (modal._returnFocus instanceof HTMLElement) modal._returnFocus.focus();
    });
  };

  const openProfile = () => {
    if (!profileModal || !profileFigure) return;
    profileFigure.innerHTML = PROFILE_IMAGE
      ? `<img class="profile-photo" src="${escapeHTML(PROFILE_IMAGE)}" alt="Aayush Bharadwaj">`
      : profileFallback;
    profileReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : profileTrigger;
    if (typeof profileModal.showModal === "function") {
      profileModal.showModal();
    } else {
      profileModal.setAttribute("open", "");
    }
    document.body.style.overflow = "hidden";
    profileClose?.focus();
  };

  const closeProfile = () => {
    if (!profileModal) return;
    if (typeof profileModal.close === "function") profileModal.close();
    else profileModal.removeAttribute("open");
  };

  const setupProfile = () => {
    const brandPhoto = document.querySelector(".brand-photo");
    brandPhoto?.addEventListener("error", () => {
      const monogram = document.createElement("span");
      monogram.setAttribute("aria-hidden", "true");
      monogram.textContent = "AB";
      brandPhoto.replaceWith(monogram);
    });
    profileTrigger?.addEventListener("click", openProfile);
    profileClose?.addEventListener("click", closeProfile);
    profileModal?.addEventListener("click", (event) => {
      if (event.target === profileModal) closeProfile();
    });
    profileModal?.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeProfile();
    });
    profileFigure?.addEventListener(
      "error",
      (event) => {
        if (event.target.classList.contains("profile-photo")) profileFigure.innerHTML = profileFallback;
      },
      true
    );
    profileModal?.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (profileReturnFocus instanceof HTMLElement) profileReturnFocus.focus();
      profileReturnFocus = null;
    });
  };

  const handleImageError = (event) => {
    const image = event.target;
    const host = image.closest(".project-visual, .card-visual");
    if (!host) return;
    image.remove();
    host.classList.add("image-fallback");
    host.querySelector(".generated-visual")?.removeAttribute("aria-hidden");
  };

  const showProjectFallback = (projectId) => {
    const card = document.querySelector(`.explorer-card[data-project-id="${CSS.escape(projectId)}"]`);
    const project = projects.find((item) => item.id === projectId);
    if (!card || !project) return;
    const host = card.querySelector(".card-visual");
    if (!host) return;
    host.classList.add("image-fallback");
    host.querySelector(".generated-visual")?.removeAttribute("aria-hidden");
  };

  const setupImages = () => {
    document.addEventListener(
      "error",
      (event) => {
        handleImageError(event);
        const image = event.target;
        if (image instanceof HTMLImageElement) {
          const card = image.closest(".explorer-card");
          if (card?.dataset.projectId) showProjectFallback(card.dataset.projectId);
        }
      },
      true
    );
  };

  const setupReveal = () => {
    const items = document.querySelectorAll("[data-reveal], .reveal");
    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );
    items.forEach((item) => observer.observe(item));
  };

  renderFeatured();
  renderExplorer();
  renderFoundations();
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilters();
    });
  });
  searchInput?.addEventListener("input", applyFilters);
  applyFilters();
  setupNavigation();
  setupModal();
  setupProfile();
  setupImages();
  setupReveal();

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
