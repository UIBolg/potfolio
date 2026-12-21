/* =========================================================
   EDIT ME — everything personal lives in this one file.
   Replace the sample text with your own name, work and CV.
   ========================================================= */
window.CODEX = {
  name: "Your Name",
  title: "Graphic & Visual Designer",
  email: "hello@yourname.studio",
  links: [
    ["Behance", "https://www.behance.net/", "/yourname"],
    ["Instagram", "https://www.instagram.com/", "@yourname"],
    ["LinkedIn", "https://www.linkedin.com/", "in/yourname"],
  ],

  /* Each project becomes an illuminated miniature.
     `colors`: [gilding accent, pattern colour, ground colour]. */
  projects: [
    {
      title: "Moth & Meridian",
      category: "Branding",
      year: 2026,
      client: "A midnight observatory café",
      role: "Identity, signage, menus",
      desc: "A visual identity for a café that only opens when the stars do. The logo is a moth drawn from the café's floor plan, and the menus change colour with the phases of the moon.",
      tools: ["Illustrator", "Glyphs", "Risograph"],
      colors: ["#d9a93b", "#b8321f", "#1f3a8a"],
    },
    {
      title: "The Salt Library",
      category: "Editorial",
      year: 2025,
      client: "Independent publisher",
      role: "Book design & art direction",
      desc: "A 320-page anthology of sea myths, set in a typeface that slowly erodes from the first chapter to the last, the way a cliff gives way to the tide.",
      tools: ["InDesign", "Photoshop", "Letterpress"],
      colors: ["#d9a93b", "#2f7a64", "#173d5c"],
    },
    {
      title: "Lullabies for Machines",
      category: "Illustration",
      year: 2025,
      client: "Personal series",
      role: "Illustration, print",
      desc: "Twelve posters that imagine what robots dream about. They were screen-printed with glow-in-the-dark ink so they only fully appear once the lights go out.",
      tools: ["Procreate", "Screen print"],
      colors: ["#d9a93b", "#c94a6b", "#3a1f4f"],
    },
    {
      title: "Tidewater",
      category: "Typography",
      year: 2024,
      client: "Retail release",
      role: "Type design",
      desc: "A display typeface drawn by tracing the edges of wet ink as it dried. It has 480 glyphs, and its ligatures behave like currents.",
      tools: ["Glyphs", "Ink & brush"],
      colors: ["#d9a93b", "#26619c", "#7a1f16"],
    },
    {
      title: "Fernlight Festival",
      category: "Motion",
      year: 2024,
      client: "Botanical light festival",
      role: "Motion identity",
      desc: "A living logo that grows new fronds every night of the festival, projected onto a 40-metre glasshouse.",
      tools: ["After Effects", "TouchDesigner"],
      colors: ["#d9a93b", "#4f8a3a", "#1e3b2a"],
    },
    {
      title: "Atlas of Lost Colours",
      category: "Packaging",
      year: 2023,
      client: "Artisan pigment maker",
      role: "Packaging & naming",
      desc: "Packaging for twelve pigments that no longer exist. Each box tells the story of its colour on a fold-out map hidden inside the lid.",
      tools: ["Illustrator", "Foil & emboss"],
      colors: ["#d9a93b", "#cc7722", "#4a1f3b"],
    },
  ],

  /* CV — newest first. `to: null` means "to this day". */
  chronicle: [
    { from: 2023, to: null, what: "Senior Visual Designer", where: "Studio Nocturne", note: "Leading identity and campaign work for cultural clients. Art-directing a team of four." },
    { from: 2020, to: 2023, what: "Graphic Designer", where: "Paper & Pulse Agency", note: "Editorial systems, book covers and packaging. Two of the projects won national awards." },
    { from: 2018, to: 2020, what: "Junior Designer", where: "Little Lantern Press", note: "Layouts, illustration and production for an independent publisher." },
    { from: 2014, to: 2018, what: "BA Visual Communication", where: "School of Art & Design", note: "Graduated with distinction. Thesis: 'Typography as Weather'." },
  ],

  /* Skills are mixed as historical pigments: [skill, level %, pigment, colour] */
  skills: [
    ["Brand identity", 95, "Lapis lazuli", "#26619c"],
    ["Editorial & book design", 90, "Vermilion", "#c8381f"],
    ["Typography & lettering", 88, "Oak-gall ink", "#2b1d14"],
    ["Illustration", 85, "Verdigris", "#2f7a64"],
    ["Art direction", 80, "Shell gold", "#c9a13b"],
    ["Motion design", 70, "Tyrian purple", "#66023c"],
  ],
  tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "After Effects", "Glyphs", "Procreate", "Blender", "Risograph", "Screen print"],
  languages: ["English: fluent", "Arabic: native", "French: conversational"],
  awards: ["Type Directors Club: Certificate of Excellence, 2025", "European Design Awards: Silver, Book Design, 2024", "Young Guns shortlist, 2022"],
};
