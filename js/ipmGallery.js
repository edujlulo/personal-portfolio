const screenshots = [
  {
    src: "images/ipm/01-active-enrolments.webp",
    title: "Active Enrolments",
    description: "A centralised view of learner enrolments, allowing staff to track enrolment status, academic years, programmes and learning aims.",
    alt: "Power Apps grid of active enrolments with learner names, statuses, academic years and learning aims.",
  },
  {
    src: "images/ipm/02-applicant-management.webp",
    title: "Applicant Management",
    description: "Manage applicant details, course preferences, communication history and appointments through a model-driven Power Apps interface.",
    alt: "Applicant form showing the application status and contact details, with tabs for pre-screening, contact logs and appointments.",
  },
  {
    src: "images/ipm/03-enrolment-management.webp",
    title: "Enrolment Management",
    description: "Manage enrolment records, eligibility evidence and programme information using related Dataverse tables and dynamic forms.",
    alt: "Enrolment form linking a learner to a programme, academic year and evidence of eligibility.",
  },
  {
    src: "images/ipm/04-individual-learning-plans.webp",
    title: "Individual Learning Plans",
    description: "Track learning objectives, attendance, progress and completion status for each learner across multiple learning aims.",
    alt: "Individual learning plan showing a completed learning aim, agreed dates, attendance and progress notes.",
  },
  {
    src: "images/ipm/05-workflow-automation.webp",
    title: "Workflow Automation",
    description: "A Power Automate workflow demonstrating conditional logic, Dataverse queries and automated document generation.",
    alt: "Power Automate flow from a Dataverse record change through enrolment checks to the selection of learning aims.",
  },
  {
    src: "images/ipm/06-sharepoint-integration.webp",
    title: "SharePoint Integration",
    description: "Automatically organise learner documents into dedicated SharePoint folders, structured by academic year, programme and learner.",
    alt: "SharePoint document library listing individual learner folders within the 2026–27 programme folder.",
  },
  {
    src: "images/ipm/07-automated-pdf-generation.webp",
    title: "Automated PDF Generation",
    description: "Generate enrolment forms automatically from Dataverse records using Power Automate and Word templates.",
    alt: "First page of a generated enrolment form with programme information, personal details and residency evidence.",
  },
];

