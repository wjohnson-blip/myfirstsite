// Milestone 3 JavaScript: accessible DOM interaction, form validation, and API fetch.

// 1. DOM interaction: open and close the navigation without reloading the page.
const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.hidden = isExpanded;
});

// Close the menu after a navigation link is selected.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// 2. Contact form validation: show errors in the page and clear them as fields are corrected.
const contactForm = document.querySelector("#contact-form");
const fields = [
  {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name."
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address."
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    message: "Please enter a message."
  }
];

function validateField(field) {
  const value = field.input.value.trim();
  let errorMessage = "";

  if (value === "") {
    errorMessage = field.input.id === "email"
      ? "Please enter your email address."
      : field.message;
  } else if (field.input.type === "email" && !field.input.validity.valid) {
    errorMessage = "Please enter a valid email address.";
  }

  field.error.textContent = errorMessage;
  field.input.setAttribute("aria-invalid", String(errorMessage !== ""));
  return errorMessage === "";
}

// Clear each field's error as soon as the user corrects it.
fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    validateField(field);
    document.querySelector("#form-status").textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formIsValid = fields.map(validateField).every(Boolean);
  const status = document.querySelector("#form-status");

  if (!formIsValid) {
    status.textContent = "Please correct the highlighted fields.";
    const firstInvalidField = fields.find((field) =>
      field.input.getAttribute("aria-invalid") === "true"
    );
    firstInvalidField.input.focus();
    return;
  }

  status.textContent = "Thank you! Your form passed validation.";
  contactForm.reset();
  fields.forEach((field) => {
    field.error.textContent = "";
    field.input.setAttribute("aria-invalid", "false");
  });
});

// 3. Optional bonus: load a random cat fact from a free public API.
const factButton = document.querySelector("#fact-button");
const factStatus = document.querySelector("#fact-status");

factButton.addEventListener("click", async () => {
  factButton.disabled = true;
  factStatus.textContent = "Loading a cat fact...";

  try {
    const response = await fetch("https://catfact.ninja/fact");
    if (!response.ok) {
      throw new Error("The fact service is unavailable.");
    }

    const data = await response.json();
    if (!data.fact) {
      throw new Error("No fact was returned.");
    }

    factStatus.textContent = data.fact;
  } catch (error) {
    factStatus.textContent = "Sorry, a cat fact could not be loaded. Please try again.";
  } finally {
    factButton.disabled = false;
  }
});
