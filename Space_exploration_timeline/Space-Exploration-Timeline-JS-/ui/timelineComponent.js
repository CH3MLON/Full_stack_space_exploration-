// ============================================================
// timelineComponent.js — Timeline orchestrator
// Now uses GSAP ScrollTrigger instead of Intersection Observer
// for richer, physics-based scroll animations.
// ============================================================

const TimelineComponent = (() => {
  let _container = null;

  // ---- Private: render filter buttons ----
  function _renderFilters(categories, onFilter) {
    const bar = createElement("div", [
      "flex",
      "flex-wrap",
      "justify-center",
      "gap-2",
      "md:gap-3",
      "mb-16",
      "px-4",
    ]);
    bar.id = "filterBar";

    categories.forEach((cat) => {
      const isAll = cat === "All";
      const btn = createElement(
        "button",
        [
          "px-5",
          "py-2",
          "rounded-full",
          "text-[11px]",
          "md:text-xs",
          "font-semibold",
          "tracking-[0.15em]",
          "uppercase",
          "transition-all",
          "duration-300",
          "border",
          "filter-btn",
          isAll ? "filter-btn-active" : "",
        ],
        { "data-category": cat }
      );

      if (!isAll) {
        btn.style.background = "rgba(255,255,255,0.03)";
        btn.style.color = "#9ca3af";
        btn.style.borderColor = "rgba(255,255,255,0.08)";
      }

      btn.textContent = cat;

      btn.addEventListener("click", () => {
        // Update active state
        bar.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("filter-btn-active");
          b.style.background = "rgba(255,255,255,0.03)";
          b.style.color = "#9ca3af";
          b.style.borderColor = "rgba(255,255,255,0.08)";
        });
        btn.classList.add("filter-btn-active");
        btn.style.background = "";
        btn.style.color = "";
        btn.style.borderColor = "";
        onFilter(cat);
      });

      bar.appendChild(btn);
    });

    return bar;
  }

  // ---- Private: render cards into the timeline track ----
  function _renderCards(events) {
    // Kill existing ScrollTrigger instances
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // Remove existing track
    const old = _container.querySelector("#timelineTrack");
    if (old) old.remove();

    const track = createElement("div", ["relative", "w-full"]);
    track.id = "timelineTrack";

    // Central vertical line (desktop)
    const line = createElement("div", [
      "hidden",
      "md:block",
      "absolute",
      "left-1/2",
      "-translate-x-1/2",
      "w-[2px]",
      "rounded-full",
      "timeline-central-line",
    ]);
    line.style.top = "0";
    line.style.height = "100%";
    line.style.background = "linear-gradient(to bottom, rgba(139,92,246,0.5), rgba(139,92,246,0.15), transparent)";
    track.appendChild(line);

    // Event cards
    events.forEach((event, i) => {
      const card = createEventCard(event, i);
      track.appendChild(card);
    });

    _container.appendChild(track);

    // ---- GSAP ScrollTrigger animations ----
    _animateWithGSAP(track);
  }

  // ---- Private: GSAP ScrollTrigger setup ----
  function _animateWithGSAP(track) {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    const entries = track.querySelectorAll(".timeline-entry");

    entries.forEach((entry, i) => {
      const isLeft = i % 2 === 0;

      // Set initial state
      gsap.set(entry, {
        opacity: 0,
        y: 60,
        x: isLeft ? -40 : 40,
        scale: 0.95,
      });

      // Animate on scroll
      gsap.to(entry, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: entry,
          start: "top 85%",     // start when top of card is 85% down viewport
          end: "top 40%",       // end when top reaches 40%
          toggleActions: "play none none reverse", // play in, reverse out
          // markers: false,    // set true for debugging
        },
      });

      // Animate the dot separately with a slight delay
      const dot = entry.querySelector(".timeline-dot");
      if (dot) {
        gsap.set(dot, { scale: 0, opacity: 0 });
        gsap.to(dot, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: entry,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    });

    // Animate the central line growing
    const line = track.querySelector(".timeline-central-line");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 60%",
            end: "bottom 20%",
            scrub: 1.5, // smooth scrub tied to scroll
          },
        }
      );
    }

    // ---- Hero header parallax ----
    const heroTitle = document.getElementById("heroTitle");
    const heroDesc = document.getElementById("heroDesc");
    const scrollHint = document.getElementById("scrollHint");

    if (heroTitle) {
      gsap.to(heroTitle, {
        y: -60,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "header",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }
    if (heroDesc) {
      gsap.to(heroDesc, {
        y: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "header",
          start: "top top",
          end: "70% top",
          scrub: true,
        },
      });
    }
    if (scrollHint) {
      gsap.to(scrollHint, {
        opacity: 0,
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: "header",
          start: "20% top",
          end: "50% top",
          scrub: true,
        },
      });
    }
  }

  // ---- Public API ----
  return {
    init(containerSelector) {
      _container = document.querySelector(containerSelector);
      if (!_container) {
        console.error(`TimelineComponent: "${containerSelector}" not found.`);
        return;
      }

      const categories = TimelineService.getCategories();

      // Render filter bar
      const filterBar = _renderFilters(categories, (cat) => {
        const filtered = TimelineService.filterByCategory(cat);
        _renderCards(filtered);
        // Scroll to top of timeline smoothly
        _container.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      _container.appendChild(filterBar);

      // Initial render
      _renderCards(TimelineService.getAll());
    },
  };
})();
