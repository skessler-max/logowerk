document.documentElement.classList.add("js");

const svgNamespace = "http://www.w3.org/2000/svg";
const createSvgElement = (name, attributes) => {
  const element = document.createElementNS(svgNamespace, name);
  Object.entries(attributes).forEach(([attribute, value]) => element.setAttribute(attribute, value));
  return element;
};

const createMockupIllustration = (type, imageSource, id) => {
  const svg = createSvgElement("svg", {
    viewBox: "0 0 160 110",
    class: "mockup-illustration",
    "aria-hidden": "true",
    focusable: "false"
  });
  const defs = createSvgElement("defs", {});
  const clipId = `mockup-clip-${id}`;
  const clipPath = createSvgElement("clipPath", { id: clipId });
  let imageBounds;

  if (type === "card") {
    clipPath.append(createSvgElement("rect", { x: "28", y: "28", width: "104", height: "54", rx: "4" }));
    svg.append(createSvgElement("rect", { x: "12", y: "17", width: "136", height: "76", rx: "6", fill: "var(--paper)", stroke: "var(--line)", "stroke-width": "1.5" }));
    imageBounds = { x: "28", y: "28", width: "104", height: "54" };
  } else if (type === "profile") {
    clipPath.append(createSvgElement("circle", { cx: "80", cy: "47", r: "32" }));
    svg.append(createSvgElement("circle", { cx: "80", cy: "47", r: "36", fill: "var(--paper)", stroke: "var(--green)", "stroke-width": "1.5" }));
    svg.append(createSvgElement("path", { d: "M55 94h50M63 100h34", fill: "none", stroke: "var(--line)", "stroke-linecap": "round", "stroke-width": "2" }));
    imageBounds = { x: "48", y: "15", width: "64", height: "64" };
  } else if (type === "sign") {
    clipPath.append(createSvgElement("rect", { x: "33", y: "22", width: "94", height: "57", rx: "3" }));
    svg.append(createSvgElement("path", { d: "M47 88V80M113 88V80M39 88h82", fill: "none", stroke: "var(--green)", "stroke-linecap": "round", "stroke-width": "2" }));
    svg.append(createSvgElement("rect", { x: "24", y: "14", width: "112", height: "69", rx: "5", fill: "var(--paper)", stroke: "var(--line)", "stroke-width": "1.5" }));
    imageBounds = { x: "33", y: "20", width: "94", height: "57" };
  } else if (type === "cup") {
    const body = "M48 23h64l-7 70H55z";
    clipPath.append(createSvgElement("path", { d: body }));
    svg.append(createSvgElement("path", { d: "M111 38h10a12 12 0 0 1 0 24h-9", fill: "none", stroke: "var(--green)", "stroke-linecap": "round", "stroke-width": "4" }));
    svg.append(createSvgElement("path", { d: body, fill: "var(--paper)", stroke: "var(--line)", "stroke-width": "1.5" }));
    svg.append(createSvgElement("path", { d: "M58 98h44", fill: "none", stroke: "var(--green)", "stroke-linecap": "round", "stroke-width": "2" }));
    imageBounds = { x: "56", y: "39", width: "48", height: "35" };
  } else {
    const bag = "M36 30h88l9 68H27z";
    clipPath.append(createSvgElement("path", { d: bag }));
    svg.append(createSvgElement("path", { d: "M55 31V17a10 10 0 0 1 20 0v14M85 31V17a10 10 0 0 1 20 0v14", fill: "none", stroke: "var(--green)", "stroke-linecap": "round", "stroke-width": "3" }));
    svg.append(createSvgElement("path", { d: bag, fill: "var(--paper)", stroke: "var(--line)", "stroke-width": "1.5" }));
    imageBounds = { x: "47", y: "44", width: "66", height: "44" };
  }

  defs.append(clipPath);
  svg.append(defs);
  const logo = createConceptLogo(imageSource);
  Object.entries({
    ...imageBounds,
    preserveAspectRatio: type === "card" || type === "sign" ? "xMidYMid slice" : "xMidYMid meet"
  }).forEach(([attribute, value]) => logo.setAttribute(attribute, value));
  const clippedLogo = createSvgElement("g", { "clip-path": `url(#${clipId})` });
  clippedLogo.append(logo);
  svg.append(clippedLogo);
  return svg;
};

