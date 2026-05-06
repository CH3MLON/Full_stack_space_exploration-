// ============================================================
// helpers.js — Reusable utility functions
// These small helpers keep our component code clean by
// extracting common DOM and formatting tasks.
// ============================================================

/**
 * Create a DOM element with optional classes and attributes.
 * @param {string} tag - HTML tag name (e.g. "div", "span")
 * @param {string[]} classes - Array of CSS class names
 * @param {Object} attrs - Key-value pairs of HTML attributes
 * @returns {HTMLElement}
 */
function createElement(tag, classes = [], attrs = {}) {
  const el = document.createElement(tag);
  if (classes.length) el.className = classes.join(" ");
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

/**
 * Return a decade string from a year (e.g. 1969 → "1960s").
 * Used by the filtering logic in timelineService.
 * @param {number} year
 * @returns {string}
 */
function getDecade(year) {
  return `${Math.floor(year / 10) * 10}s`;
}

/**
 * Debounce a function so it fires only after `wait` ms of inactivity.
 * Useful for scroll and resize handlers.
 * @param {Function} fn
 * @param {number} wait - Delay in milliseconds
 * @returns {Function}
 */
function debounce(fn, wait = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
