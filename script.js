"use strict";

document.getElementById("year").textContent = new Date().getFullYear();

// Keep the navigation in sync with the section currently being read.
const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const navigationSections = navigationLinks.map(link => document.querySelector(link.hash));
let scrollScheduled = false;
function updateNavigation() {
  const current = navigationSections.reduce((active, section) =>
    section.getBoundingClientRect().top <= 160 ? section : active, navigationSections[0]);
  navigationLinks.forEach(link => {
    if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollScheduled = false;
}
window.addEventListener("scroll", () => {
  if (!scrollScheduled) {
    requestAnimationFrame(updateNavigation);
    scrollScheduled = true;
  }
}, { passive: true });
updateNavigation();
