"use strict";
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}

// Saved theme wins; otherwise use the operating system's colour preference.
const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-theme-toggle]");
let savedTheme = null;
try { savedTheme = localStorage.getItem("kn-portfolio-theme"); } catch {}
const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
const initialTheme = ["light", "dark"].includes(savedTheme) ? savedTheme : (prefersLight ? "light" : "dark");
function applyTheme(theme) {
  root.dataset.theme = theme;
  const light = theme === "light";
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(light));
    button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    const icon = button.querySelector(".theme-icon");
    const label = button.querySelector(".theme-label");
    if (icon) icon.textContent = light ? "☾" : "☀";
    if (label) label.textContent = light ? "Dark mode" : "Light mode";
  });
}
applyTheme(initialTheme);
themeButtons.forEach((button) => button.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("kn-portfolio-theme", next); } catch {}
}));
document.querySelectorAll("[data-year]").forEach((element) => element.textContent = String(new Date().getFullYear()));

// Front-end demo validation only; connect a backend to receive messages.
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
if (form && status) form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  status.textContent = "Thanks! Your form is valid. This demo is not connected to a message service yet.";
  form.reset();
});