let mockupId = 0;
const mockupApplications = [
  { type: "card", label: "Visitenkarte" },
  { type: "profile", label: "Social-Media-Profil" },
  { type: "sign", label: "Schild" },
  { type: "cup", label: "Becher" },
  { type: "tote", label: "Tasche" }
];
const logoDetails = {
  "images/portfolio-morgenrot.svg": {
    colors: ["#D7C6A9", "#C96E55", "#203D32", "#3E4233"],
    font: "Manrope"
  },
  "images/portfolio-nordlicht.svg": {
    colors: ["#D9C9B9", "#5F554D", "#AB9D90"],
    font: "Arial"
  },
  "images/portfolio-feldflora.svg": {
    colors: ["#D3D5C4", "#394439"],
    font: "Georgia"
  },
  "images/portfolio-bergform.svg": {
    colors: ["#D8DDD8", "#293B36", "#C96E55", "#B9C0BB"],
    font: "Arial"
  },
  "images/portfolio-werkraum.svg": {
    colors: ["#D8B8A7", "#45352E", "#C96E55"],
    font: "Arial"
  },
  "images/portfolio-riva.svg": {
    colors: ["#D5E0DC", "#29433E", "#C96E55"],
    font: "Georgia"
  }
};

const logoCompositions = {
  "images/portfolio-morgenrot.svg": {
    type: "horizontal",
    background: "#D7C6A9",
    parts: [
      { crop: [315, 220, 210, 95], target: [55, 267, 210, 95] },
      { crop: [170, 386, 500, 100], target: [300, 265, 500, 100] }
    ]
  },
  "images/portfolio-nordlicht.svg": {
    type: "horizontal",
    background: "#D9C9B9",
    parts: [
      { crop: [250, 185, 340, 250], target: [55, 195, 205, 150] },
      { crop: [220, 480, 400, 70], target: [300, 235, 475, 83] }
    ]
  },
  "images/portfolio-feldflora.svg": {
    type: "wordmark",
    background: "#D3D5C4",
    crop: [190, 440, 460, 78],
    target: [100, 235, 640, 104]
  },
  "images/portfolio-bergform.svg": {
    type: "monogram",
    background: "#D8DDD8",
    ink: "#293B36",
    accent: "#C96E55",
    ring: "#B9C0BB"
  }
};

const createConceptLogo = (imageSource) => {
  const composition = logoCompositions[imageSource];
  const logo = createSvgElement("svg", { viewBox: "0 0 840 630" });

  if (!composition) {
    logo.append(createSvgElement("image", {
      x: "0",
      y: "0",
      width: "840",
      height: "630",
      href: imageSource,
      preserveAspectRatio: "none"
    }));
    return logo;
  }

  logo.append(createSvgElement("rect", {
    width: "840",
    height: "630",
    fill: composition.background
  }));

  const addSourceCrop = (crop, target) => {
    const viewport = createSvgElement("svg", {
      x: String(target[0]),
      y: String(target[1]),
      width: String(target[2]),
      height: String(target[3]),
      viewBox: crop.join(" "),
      preserveAspectRatio: "xMidYMid meet",
      overflow: "hidden"
    });
    viewport.append(createSvgElement("image", {
      x: "0",
      y: "0",
      width: "840",
      height: "630",
      href: imageSource,
      preserveAspectRatio: "none"
    }));
    logo.append(viewport);
  };

  if (composition.type === "horizontal") {
    composition.parts.forEach(({ crop, target }) => addSourceCrop(crop, target));
  } else if (composition.type === "wordmark") {
    addSourceCrop(composition.crop, composition.target);
  } else {
    logo.append(
      createSvgElement("circle", {
        cx: "420",
        cy: "315",
        r: "185",
        fill: "none",
        stroke: composition.ring,
        "stroke-width": "4"
      }),
      createSvgElement("circle", {
        cx: "420",
        cy: "315",
        r: "155",
        fill: "none",
        stroke: composition.accent,
        "stroke-width": "8"
      })
    );
    const monogram = createSvgElement("text", {
      x: "420",
      y: "395",
      "text-anchor": "middle",
      fill: composition.ink,
      "font-family": "Arial, sans-serif",
      "font-size": "230",
      "font-weight": "700"
    });
    monogram.textContent = "B";
    logo.append(monogram);
  }

  return logo;
};

