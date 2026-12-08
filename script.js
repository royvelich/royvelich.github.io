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

// Load the research preview only when it is visible. Honor motion/data preferences.
const video = document.querySelector(".research-video");
const motionButton = document.querySelector(".motion-toggle");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let manuallyPaused = false;
let isVisible = false;
let hasLoaded = false;

function loadVideo() {
  if (hasLoaded) return;
  const source = video.querySelector("source");
  source.src = source.dataset.src;
  video.load();
  hasLoaded = true;
}
function updateVideoButton() {
  const label = video.paused ? "Play preview" : "Pause preview";
  motionButton.textContent = label;
  motionButton.setAttribute("aria-label", `${label} for Generate, Track, Match`);
}
function syncVideo() {
  if (isVisible && !document.hidden && !manuallyPaused && !motionPreference.matches && !navigator.connection?.saveData) {
    loadVideo();
    video.play().catch(updateVideoButton);
  } else {
    video.pause();
  }
}

if (video && motionButton && "IntersectionObserver" in window) {
  motionButton.hidden = false;
  video.addEventListener("play", updateVideoButton);
  video.addEventListener("pause", updateVideoButton);
  motionButton.addEventListener("click", () => {
    if (video.paused) {
      manuallyPaused = false;
      loadVideo();
      video.play().catch(updateVideoButton);
    } else {
      manuallyPaused = true;
      video.pause();
    }
  });
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    syncVideo();
  }, { threshold: 0.2 }).observe(video);
  document.addEventListener("visibilitychange", syncVideo);
  motionPreference.addEventListener("change", syncVideo);
}
