// ============================================================
// timelineData.js — Central data store for all timeline events
// Violet-toned accents to match the deep space theme
// ============================================================

const timelineData = [
  {
    id: 1,
    year: 1957,
    title: "Sputnik 1 — Dawn of the Space Age",
    description:
      "The Soviet Union launched the first artificial Earth satellite on October 4, 1957. Sputnik 1 was a 58-cm polished metal sphere that orbited Earth every 96 minutes, transmitting radio pulses detectable worldwide. It triggered the Space Race and fundamentally changed geopolitics.",
    category: "Satellite",
    icon: "🛰️",
    accent: "#a78bfa",
  },
  {
    id: 2,
    year: 1961,
    title: "Yuri Gagarin — First Human in Space",
    description:
      "On April 12, 1961, Soviet cosmonaut Yuri Gagarin became the first human to journey into outer space. Aboard the Vostok 1 capsule, he completed a single orbit of Earth in 108 minutes, proving that humans could survive the rigors of spaceflight.",
    category: "Human Spaceflight",
    icon: "👨‍🚀",
    accent: "#8b5cf6",
  },
  {
    id: 3,
    year: 1965,
    title: "First Spacewalk — Alexei Leonov",
    description:
      "Soviet cosmonaut Alexei Leonov exited his Voskhod 2 spacecraft and floated in the vacuum of space for 12 minutes 9 seconds. His suit inflated dangerously in the vacuum, and he had to bleed air pressure to squeeze back through the airlock — a near-fatal ordeal that proved EVA was possible.",
    category: "Human Spaceflight",
    icon: "🚶‍♂️",
    accent: "#c4b5fd",
  },
  {
    id: 4,
    year: 1969,
    title: "Apollo 11 — One Giant Leap",
    description:
      'On July 20, 1969, NASA astronauts Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon while Michael Collins orbited above. Armstrong\'s words, "That\'s one small step for man, one giant leap for mankind," echoed across a world watching on live television.',
    category: "Moon",
    icon: "🌕",
    accent: "#e9d5ff",
  },
  {
    id: 5,
    year: 1971,
    title: "Salyut 1 — First Space Station",
    description:
      "The Soviet Union launched Salyut 1, humanity's first space station, on April 19, 1971. It pioneered long-duration orbital habitation and paved the way for Mir and the International Space Station. The Soyuz 11 crew tragically perished during re-entry after a 23-day stay.",
    category: "Space Station",
    icon: "🏠",
    accent: "#7c3aed",
  },
  {
    id: 6,
    year: 1977,
    title: "Voyager Probes — Grand Tour Begins",
    description:
      "NASA launched Voyager 1 and 2 on a grand tour of the outer planets. They returned breathtaking images of Jupiter, Saturn, Uranus, and Neptune. Voyager 1 is now the most distant human-made object, sailing through interstellar space more than 24 billion km from Earth.",
    category: "Satellite",
    icon: "🌌",
    accent: "#a78bfa",
  },
  {
    id: 7,
    year: 1981,
    title: "Space Shuttle Columbia — Reusable Spaceflight",
    description:
      "The first Space Shuttle mission, STS-1, launched on April 12, 1981. Columbia demonstrated that a reusable spacecraft could reach orbit and glide back to a runway landing. The Shuttle program would fly 135 missions over 30 years, building the ISS and deploying Hubble.",
    category: "Human Spaceflight",
    icon: "🚀",
    accent: "#ddd6fe",
  },
  {
    id: 8,
    year: 1990,
    title: "Hubble Space Telescope — Eyes on the Universe",
    description:
      "Deployed into low Earth orbit by Space Shuttle Discovery, the Hubble Space Telescope revolutionized astronomy. After a corrective optics mission in 1993, Hubble delivered images of unprecedented clarity — revealing the age of the universe, the existence of dark energy, and thousands of galaxies in a single deep-field frame.",
    category: "Satellite",
    icon: "🔭",
    accent: "#8b5cf6",
  },
  {
    id: 9,
    year: 1998,
    title: "ISS Construction Begins",
    description:
      "The first module of the International Space Station, Zarya, was launched on November 20, 1998. A collaboration of 15 nations, the ISS became the largest structure humans have ever put into space — a football-field-sized laboratory orbiting at 28,000 km/h, continuously crewed since November 2000.",
    category: "Space Station",
    icon: "🛸",
    accent: "#c4b5fd",
  },
  {
    id: 10,
    year: 2004,
    title: "SpaceShipOne — Private Spaceflight",
    description:
      "Burt Rutan's SpaceShipOne won the $10 million Ansari X Prize by reaching space twice within two weeks. Funded by Paul Allen, it proved that private enterprise could achieve what had been the exclusive domain of governments, laying the groundwork for commercial space tourism.",
    category: "Human Spaceflight",
    icon: "✈️",
    accent: "#a78bfa",
  },
  {
    id: 11,
    year: 2012,
    title: "Curiosity Rover Lands on Mars",
    description:
      "NASA's Mars Science Laboratory mission delivered the Curiosity rover to Gale Crater using a daring sky-crane maneuver on August 6, 2012. Curiosity discovered evidence of ancient riverbeds, organic molecules, and seasonal methane variations — strengthening the case that Mars once harbored conditions suitable for life.",
    category: "Mars",
    icon: "🔴",
    accent: "#7c3aed",
  },
  {
    id: 12,
    year: 2015,
    title: "New Horizons Reaches Pluto",
    description:
      "After a nine-year, five-billion-kilometer journey, NASA's New Horizons probe flew past Pluto on July 14, 2015. It revealed a world of nitrogen-ice glaciers, towering water-ice mountains, and a heart-shaped plain — forever changing our understanding of the outer solar system.",
    category: "Satellite",
    icon: "💜",
    accent: "#e9d5ff",
  },
  {
    id: 13,
    year: 2020,
    title: "SpaceX Crew Dragon — A New Era",
    description:
      "On May 30, 2020, SpaceX's Crew Dragon Demo-2 carried NASA astronauts Doug Hurley and Bob Behnken to the ISS — the first crewed orbital launch from American soil since the Shuttle retired in 2011. It marked the dawn of routine commercial human spaceflight.",
    category: "Human Spaceflight",
    icon: "🐉",
    accent: "#8b5cf6",
  },
  {
    id: 14,
    year: 2021,
    title: "James Webb Space Telescope Launches",
    description:
      "Launched on December 25, 2021, the JWST is the most powerful space telescope ever built. Positioned at the L2 Lagrange point, 1.5 million km from Earth, its infrared instruments peer back to the first galaxies formed after the Big Bang, rewriting our cosmic origin story.",
    category: "Satellite",
    icon: "🌟",
    accent: "#c4b5fd",
  },
  {
    id: 15,
    year: 2024,
    title: "Artemis — Return to the Moon",
    description:
      "NASA's Artemis program aims to land the first woman and first person of color on the Moon. Building on the successful Artemis I uncrewed test flight in 2022, the program will establish a sustainable lunar presence and serve as a stepping stone toward crewed missions to Mars.",
    category: "Moon",
    icon: "🌙",
    accent: "#ddd6fe",
  },
];