document.querySelectorAll(".project-card").forEach((card, projectIndex) => {
  const projectCopy = card.querySelector(".project-copy");
  if (projectCopy && !projectCopy.querySelector(".project-outline-number")) {
    const number = createSvgElement("svg", {
      viewBox: "0 0 80 54",
      class: "project-outline-number",
      "aria-hidden": "true",
      focusable: "false"
    });
    const label = createSvgElement("text", { x: "77", y: "47", "text-anchor": "end" });
    label.textContent = String(projectIndex + 1).padStart(2, "0");
    number.append(label);
    projectCopy.prepend(number);
  }

  const grid = card.querySelector(".mockup-grid");
  const projectPreview = card.querySelector("[data-lightbox-image]");
  const imageSource = projectPreview && projectPreview.dataset.lightboxImage;
  if (!grid || !imageSource) return;

  const projectDetails = logoDetails[imageSource];
  if (!projectDetails) {
    throw new Error(`Logo-Details fehlen für ${imageSource}.`);
  }

  const previewImage = projectPreview.querySelector("img");
  if (previewImage) {
    const conceptLogo = createConceptLogo(imageSource);
    conceptLogo.setAttribute("aria-hidden", "true");
    conceptLogo.setAttribute("focusable", "false");
    previewImage.replaceWith(conceptLogo);
  }

  projectPreview.querySelector(".project-zoom")?.remove();
  grid.className = "project-showcase";

  const stageId = `project-mockup-${projectIndex + 1}`;
  const projectName = projectPreview.dataset.lightboxTitle.split(" — ")[0];
  const stage = document.createElement("div");
  stage.className = "mockup-stage";
  stage.id = stageId;
  stage.setAttribute("role", "tabpanel");
  stage.setAttribute("tabindex", "0");

  const tablist = document.createElement("div");
  tablist.className = "mockup-tabs";
  tablist.setAttribute("role", "tablist");
  tablist.setAttribute("aria-label", `Anwendungen für ${projectName}`);

  const tabs = mockupApplications.map((application, index) => {
    const tab = document.createElement("button");
    tab.id = `${stageId}-${application.type}-tab`;
    tab.type = "button";
    tab.className = "mockup-tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", String(index === 0));
    tab.setAttribute("aria-controls", stageId);
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.dataset.mockupType = application.type;
    tab.textContent = application.label;
    tablist.append(tab);
    return tab;
  });

  const updateMockup = (application, tab) => {
    stage.setAttribute("aria-labelledby", tab.id);
    stage.setAttribute("aria-label", `${application.label}-Mockup für ${projectName}`);
    stage.replaceChildren(createMockupIllustration(application.type, imageSource, mockupId++));
  };

  const activateTab = (tab, moveFocus) => {
    tabs.forEach((currentTab) => {
      const selected = currentTab === tab;
      currentTab.setAttribute("aria-selected", String(selected));
      currentTab.tabIndex = selected ? 0 : -1;
    });
    const application = mockupApplications.find((item) => item.type === tab.dataset.mockupType);
    updateMockup(application, tab);
    if (moveFocus) tab.focus();
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab, false));
  });
  tablist.addEventListener("keydown", (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;

    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    activateTab(tabs[nextIndex], true);
  });

  updateMockup(mockupApplications[0], tabs[0]);
  grid.replaceChildren(stage, tablist);

  const palette = document.createElement("ul");
  palette.className = "designer-colors";
  palette.setAttribute("aria-label", "Farben des Logo-Konzepts");
  projectDetails.colors.forEach((color) => {
    const item = document.createElement("li");
    const swatch = document.createElement("span");
    swatch.className = "designer-swatch";
    swatch.style.setProperty("--swatch-color", color);
    swatch.setAttribute("aria-hidden", "true");
    const value = document.createElement("code");
    value.textContent = color;
    item.append(swatch, value);
    palette.append(item);
  });

  const font = document.createElement("p");
  font.className = "designer-font";
  font.append("Schrift ");
  const fontName = document.createElement("strong");
  fontName.textContent = projectDetails.font;
  font.append(fontName);

  const designerDetails = document.createElement("div");
  designerDetails.className = "designer-details";
  designerDetails.append(palette, font);
  projectCopy.append(designerDetails);
});

document.querySelectorAll("main > section:not([hidden])").forEach((section, index) => {
  if (index === 0) return;
  const divider = createSvgElement("svg", {
    viewBox: "0 0 1440 24",
    preserveAspectRatio: "none",
    class: "section-divider",
    "aria-hidden": "true",
    focusable: "false"
  });
  divider.append(
    createSvgElement("path", {
      d: "M0 13C180 4 300 22 480 13S780 4 960 13s300 9 480 0",
      fill: "none",
      stroke: "var(--line)",
      "stroke-width": "1"
    }),
    createSvgElement("path", {
      d: "M0 17C180 8 300 26 480 17S780 8 960 17s300 9 480 0",
      fill: "none",
      stroke: "var(--coral)",
      "stroke-width": "1",
      opacity: ".55"
    })
  );
  section.append(divider);
});

