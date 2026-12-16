// Contact page: form validation (Module 3)

const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

const rules = {
  name:    { test: function (v) { return v.trim().length >= 3; }, msg: "Enter your full name (at least 3 letters)." },
  email:   { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, msg: "Enter a valid email address, like name@example.com." },
  phone:   { test: function (v) { return /^03\d{9}$/.test(v); }, msg: "Enter an 11-digit mobile number starting with 03, like 03001234567." },
  subject: { test: function (v) { return v !== ""; }, msg: "Choose a subject." },
  message: { test: function (v) { return v.trim().length >= 10; }, msg: "Write at least 10 characters." }
};

function checkField(id) {
  const input = document.getElementById(id);
  const ok = rules[id].test(input.value);
  input.classList.toggle("is-valid", ok);
  input.classList.toggle("is-invalid", !ok);
  document.getElementById(id + "Error").textContent = ok ? "" : rules[id].msg;
  return ok;
}

Object.keys(rules).forEach(function (id) {
  document.getElementById(id).addEventListener("blur", function () { checkField(id); });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  success.classList.add("d-none");

  const results = Object.keys(rules).map(checkField);
  if (results.every(Boolean)) {
    success.classList.remove("d-none");
    form.reset();
    form.querySelectorAll(".is-valid").forEach(function (el) { el.classList.remove("is-valid"); });
  }
});
