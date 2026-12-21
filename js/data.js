/* =========================================================
   EDIT ME — everything personal lives in this one file.
   Replace the sample text with your own name, work and CV.
   ========================================================= */
window.ATELIER = {
  name: "Your Name",
  title: "Graphic & Visual Designer",
  email: "hello@yourname.studio",

  /* Each project is a jar. `colors` paints the glowing contents
     (3 hex values). `category` must match a filter button. */
  projects: [
    {
      title: "Moth & Meridian",
      category: "Branding",
      year: 2026,
      client: "A midnight observatory café",
      role: "Identity, signage, menus",
      desc: "A visual identity for a café that only opens when the stars do. The logo is a moth drawn from the café's floor plan, and the menus change colour with the phases of the moon.",
      tools: ["Illustrator", "Glyphs", "Risograph"],
      colors: ["#ffd27a", "#ff8a5c", "#3b2c7a"],
    },
    {
      title: "The Salt Library",
      category: "Editorial",
      year: 2025,
      client: "Independent publisher",
      role: "Book design & art direction",
      desc: "A 320-page anthology of sea myths, set in a typeface that slowly erodes from the first chapter to the last, the way a cliff gives way to the tide.",
      tools: ["InDesign", "Photoshop", "Letterpress"],
      colors: ["#7ff0d8", "#2f8fa3", "#e9f3ff"],
    },
    {
      title: "Lullabies for Machines",
      category: "Illustration",
      year: 2025,
      client: "Personal series",
      role: "Illustration, print",
      desc: "Twelve posters that imagine what robots dream about. They were screen-printed with glow-in-the-dark ink so they only fully appear once the lights go out.",
      tools: ["Procreate", "Screen print"],
      colors: ["#ff7a8a", "#ffd27a", "#5b3fd6"],
    },
    {
      title: "Tidewater",
      category: "Typography",
      year: 2024,
      client: "Retail release",
      role: "Type design",
      desc: "A display typeface drawn by tracing the edges of wet ink as it dried. It has 480 glyphs, and its ligatures behave like currents.",
      tools: ["Glyphs", "Ink & brush"],
      colors: ["#9ec5ff", "#efe6d2", "#2a3b8f"],
    },
    {
      title: "Fernlight Festival",
      category: "Motion",
      year: 2024,
      client: "Botanical light festival",
      role: "Motion identity",
      desc: "A living logo that grows new fronds every night of the festival, projected onto a 40-metre glasshouse.",
      tools: ["After Effects", "TouchDesigner"],
      colors: ["#b6ff8a", "#2fd6a0", "#0f4a3c"],
    },
    {
      title: "Atlas of Lost Colours",
      category: "Packaging",
      year: 2023,
      client: "Artisan pigment maker",
      role: "Packaging & naming",
      desc: "Packaging for twelve pigments that no longer exist. Each box tells the story of its colour on a fold-out map hidden inside the lid.",
      tools: ["Illustrator", "Foil & emboss"],
      colors: ["#c48cff", "#ff9ecf", "#4a1f6b"],
    },
  ],

  /* CV — newest first */
  chronicle: [
    { when: "2023 — now", what: "Senior Visual Designer", where: "Studio Nocturne", note: "Leading identity and campaign work for cultural clients. Art-directing a team of four." },
    { when: "2020 — 2023", what: "Graphic Designer", where: "Paper & Pulse Agency", note: "Editorial systems, book covers and packaging. Two of the projects won national awards." },
    { when: "2018 — 2020", what: "Junior Designer", where: "Little Lantern Press", note: "Layouts, illustration and production for an independent publisher." },
    { when: "2014 — 2018", what: "BA Visual Communication", where: "School of Art & Design", note: "Graduated with distinction. Thesis: 'Typography as Weather'." },
  ],
  skills: [
    ["Brand identity", 95],
    ["Editorial & book design", 90],
    ["Illustration", 85],
    ["Typography & lettering", 88],
    ["Art direction", 80],
    ["Motion design", 70],
  ],
  tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "After Effects", "Glyphs", "Procreate", "Blender", "Risograph", "Screen print"],
  languages: ["English: fluent", "Arabic: native", "French: conversational"],
  awards: ["Type Directors Club: Certificate of Excellence, 2025", "European Design Awards: Silver, Book Design, 2024", "Young Guns shortlist, 2022"],
};