const themeColor = document.querySelector('meta[name="theme-color"]');
if (themeColor) {
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
}

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");
document.body.prepend(progressBar);

const heroGeometry = document.querySelector(".hero-geometry");
const parallaxLayers = heroGeometry ? heroGeometry.querySelectorAll("[data-depth]") : [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  let scrollUpdateScheduled = false;
  const updateScrollEffects = () => {
    scrollUpdateScheduled = false;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = documentHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / documentHeight)) : 0;
    document.documentElement.style.setProperty("--scroll-progress", String(progress));

    if (heroGeometry && parallaxLayers.length) {
      const heroOffset = heroGeometry.getBoundingClientRect().top;
      parallaxLayers.forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        const offset = Math.max(-12, Math.min(12, -heroOffset * depth));
        layer.style.setProperty("--parallax-offset", `${offset.toFixed(2)}px`);
      });
    }
  };
  const scheduleScrollUpdate = () => {
    if (scrollUpdateScheduled) return;
    scrollUpdateScheduled = true;
    window.requestAnimationFrame(updateScrollEffects);
  };

  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate);
  scheduleScrollUpdate();
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  const setNavigationOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menü schliessen" : "Menü öffnen");
    mainNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setNavigationOpen(!isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setNavigationOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setNavigationOpen(false);
      menuToggle.focus();
    }
  });
}

const leistungenFaq = document.querySelector(".leistungen-page .leistungen-faq-list");

