// Motion is optional. The site content and navigation work without JavaScript.
const motionButton = document.getElementById("motion-toggle");
const motionLabel = motionButton.querySelector(".motion-label");
const motionSymbol = motionButton.querySelector(".motion-symbol");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const preferenceKey = "portfolio-motion";

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function savePreference(value) {
  try {
    localStorage.setItem(preferenceKey, value);
  } catch {
    // The toggle still works if storage is unavailable.
  }
}

function setMotion(paused) {
  document.body.classList.toggle("motion-paused", paused);
  document.body.classList.toggle("motion-playing", !paused);
  motionButton.setAttribute("aria-pressed", String(paused));
  motionLabel.textContent = paused ? "Resume motion" : "Pause motion";
  motionSymbol.textContent = paused ? "▶" : "Ⅱ";
}

function syncMotion() {
  const preference = readPreference();
  setMotion(preference === null ? reducedMotion.matches : preference === "paused");
}

motionButton.hidden = false;
syncMotion();

motionButton.addEventListener("click", function () {
  const shouldPause = !document.body.classList.contains("motion-paused");
  savePreference(shouldPause ? "paused" : "playing");
  setMotion(shouldPause);
});

reducedMotion.addEventListener("change", syncMotion);
