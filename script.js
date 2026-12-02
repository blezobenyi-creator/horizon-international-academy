"use strict";

document.documentElement.classList.add("js-ready");

const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-top-button");

function updateScrollUI() {
  const scrolled = window.scrollY > 24;
  if (header) header.classList.toggle("is-scrolled", scrolled);
  if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 420);
}

updateScrollUI();
window.addEventListener("scroll", updateScrollUI, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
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

document.querySelectorAll(".demo-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Array.from(form.querySelectorAll("input, select, textarea"));
    let firstInvalid = null;

    fields.forEach((field) => {
      const error = field.parentElement.querySelector(".field-error");
      field.removeAttribute("aria-invalid");
      if (error) error.textContent = "";
      if (!field.checkValidity()) {
        field.setAttribute("aria-invalid", "true");
        if (error) {
          if (field.validity.valueMissing) error.textContent = "Please complete this field.";
          else if (field.validity.typeMismatch) error.textContent = "Please enter a valid email address.";
          else if (field.validity.tooShort) error.textContent = `Please enter at least ${field.minLength} characters.`;
          else error.textContent = "Please check this field.";
        }
        if (!firstInvalid) firstInvalid = field;
      }
    });

    const status = form.querySelector(".form-status");
    if (firstInvalid) {
      status.textContent = "Please review the highlighted fields. Nothing has been sent.";
      firstInvalid.focus();
      return;
    }

    status.textContent = "The sample form is valid. This demonstration does not send or store your information.";
  });

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      const error = field.parentElement.querySelector(".field-error");
      if (error) error.textContent = "";
    });
    field.addEventListener("change", () => {
      field.removeAttribute("aria-invalid");
      const error = field.parentElement.querySelector(".field-error");
      if (error) error.textContent = "";
    });
  });
});

const lightbox = document.querySelector(".lightbox-dialog");
if (lightbox) {
  const galleryItems = Array.from(document.querySelectorAll("[data-lightbox]"));
  const image = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  let activeIndex = 0;

  function showImage(index) {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    image.src = item.dataset.full;
    image.alt = item.dataset.alt;
    caption.textContent = item.dataset.alt;
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      showImage(index);
      lightbox.showModal();
      closeButton.focus();
    });
  });

  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
  closeButton.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") showImage(activeIndex + 1);
    if (event.key === "ArrowLeft") showImage(activeIndex - 1);
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });
}