function enableSwipe(surface, navigate) {
  let start;
  function horizontalDistance(touch) {
    if (!start || window.visualViewport?.scale > 1 ||
        surface.scrollWidth > surface.clientWidth) return 0;

    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    return Math.abs(dx) > Math.abs(dy) * 1.5 ? dx : 0;
  }

  surface.addEventListener("touchstart", (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  surface.addEventListener("touchcancel", () => { start = null; });
  surface.addEventListener("touchmove", (event) => {
    // Keep a horizontal flick from starting inertial scrolling.
    if (event.cancelable && Math.abs(horizontalDistance(event.touches[0])) > 10) {
      event.preventDefault();
    }
  }, { passive: false });
  surface.addEventListener("touchend", (event) => {
    const dx = horizontalDistance(event.changedTouches[0]);
    start = null;
    if (Math.abs(dx) < 40) return;

    // Suppress the synthetic tap only once a horizontal swipe is complete.
    if (event.cancelable) event.preventDefault();
    navigate(dx < 0 ? 1 : -1);
  }, { passive: false });
}

function setupZoom(dialog) {
  const button = dialog.querySelector("[data-zoom]");
  const stage = dialog.querySelector(".ipm-stage");
  const image = stage.querySelector("img");

  function reset() {
    button.setAttribute("aria-pressed", "false");
    button.title = "View at original size";
    button.disabled = !image.naturalWidth ||
      (image.naturalWidth <= stage.clientWidth && image.naturalHeight <= stage.clientHeight);
  }

  function toggle(event) {
    if (button.disabled) return;
    if (button.getAttribute("aria-pressed") === "true") return reset();

    // Centre the part of the screenshot the visitor selected.
    const x = event.target === image ? event.offsetX / image.width : 0.5;
    const y = event.target === image ? event.offsetY / image.height : 0.5;
    button.setAttribute("aria-pressed", "true");
    button.title = "Fit screenshot to window";
    stage.scrollLeft = image.width * x - stage.clientWidth / 2;
    stage.scrollTop = image.height * y - stage.clientHeight / 2;
  }

  button.addEventListener("click", toggle);
  image.addEventListener("click", toggle);
  image.addEventListener("load", reset);
  image.addEventListener("error", reset);
  window.addEventListener("resize", reset);
  return reset;
}

export function initIpmGallery(article) {
  const gallery = article.querySelector("#ipm-gallery");
  if (!gallery || gallery.dataset.initialised) return;
  gallery.dataset.initialised = "true";

  const dialog = gallery.querySelector("dialog");
  const preview = gallery.querySelector(".ipm-preview");
  const stage = dialog.querySelector(".ipm-stage");
  const resetZoom = setupZoom(dialog);
  const dots = gallery.querySelector("[data-dots]");
  const titles = gallery.querySelector("[data-titles]");
  const descriptions = gallery.querySelector("[data-descriptions]");
  const total = screenshots.length;
  const wrap = (index) => (index + total) % total;
  let current = 0;
  let trigger;

  for (const [index, slide] of screenshots.entries()) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show screenshot ${index + 1} of ${total}: ${slide.title}`);
    dot.addEventListener("click", () => select(index));
    dots.append(dot);

    // Overlap the captions so the longest one reserves space at every width.
    const title = document.createElement("h4");
    const description = document.createElement("p");
    title.className = description.className = "col-start-1 row-start-1";
    title.textContent = slide.title;
    description.textContent = slide.description;
    titles.append(title);
    descriptions.append(description);
  }

  for (const img of gallery.querySelectorAll("img")) {
    const error = img.nextElementSibling;
    img.addEventListener("error", () => {
      img.hidden = true;
      error.hidden = false;
    });
    img.addEventListener("load", () => {
      img.hidden = false;
      error.hidden = true;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        img.animate({ opacity: [0.45, 1] }, { duration: 220, easing: "ease-out" });
      }
    });
  }

  function render(view) {
    const slide = screenshots[current];
    const img = view.querySelector("img");
    img.alt = slide.alt;
    img.src = slide.src;
    view.querySelector("[data-counter]").textContent = `${current + 1} / ${total}`;
    view.querySelector("[data-status]").textContent =
      `Screenshot ${current + 1} of ${total}. ${slide.title}.`;
  }

  function renderPreview() {
    render(gallery);
    preview.setAttribute("aria-label", `Enlarge screenshot: ${screenshots[current].title}`);
    for (let i = 0; i < total; i++) {
      dots.children[i].setAttribute("aria-current", String(i === current));
      titles.children[i].classList.toggle("invisible", i !== current);
      descriptions.children[i].classList.toggle("invisible", i !== current);
    }
  }

  function renderDialog() {
    resetZoom();
    render(dialog);
    dialog.querySelector("[data-title]").textContent = screenshots[current].title;
    dialog.querySelector("[data-description]").textContent = screenshots[current].description;
  }

  function preloadNeighbours() {
    if (navigator.connection?.saveData) return;
    for (const step of [-1, 1]) {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = screenshots[wrap(current + step)].src;
    }
  }

  function select(index) {
    current = wrap(index);
    renderPreview();
    if (dialog.open) renderDialog();
    preloadNeighbours();
  }

  function navigate(step) {
    select(current + step);
  }

  for (const button of gallery.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => navigate(Number(button.dataset.step)));
  }

  for (const button of gallery.querySelectorAll("[data-expand]")) {
    button.addEventListener("click", () => {
      trigger = button;
      dialog.classList.toggle("ipm-has-scrollbar", innerWidth > document.documentElement.clientWidth);
      dialog.showModal();
      renderDialog();
      preloadNeighbours();
    });
  }

  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === stage) dialog.close();
  });
  dialog.addEventListener("close", () => trigger.focus({ preventScroll: true }));

  gallery.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
    if (dialog.open && event.key === "Tab") {
      const first = dialog.querySelector("[data-close]");
      const last = dialog.querySelector('[data-step="1"]');
      if (event.shiftKey && event.target === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && event.target === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  enableSwipe(preview, navigate);
  enableSwipe(stage, navigate);
  renderPreview();
}