if (leistungenFaq) {
  leistungenFaq.querySelectorAll(".leistungen-faq-question").forEach((question) => {
    const answerId = question.getAttribute("aria-controls");
    const answer = answerId && document.getElementById(answerId);
    if (!answer) {
      throw new Error(`FAQ-Antwort fehlt für ${question.id}.`);
    }

    question.addEventListener("click", () => {
      const isExpanded = question.getAttribute("aria-expanded") === "true";
      question.setAttribute("aria-expanded", String(!isExpanded));
      answer.hidden = isExpanded;
    });
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm && contactForm.closest(".project-contact-page")) {
  const formStatus = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitButtonLabel = submitButton.innerHTML;
  const honeypot = contactForm.querySelector('[name="_gotcha"]');
  const requiredFields = [...contactForm.querySelectorAll("[required]")];
  const contactEmail = "s.kessler@quickline.ch";
  let isSubmitting = false;

  const validateField = (field) => {
    const errorElement = document.querySelector(`#${field.id}-error`);
    if (!errorElement) return field.validity.valid;

    let message = "";
    if (field.validity.valueMissing || !field.value.trim()) {
      message = field.id === "name"
        ? "Bitte gib deinen Namen ein."
        : field.id === "email"
          ? "Bitte gib deine E-Mail-Adresse ein."
          : "Bitte schreib kurz deine Nachricht.";
    } else if (field.type === "email" && field.validity.typeMismatch) {
      message = "Bitte gib eine gültige E-Mail-Adresse ein.";
    }

    if (message) {
      field.setAttribute("aria-invalid", "true");
      errorElement.textContent = message;
      return false;
    }

    field.removeAttribute("aria-invalid");
    errorElement.textContent = "";
    return true;
  };

  const showSubmissionError = (message) => {
    formStatus.replaceChildren(document.createTextNode(message));
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${contactEmail}`;
    emailLink.textContent = contactEmail;
    formStatus.append(document.createTextNode(" "), emailLink);
    formStatus.dataset.state = "error";
  };

  contactForm.addEventListener("invalid", (event) => {
    if (!requiredFields.includes(event.target)) return;
    event.preventDefault();
    validateField(event.target);
  }, true);

  requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const firstInvalidField = requiredFields.find((field) => !validateField(field));
    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    if (honeypot.value) {
      showSubmissionError("Die Anfrage konnte nicht verarbeitet werden. Bitte versuche es erneut oder schreibe direkt an");
      return;
    }

    if (contactForm.action.includes("DEINE_FORM_ID")) {
      showSubmissionError("Das Kontaktformular ist noch nicht eingerichtet. Du erreichst mich direkt unter");
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.textContent = "Wird gesendet ...";
    formStatus.textContent = "Deine Anfrage wird gesendet …";
    formStatus.dataset.state = "pending";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error(`Formular konnte nicht gesendet werden (HTTP ${response.status}).`);
      }

      contactForm.reset();
      formStatus.textContent = "Danke für deine Anfrage. Ich melde mich per E-Mail bei dir.";
      formStatus.dataset.state = "success";
    } catch (error) {
      console.error("Fehler beim Senden des Kontaktformulars:", error);
      showSubmissionError("Das Senden hat nicht funktioniert. Bitte versuche es nochmals oder schreibe direkt an");
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.innerHTML = submitButtonLabel;
    }
  });
}

if (contactForm && !contactForm.closest(".project-contact-page")) {
  const formStatus = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitButtonLabel = submitButton.innerHTML;
  const honeypot = contactForm.querySelector('[name="_gotcha"]');

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (honeypot.value) {
      formStatus.textContent = "Die Anfrage konnte nicht verarbeitet werden. Bitte versuche es erneut oder schreibe direkt per E-Mail.";
      formStatus.dataset.state = "error";
      return;
    }

    if (contactForm.action.includes("DEINE_FORM_ID")) {
      formStatus.textContent = "Das Kontaktformular ist noch nicht eingerichtet. Du erreichst mich direkt unter s.kessler@quickline.ch.";
      formStatus.dataset.state = "error";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Wird gesendet …";
    formStatus.textContent = "Deine Anfrage wird gesendet …";
    formStatus.dataset.state = "pending";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error(`Formular konnte nicht gesendet werden (HTTP ${response.status}).`);
      }

      contactForm.reset();
      formStatus.textContent = "Danke für deine Anfrage. Ich melde mich so bald wie möglich bei dir.";
      formStatus.dataset.state = "success";
    } catch (error) {
      console.error("Fehler beim Senden des Kontaktformulars:", error);
      formStatus.textContent = "Das Senden hat nicht funktioniert. Bitte versuche es nochmals oder schreibe direkt an s.kessler@quickline.ch.";
      formStatus.dataset.state = "error";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = submitButtonLabel;
    }
  });
}

const revealItems = document.querySelectorAll(".reveal, main > section");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const lightbox = document.querySelector("#portfolio-lightbox");

if (lightbox) {
  const lightboxImage = lightbox.querySelector(".lightbox-logo");
  const lightboxTitle = lightbox.querySelector("[data-lightbox-title]");
  const lightboxDescription = lightbox.querySelector("[data-lightbox-description]");
  const lightboxMockups = lightbox.querySelector("[data-lightbox-mockups]");
  const projectTriggers = [...document.querySelectorAll(".portfolio-page [data-lightbox-image]")];
  let activeProjectIndex = -1;
  let returnFocusTarget = null;

  const showProject = (index) => {
    activeProjectIndex = (index + projectTriggers.length) % projectTriggers.length;
    const trigger = projectTriggers[activeProjectIndex];
    const imageSource = trigger.dataset.lightboxImage;
    const details = logoDetails[imageSource];
    if (!details) {
      throw new Error(`Logo-Details fehlen für ${imageSource}.`);
    }

    lightboxImage.setAttribute("aria-label", trigger.dataset.lightboxAlt);
    lightboxImage.replaceChildren(createConceptLogo(imageSource));
    lightboxTitle.textContent = trigger.dataset.lightboxTitle;
    lightboxDescription.textContent = trigger.dataset.lightboxDescription;

    const figures = mockupApplications.map((application) => {
      const figure = document.createElement("figure");
      figure.className = "lightbox-mockup";
      figure.append(createMockupIllustration(application.type, imageSource, mockupId++));
      const caption = document.createElement("figcaption");
      caption.textContent = application.label;
      figure.append(caption);
      return figure;
    });
    lightboxMockups.replaceChildren(...figures);
  };

  projectTriggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => {
      returnFocusTarget = trigger;
      showProject(index);
      lightbox.showModal();
    });
  });

  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  lightbox.querySelector("[data-lightbox-prev]").addEventListener("click", () => showProject(activeProjectIndex - 1));
  lightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => showProject(activeProjectIndex + 1));
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showProject(activeProjectIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    if (returnFocusTarget?.isConnected) returnFocusTarget.focus({ preventScroll: true });
  });
}
