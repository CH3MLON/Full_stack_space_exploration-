// ============================================================
// eventCardComponent.js — Renders a single timeline event card
// Violet/black space theme with Times New Roman typography.
// Cards are animated by GSAP ScrollTrigger (set up in
// timelineComponent.js).
// ============================================================

/**
 * Build a single event card element.
 * @param {Object} event - Event object from timelineData.js
 * @param {number} index - Position index (for left/right alternation)
 * @returns {HTMLElement}
 */
function createEventCard(event, index) {
  const isLeft = index % 2 === 0;

  // ---- Outer wrapper (full-width row) ----
  const wrapper = createElement("div", [
    "relative",
    "flex",
    "items-center",
    "w-full",
    "mb-14",
    "md:mb-20",
    "timeline-entry",
    isLeft ? "md:justify-start" : "md:justify-end",
    "justify-center",
  ]);

  // ---- Central dot on the timeline line ----
  const dot = createElement("div", [
    "absolute",
    "left-1/2",
    "-translate-x-1/2",
    "w-4",
    "h-4",
    "rounded-full",
    "border-[3px]",
    "z-10",
    "hidden",
    "md:block",
    "timeline-dot",
  ]);
  dot.style.backgroundColor = "#8b5cf6";
  dot.style.borderColor = "#050508";

  // Soft ring
  const ring = createElement("span", [
    "absolute",
    "inset-[-4px]",
    "rounded-full",
    "animate-ping",
    "opacity-20",
  ]);
  ring.style.backgroundColor = "#a78bfa";
  dot.appendChild(ring);

  // ---- Card ----
  const card = createElement("div", [
    "relative",
    "w-full",
    "md:w-5/12",
    "p-7",
    "md:p-8",
    "rounded-2xl",
    "event-card",
    "cursor-default",
    "group",
  ]);

  // Violet top accent line
  card.style.borderTop = "2px solid rgba(139, 92, 246, 0.5)";

  // -- Icon badge --
  const badge = createElement("span", [
    "inline-flex",
    "items-center",
    "justify-center",
    "w-12",
    "h-12",
    "text-2xl",
    "rounded-xl",
    "mb-5",
    "group-hover:scale-110",
    "transition-transform",
    "duration-300",
  ]);
  badge.style.backgroundColor = "rgba(139, 92, 246, 0.12)";
  badge.textContent = event.icon;

  // -- Year --
  const year = createElement("span", [
    "block",
    "text-5xl",
    "md:text-6xl",
    "font-bold",
    "mb-3",
    "tracking-tight",
  ]);
  year.style.color = "#c4b5fd"; // lavender
  year.textContent = event.year;

  // -- Category chip --
  const chip = createElement("span", [
    "inline-block",
    "text-[10px]",
    "font-semibold",
    "uppercase",
    "tracking-[0.2em]",
    "px-3",
    "py-1",
    "rounded-full",
    "mb-4",
  ]);
  chip.style.backgroundColor = "rgba(139, 92, 246, 0.15)";
  chip.style.color = "#a78bfa";
  chip.style.border = "1px solid rgba(139, 92, 246, 0.2)";
  chip.textContent = event.category;

  // -- Title --
  const title = createElement("h3", [
    "text-xl",
    "md:text-2xl",
    "font-bold",
    "text-white",
    "mb-3",
    "leading-snug",
  ]);
  title.textContent = event.title;

  // -- Description --
  const desc = createElement("p", [
    "text-sm",
    "md:text-base",
    "leading-relaxed",
  ]);
  desc.style.color = "#9ca3af"; // gray-400
  desc.textContent = event.description;

  // Assemble card
  card.append(badge, year, chip, title, desc);

  // ---- Connector line to dot (desktop only) ----
  const connector = createElement("div", [
    "hidden",
    "md:block",
    "absolute",
    "top-1/2",
    "w-8",
    "h-[2px]",
  ]);
  connector.style.backgroundColor = "rgba(139, 92, 246, 0.25)";
  if (isLeft) {
    connector.style.right = "-32px";
  } else {
    connector.style.left = "-32px";
  }
  card.appendChild(connector);

  // Assemble wrapper
  wrapper.append(dot, card);

  return wrapper;
}
