(() => {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS
    : [];
  const flagshipOrder = ["evaluation-layer", "logiq", "csci-5612-exoplanets", "beyond-the-grid"];
  const orderedProjects = [
    ...flagshipOrder.map((id) => projects.find((project) => project.id === id)).filter(Boolean),
    ...projects.filter((project) => !flagshipOrder.includes(project.id))
  ];
  const grid = document.querySelector("#project-grid");
  const search = document.querySelector("#project-search");
  const clearSearch = document.querySelector("#search-clear");
  const filterButtons = [...document.querySelectorAll(".filter-button")];
  const resultsStatus = document.querySelector("#project-results-status");
  const emptyState = document.querySelector("#project-empty");
  const heroProjectCount = document.querySelector("#hero-project-count");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#project-detail-content");
  const dialogClose = document.querySelector(".dialog-close");
  const imageViewer = document.querySelector("#image-viewer");
  const imageViewerTitle = document.querySelector("#image-viewer-title");
  const imageViewerProject = document.querySelector("#image-viewer-project");
  const imageViewerCount = document.querySelector("#image-viewer-count");
  const imageViewerImage = document.querySelector("#image-viewer-image");
  const imageViewerCaption = document.querySelector("#image-viewer-caption");
  const imageViewerThumbnails = document.querySelector("#image-viewer-thumbnails");
  const imageViewerOriginal = document.querySelector("#image-viewer-original");
  const imageViewerClose = document.querySelector(".image-viewer-close");
  const imageViewerPrevious = document.querySelector("#image-viewer-previous");
  const imageViewerNext = document.querySelector("#image-viewer-next");
  const imageViewerStage = document.querySelector("#image-viewer-stage");
  let returnFocus = null;
  let galleryReturnFocus = null;
  let activeGalleryProject = null;
  let activeGalleryIndex = 0;
  let touchStartX = null;

  const escapeHTML = (value = "") => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const tagsMarkup = (tags = [], limit = 4) => tags.length
    ? `<ul class="project-tags" aria-label="Methods and technologies">${tags.slice(0, limit).map((tag) => `<li>${escapeHTML(tag)}</li>`).join("")}</ul>`
    : "";

  const statsMarkup = (stats = [], compact = false) => stats.length
    ? `<div class="project-stats${compact ? " project-stats--compact" : ""}">${stats.map((item) => `<div class="project-stat"><strong>${escapeHTML(item.value)}</strong><span>${escapeHTML(item.label)}</span></div>`).join("")}</div>`
    : "";

  const visualMarkup = (visual) => {
    if (!visual) return `<div class="project-visual-fallback" aria-hidden="true"><span>PROJECT / EVIDENCE</span></div>`;
    if (Array.isArray(visual.matrix)) {
      return `<div class="project-visual-matrix" aria-hidden="true">
        <span class="concept-label">${escapeHTML(visual.label || "RESULTS MATRIX")}</span>
        <div class="benchmark-matrix">
          <span></span><b>Expected pass</b><b>Expected fail</b>
          ${visual.matrix.map((row) => `<strong>${escapeHTML(row.row)}</strong><span>${escapeHTML(row.expectedPass)}</span><span>${escapeHTML(row.expectedFail)}</span>`).join("")}
        </div>
        <span class="concept-foot">${escapeHTML(visual.footer || "BENCHMARK CASES")}</span>
      </div>`;
    }
    const steps = Array.isArray(visual.steps) ? visual.steps : [];
    return `<div class="project-visual-concept" aria-hidden="true">
      <span class="concept-label">${escapeHTML(visual.label || "PROJECT OVERVIEW")}</span>
      <div class="concept-track">${steps.map((step, index) => `<span class="concept-step"><b>${String(index + 1).padStart(2, "0")}</b>${escapeHTML(step)}</span>`).join('<span class="concept-arrow ico ico-right"></span>')}</div>
      <span class="concept-foot">ILLUSTRATIVE PROCESS OVERVIEW</span>
    </div>`;
  };

  const cardImageMarkup = (project) => {
    const image = project.images?.[0];
    if (!image) return visualMarkup(project.visual);
    return `<figure class="project-card-media">
      <button class="project-image-trigger" type="button" data-gallery-project="${escapeHTML(project.id)}" data-gallery-index="0" aria-haspopup="dialog" aria-controls="image-viewer" aria-label="Open ${escapeHTML(project.title)} image gallery, image 1 of ${project.images.length}">
        <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}" loading="lazy" decoding="async">
      </button>
      <figcaption>${escapeHTML(image.caption || "Project visual")}</figcaption>
    </figure>`;
  };

  const linksMarkup = (links = [], className = "project-links") => links.length
    ? `<div class="${className}">${links.map((link) => `<a href="${escapeHTML(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)} <span class="ico ico-out" aria-hidden="true"></span></a>`).join("")}</div>`
    : `<p class="link-status">No public repository or live demo was available to link.</p>`;

  const cardMarkup = (project, index) => `
    <article class="project-card${project.featured ? " project-card--featured" : ""}${project.flagship ? " project-card--flagship" : ""}" data-project-id="${escapeHTML(project.id)}">
      ${cardImageMarkup(project)}
      <div class="project-card-content">
        <div class="project-card-top"><span class="project-index">PROJECT / ${String(index + 1).padStart(2, "0")}</span>${project.flagship ? '<span class="project-flagship-label">FLAGSHIP</span>' : ""}<span class="project-context">${escapeHTML(project.context)}</span></div>
        <p class="project-discipline">${escapeHTML(project.discipline)}</p>
        <h3>${escapeHTML(project.title)}</h3>
        <p class="project-summary">${escapeHTML(project.summary)}</p>
        ${statsMarkup(project.stats, true)}
        ${tagsMarkup(project.methods)}
        <div class="project-card-actions">
          <button class="details-button" type="button" data-project-id="${escapeHTML(project.id)}" aria-haspopup="dialog" aria-controls="project-dialog">Project details <span class="ico ico-out" aria-hidden="true"></span></button>
          ${project.links?.length ? `<a class="source-link" href="${escapeHTML(project.links[0].href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.links[0].label)} <span class="ico ico-out" aria-hidden="true"></span></a>` : ""}
        </div>
      </div>
    </article>`;

  const detailImageMarkup = (project, image, index) => `<figure class="detail-figure">
    <button class="project-image-trigger" type="button" data-gallery-project="${escapeHTML(project.id)}" data-gallery-index="${index}" aria-haspopup="dialog" aria-controls="image-viewer" aria-label="Open ${escapeHTML(project.title)} image gallery, image ${index + 1} of ${project.images.length}">
      <img src="${escapeHTML(image.src)}" alt="${escapeHTML(image.alt)}" loading="lazy" decoding="async">
    </button>
    ${image.caption ? `<figcaption>${escapeHTML(image.caption)}</figcaption>` : ""}
  </figure>`;

  const detailMarkup = (project, index) => `
    <header class="detail-header">
      <p class="detail-kicker">PROJECT / ${String(index + 1).padStart(2, "0")} <span aria-hidden="true">·</span> ${escapeHTML(project.context)}</p>
      <p class="project-discipline">${escapeHTML(project.discipline)}</p>
      <h2 id="project-dialog-title">${escapeHTML(project.title)}</h2>
      <p class="detail-lede">${escapeHTML(project.summary)}</p>
      ${statsMarkup(project.stats)}
      ${tagsMarkup(project.methods, project.methods?.length || 0)}
    </header>
    ${project.images?.length ? `<div class="detail-gallery">${project.images.map((image, imageIndex) => detailImageMarkup(project, image, imageIndex)).join("")}</div>` : ""}
    ${!project.images?.length && project.visual ? `<div class="detail-project-visual">${visualMarkup(project.visual)}</div>` : ""}
    <section class="detail-section"><h3>Contribution &amp; context</h3><p>${escapeHTML(project.contribution)}</p></section>
    <div class="detail-sections">${(project.sections || []).map((section) => `<section class="detail-section"><h3>${escapeHTML(section.heading)}</h3><p>${escapeHTML(section.body)}</p></section>`).join("")}</div>
    ${project.sourceNote ? `<aside class="source-note"><span>Source note</span><p>${escapeHTML(project.sourceNote)}</p></aside>` : ""}
    <footer class="detail-footer">${linksMarkup(project.links || [], "detail-links")}</footer>`;

  const closeDialog = () => {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  };

  const renderGalleryImage = (index) => {
    if (!activeGalleryProject?.images?.length) return;
    const count = activeGalleryProject.images.length;
    activeGalleryIndex = (index + count) % count;
    const image = activeGalleryProject.images[activeGalleryIndex];
    imageViewerImage.src = image.src;
    imageViewerImage.alt = image.alt;
    imageViewerImage.classList.remove("is-entering");
    void imageViewerImage.offsetWidth;
    imageViewerImage.classList.add("is-entering");
    imageViewerCaption.textContent = image.caption || "Project visual";
    imageViewerCount.textContent = `Image ${activeGalleryIndex + 1} of ${count}`;
    imageViewerOriginal.href = image.src;
    imageViewerOriginal.hidden = false;
    imageViewerPrevious.disabled = count < 2;
    imageViewerNext.disabled = count < 2;

    imageViewerThumbnails.querySelectorAll(".image-viewer-thumb").forEach((button) => {
      const selected = Number(button.dataset.imageIndex) === activeGalleryIndex;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  };

  const openImageGallery = (projectId, imageIndex, trigger) => {
    const project = projects.find((entry) => entry.id === projectId);
    if (!project?.images?.length || !imageViewer) return;
    activeGalleryProject = project;
    galleryReturnFocus = trigger || document.activeElement;
    imageViewerTitle.textContent = project.title;
    imageViewerProject.textContent = `${project.discipline} · ${project.context}`;
    imageViewerThumbnails.hidden = project.images.length < 2;
    imageViewerThumbnails.innerHTML = project.images.map((image, index) => `
      <button class="image-viewer-thumb" type="button" data-image-index="${index}" aria-pressed="false" aria-label="Show image ${index + 1}: ${escapeHTML(image.caption || project.title)}">
        <img src="${escapeHTML(image.src)}" alt="" loading="lazy" decoding="async">
        <span>${String(index + 1).padStart(2, "0")}</span>
      </button>`).join("");
    renderGalleryImage(Number(imageIndex) || 0);
    if (typeof imageViewer.showModal === "function") imageViewer.showModal();
    else imageViewer.setAttribute("open", "");
    imageViewerClose?.focus();
  };

  const closeImageGallery = () => {
    if (!imageViewer) return;
    if (typeof imageViewer.close === "function") imageViewer.close();
    else {
      imageViewer.removeAttribute("open");
      imageViewer.dispatchEvent(new Event("close"));
    }
  };

  const searchText = (project) => [
    project.title,
    project.context,
    project.discipline,
    project.summary,
    project.contribution,
    ...(project.categories || []),
    ...(project.contexts || []),
    ...(project.methods || []),
    ...(project.stats || []).flatMap((item) => [item.value, item.label]),
    ...(project.images || []).flatMap((image) => [image.alt, image.caption]),
    ...(project.links || []).map((link) => link.label),
    ...(project.sections || []).flatMap((section) => [section.heading, section.body]),
    project.sourceNote
  ].filter(Boolean).join(" ").toLowerCase();

  const renderProjects = () => {
    if (!grid) return;
    if (heroProjectCount) heroProjectCount.textContent = String(projects.length);
    grid.innerHTML = orderedProjects.map(cardMarkup).join("");
    applyFilters();
  };

  const applyFilters = () => {
    if (!grid) return;
    const query = (search?.value || "").trim().toLowerCase();
    const activeFilter = filterButtons.find((button) => button.classList.contains("is-active"))?.dataset.filter || "all";
    let visibleCount = 0;

    grid.querySelectorAll(".project-card").forEach((card) => {
      const project = orderedProjects.find((entry) => entry.id === card.dataset.projectId);
      const filterMatch = activeFilter === "all" || Boolean(
        project?.categories?.includes(activeFilter)
        || project?.contexts?.includes(activeFilter)
        || (activeFilter === "team-coursework" && (project?.contexts?.includes("team") || project?.contexts?.includes("coursework")))
      );
      const queryMatch = !query || searchText(project || {}).includes(query);
      const visible = filterMatch && queryMatch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (resultsStatus) {
      resultsStatus.textContent = query || activeFilter !== "all"
        ? `Showing ${visibleCount} of ${orderedProjects.length} projects`
        : `${orderedProjects.length} projects · all entries shown`;
    }
    if (emptyState) emptyState.hidden = visibleCount !== 0;
    if (clearSearch) clearSearch.hidden = !query;
  };

  // Previous and next follow the cards currently shown in the grid.
  const stepMarkup = (projectId) => {
    const ids = [...grid.querySelectorAll(".project-card:not([hidden])")].map((card) => card.dataset.projectId);
    const at = ids.indexOf(projectId);
    if (at < 0 || ids.length < 2) return "";
    const button = (offset, label) => {
      const target = orderedProjects.find((entry) => entry.id === ids[(at + offset + ids.length) % ids.length]);
      return `<button type="button" class="detail-step" data-step-to="${escapeHTML(target.id)}"><span>${label}</span><strong>${escapeHTML(target.title)}</strong></button>`;
    };
    return `<nav class="detail-steps" aria-label="More projects">${button(-1, "Previous project")}${button(1, "Next project")}</nav>`;
  };

  dialogContent?.addEventListener("click", (event) => {
    const step = event.target.closest("[data-step-to]");
    if (!step) return;
    const index = orderedProjects.findIndex((project) => project.id === step.dataset.stepTo);
    dialogContent.innerHTML = detailMarkup(orderedProjects[index], index) + stepMarkup(step.dataset.stepTo);
    dialog.querySelector(".dialog-inner").scrollTop = 0;
    dialogClose?.focus();
  });

  const openProject = (projectId, trigger) => {
    const index = orderedProjects.findIndex((project) => project.id === projectId);
    const project = orderedProjects[index];
    if (!project || !dialog || !dialogContent) return;
    dialogContent.innerHTML = detailMarkup(project, index) + stepMarkup(projectId);
    returnFocus = trigger || document.activeElement;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    dialog.querySelector(".dialog-inner").scrollTop = 0;
    dialogClose?.focus();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      // Glide cards into their new places where the browser supports it.
      if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyFilters();
        return;
      }
      const cards = [...grid.querySelectorAll(".project-card")];
      cards.forEach((card) => {
        card.classList.remove("reveal", "is-revealed");
        card.style.viewTransitionName = `card-${card.dataset.projectId}`;
      });
      document.startViewTransition(applyFilters).finished.finally(() => {
        cards.forEach((card) => { card.style.viewTransitionName = ""; });
      });
    });
  });

  search?.addEventListener("input", applyFilters);
  clearSearch?.addEventListener("click", () => {
    if (!search) return;
    search.value = "";
    search.focus();
    applyFilters();
  });

  grid?.addEventListener("click", (event) => {
    const button = event.target.closest(".details-button");
    if (button) openProject(button.dataset.projectId, button);
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".project-image-trigger");
    if (trigger) openImageGallery(trigger.dataset.galleryProject, trigger.dataset.galleryIndex, trigger);
  });

  dialogClose?.addEventListener("click", () => {
    closeDialog();
  });
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog?.addEventListener("close", () => {
    if (returnFocus instanceof HTMLElement) returnFocus.focus();
    returnFocus = null;
  });

  imageViewerClose?.addEventListener("click", closeImageGallery);
  imageViewerPrevious?.addEventListener("click", () => renderGalleryImage(activeGalleryIndex - 1));
  imageViewerNext?.addEventListener("click", () => renderGalleryImage(activeGalleryIndex + 1));
  imageViewerThumbnails?.addEventListener("click", (event) => {
    const button = event.target.closest(".image-viewer-thumb");
    if (button) renderGalleryImage(Number(button.dataset.imageIndex));
  });
  imageViewer?.addEventListener("click", (event) => {
    if (event.target === imageViewer) closeImageGallery();
  });
  imageViewer?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && activeGalleryProject?.images?.length > 1) {
      event.preventDefault();
      renderGalleryImage(activeGalleryIndex - 1);
    } else if (event.key === "ArrowRight" && activeGalleryProject?.images?.length > 1) {
      event.preventDefault();
      renderGalleryImage(activeGalleryIndex + 1);
    }
  });
  imageViewerStage?.addEventListener("pointerdown", (event) => {
    touchStartX = event.pointerType === "touch" ? event.clientX : null;
  });
  imageViewerStage?.addEventListener("pointerup", (event) => {
    if (touchStartX === null || !activeGalleryProject?.images?.length) return;
    const distance = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 52 || activeGalleryProject.images.length < 2) return;
    renderGalleryImage(activeGalleryIndex + (distance < 0 ? 1 : -1));
  });
  imageViewerStage?.addEventListener("pointercancel", () => { touchStartX = null; });
  imageViewer?.addEventListener("close", () => {
    if (galleryReturnFocus instanceof HTMLElement && galleryReturnFocus.isConnected && !galleryReturnFocus.closest("[hidden]")) galleryReturnFocus.focus();
    galleryReturnFocus = null;
    activeGalleryProject = null;
    touchStartX = null;
  });

  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;
    if (image === imageViewerImage) imageViewerOriginal.hidden = true;
    if (image.closest(".image-viewer-thumbnails")) {
      image.closest(".image-viewer-thumb")?.classList.add("thumbnail-unavailable");
      image.remove();
      return;
    }
    const figure = image.closest("figure");
    if (!figure) return;
    figure.classList.add("media-unavailable");
    image.remove();
    if (!figure.querySelector(".media-fallback")) {
      const fallback = document.createElement("span");
      fallback.className = "media-fallback";
      fallback.textContent = "Project visual unavailable";
      figure.append(fallback);
    }
  }, true);

  renderProjects();

  const featured = document.querySelector("#featured-list");
  const featuredIds = ["evaluation-layer", "logiq", "csci-5612-exoplanets", "beyond-the-grid", "bubblebreak", "scenescript", "micro-adaptive-study", "will-it-chart", "ghosthunt", "uxposed"];
  if (featured) {
    featured.innerHTML = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean).map((project, index) => `
      <article class="feature-card${index < 4 ? " feature-card--lead" : ""}">
        ${cardImageMarkup(project)}
        <div class="feature-copy">
          <p class="project-discipline">${project.id === "csci-5612-exoplanets" ? "CSCI 5612 · " : ""}${escapeHTML(project.discipline)}</p>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.summary)}</p>
          ${index < 4 ? statsMarkup(project.stats, true) : ""}
          <button class="details-button" type="button" data-project-id="${escapeHTML(project.id)}" aria-haspopup="dialog">Project details <span class="ico ico-out" aria-hidden="true"></span></button>
          ${project.id === "csci-5612-exoplanets" ? linksMarkup(project.links) : ""}
        </div>
      </article>`).join("");
    featured.addEventListener("click", (event) => {
      const button = event.target.closest(".details-button");
      if (button) openProject(button.dataset.projectId, button);
    });
  }
})();
