document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Menü öffnen" : "Menü schliessen");
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Menü öffnen");
      mainNav.classList.remove("is-open");
    }
  });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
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

const revealItems = document.querySelectorAll(".reveal");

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
  const lightboxImage = lightbox.querySelector("img");
  const lightboxTitle = lightbox.querySelector("[data-lightbox-title]");
  const lightboxDescription = lightbox.querySelector("[data-lightbox-description]");

  document.querySelectorAll("[data-lightbox-image]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      lightboxImage.src = trigger.dataset.lightboxImage;
      lightboxImage.alt = trigger.dataset.lightboxAlt;
      lightboxTitle.textContent = trigger.dataset.lightboxTitle;
      lightboxDescription.textContent = trigger.dataset.lightboxDescription;
      lightbox.showModal();
    });
  });

  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}
