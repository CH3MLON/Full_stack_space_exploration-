// ============================================================
// timelineService.js — Core business logic layer
// Responsible for sorting, filtering, and querying timeline
// data. This module has ZERO knowledge of the DOM — it only
// works with plain JavaScript arrays and objects.
// ============================================================

/**
 * TimelineService wraps the raw data array and provides
 * sorted, filtered views for the UI layer.
 */
const TimelineService = (() => {
  // ---- Private state ----
  let _events = [];

  // ---- Public API ----
  return {
    /**
     * Initialize the service with the raw data array.
     * Automatically sorts events chronologically.
     * @param {Array} data - Array of event objects from timelineData.js
     */
    init(data) {
      _events = [...data].sort((a, b) => a.year - b.year);
    },

    /**
     * Return all events sorted by year (ascending).
     * @returns {Array}
     */
    getAll() {
      return _events;
    },

    /**
     * Filter events by category (e.g. "Moon", "Mars").
     * Returns all events if category is "All" or falsy.
     * @param {string} category
     * @returns {Array}
     */
    filterByCategory(category) {
      if (!category || category === "All") return _events;
      return _events.filter((e) => e.category === category);
    },

    /**
     * Filter events by decade string (e.g. "1960s").
     * @param {string} decade
     * @returns {Array}
     */
    filterByDecade(decade) {
      if (!decade || decade === "All") return _events;
      return _events.filter((e) => getDecade(e.year) === decade);
    },

    /**
     * Return a unique, sorted list of categories found in the data.
     * @returns {string[]}
     */
    getCategories() {
      const cats = new Set(_events.map((e) => e.category));
      return ["All", ...Array.from(cats).sort()];
    },

    /**
     * Return a unique, sorted list of decades found in the data.
     * @returns {string[]}
     */
    getDecades() {
      const decades = new Set(_events.map((e) => getDecade(e.year)));
      return ["All", ...Array.from(decades).sort()];
    },
  };
})();
