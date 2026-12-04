// Confirm the script is connected
console.log("script.js loaded");

document.addEventListener("DOMContentLoaded", () => {
  // Select elements and attach event listeners here
  const mainEl = document.querySelector("main");
  if (mainEl) {
    mainEl.dataset.ready = "true";
  }
});