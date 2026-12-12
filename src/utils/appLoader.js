/**
 * Controls the initial loader that is defined in the root index.html.
 *
 * The loader exists before React renders so users never see a blank page.
 * This module only updates or removes that single element; it does not render
 * anything itself, so there is just one loader implementation in the project.
 */
const LOADER_ID = "app-loader";
const STATUS_ID = "app-loader-status";

/** Shows a short status message that reflects a real startup stage. */
export const setLoaderStatus = (message) => {
  const status = document.getElementById(STATUS_ID);
  if (status) status.textContent = message;
};

/**
 * Fades the loader out and removes it from the DOM.
 * Safe to call more than once: after the first call the element is gone, so
 * normal page navigation never shows the loader again.
 */
export const hideInitialLoader = () => {
  const loader = document.getElementById(LOADER_ID);
  if (!loader || loader.classList.contains("is-hidden")) return;

  loader.classList.add("is-hidden");
  loader.setAttribute("aria-busy", "false");

  const remove = () => loader.remove();
  loader.addEventListener("transitionend", remove, { once: true });
  // Fallback for reduced-motion users, where no transition runs.
  window.setTimeout(remove, 600);
};
