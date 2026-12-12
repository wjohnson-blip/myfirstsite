// Accessible mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open", !expanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

// Project category filter on the Projects page
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    projectCards.forEach((card) => {
      const show = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
    }
  });
});

// Contact form validation on the About & Contact page
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = [
    { input: document.querySelector("#name"), error: document.querySelector("#name-error"), empty: "Please enter your name." },
    { input: document.querySelector("#email"), error: document.querySelector("#email-error"), empty: "Please enter your email address." },
    { input: document.querySelector("#message"), error: document.querySelector("#message-error"), empty: "Please enter a message." }
  ];
  const status = document.querySelector("#form-status");

  function validateField(field) {
    const value = field.input.value.trim();
    let message = "";

    if (!value) {
      message = field.empty;
    } else if (field.input.type === "email" && !field.input.validity.valid) {
      message = "Please enter a valid email address.";
    }

    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    return message === "";
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      validateField(field);
      status.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);

    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      const firstInvalid = fields.find((field) => field.input.getAttribute("aria-invalid") === "true");
      firstInvalid.input.focus();
      return;
    }

    status.textContent = "Thank you! Your form passed validation.";
    contactForm.reset();
    fields.forEach((field) => {
      field.error.textContent = "";
      field.input.setAttribute("aria-invalid", "false");
    });
  });
}