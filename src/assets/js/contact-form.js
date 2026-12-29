// Posts the quote request form to Formspree (https://formspree.io). Create a
// form at formspree.io, then replace this with your form's endpoint
// (Settings -> Integration -> "Your form's endpoint" URL).
const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/xljropok";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isPhone = (value) => value.replace(/\D/g, "").length >= 10;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-form-status");
  const success = document.getElementById("contact-form-success");
  const resetButton = document.getElementById("contact-form-reset");
  if (!form) return;

  // Client-side validation. Returns an error message, or "" when valid.
  const rules = {
    name: (v) => (v ? "" : "Please enter your name."),
    contact: (v) => {
      if (!v) return "Please enter a phone number or email so we can reach you.";
      if (v.includes("@") ? !EMAIL_RE.test(v) : !isPhone(v)) {
        return "That doesn't look like a valid phone number or email.";
      }
      return "";
    },
  };

  const showError = (field, message) => {
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message;
  };

  const validateField = (field) => {
    const rule = rules[field.name];
    if (!rule) return true;
    const message = rule(field.value.trim());
    showError(field, message);
    return !message;
  };

  // Validate on blur, and re-check as the user types once a field has
  // already been flagged, so errors clear as soon as they're fixed.
  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.className = "form-status";

    const invalid = Object.keys(rules)
      .map((name) => form.elements[name])
      .filter((field) => !validateField(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    if (CONTACT_FORM_ENDPOINT.startsWith("REPLACE_WITH")) {
      status.textContent = "Form isn't connected yet — set CONTACT_FORM_ENDPOINT in contact-form.js.";
      status.classList.add("error");
      return;
    }

    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    status.textContent = "Sending…";

    const data = new FormData(form);
    // Split "Phone or Email" so Formspree can set Reply-To when it's an email.
    const contact = data.get("contact").trim();
    data.append(contact.includes("@") ? "email" : "phone", contact);

    try {
      // Formspree supports real CORS with a JSON response when asked via
      // the Accept header, so — unlike a no-cors fetch — we can actually
      // tell whether the submission succeeded.
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (response.ok) {
        form.reset();
        status.textContent = "";
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } else {
        const body = await response.json().catch(() => null);
        const message = body && body.errors
          ? body.errors.map((e) => e.message).join(", ")
          : "Something went wrong. Please try again or give us a call.";
        status.textContent = message;
        status.classList.add("error");
      }
    } catch (err) {
      status.textContent = "Something went wrong. Please try again or give us a call.";
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
    }
  });

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      success.hidden = true;
      form.hidden = false;
      form.elements.name.focus();
    });
  }
});
