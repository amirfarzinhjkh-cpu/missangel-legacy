"use strict";

const menuButton = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "باز کردن منو" : "بستن منو");
  nav.classList.toggle("open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "باز کردن منو");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const copyButton = document.getElementById("copyId");
const feedback = document.getElementById("copyFeedback");

copyButton.addEventListener("click", async () => {
  const value = "@AMORYG";
  try {
    await navigator.clipboard.writeText(value);
    feedback.textContent = "آیدی تلگرام کپی شد.";
  } catch {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "absolute";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    feedback.textContent = copied ? "آیدی تلگرام کپی شد." : "کپی خودکار ممکن نبود؛ آیدی: @AMORYG";
  }
});

const targets = document.querySelectorAll(".section-top,.about-grid,.interest-card,.projects-intro,.project-card,.now-panel,.quote blockquote,.contact-grid");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  targets.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, current) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        current.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach((el) => observer.observe(el));
}
