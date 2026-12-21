/* =========================================================
   EDIT ME — everything personal lives in this one file.
   Replace the sample text with your own name, work and CV.
   ========================================================= */
window.SITE = {
  name: "Your Name",
  title: "Graphic & Visual Designer",
  location: "Based in Your City — working worldwide",
  intro: "I design identities, books and posters with a quiet voice and a clear idea. This is my portfolio: a few selected projects, my CV, and a way to say hello.",
  email: "hello@yourname.studio",
  available: true,
  links: [
    ["Behance", "https://www.behance.net/"],
    ["Instagram", "https://www.instagram.com/"],
    ["LinkedIn", "https://www.linkedin.com/"],
  ],

  /* `shape` picks the generated cover: "circle", "arch", "grid", "wave", "stack" or "split".
     Add `image: "images/your-file.jpg"` to use a real image instead. */
  projects: [
    { title: "Moth & Meridian", category: "Branding", year: 2026, shape: "circle",
      client: "Observatory café", role: "Identity, signage, menus",
      desc: "A visual identity for a café that opens at dusk. One round mark, one typeface, and menus that change colour with the phases of the moon.",
      tools: ["Illustrator", "Glyphs", "Risograph"] },
    { title: "The Salt Library", category: "Editorial", year: 2025, shape: "stack",
      client: "Independent publisher", role: "Book design & art direction",
      desc: "A 320-page anthology of sea stories. A strict grid, generous margins and a single green ink keep the book calm and readable.",
      tools: ["InDesign", "Photoshop", "Letterpress"] },
    { title: "Quiet Machines", category: "Illustration", year: 2025, shape: "grid",
      client: "Personal series", role: "Illustration, print",
      desc: "Twelve posters built from a single square module, exploring how little a drawing needs before it stops being one.",
      tools: ["Procreate", "Screen print"] },
    { title: "Tidewater", category: "Typography", year: 2024, shape: "wave",
      client: "Retail release", role: "Type design",
      desc: "A display typeface with soft, tidal curves. 480 glyphs, with alternates that follow the rhythm of a line of text.",
      tools: ["Glyphs"] },
    { title: "Fernlight", category: "Motion", year: 2024, shape: "arch",
      client: "Botanical festival", role: "Motion identity",
      desc: "A living logo that grows one new frond every night of the festival, projected onto a glasshouse.",
      tools: ["After Effects", "TouchDesigner"] },
    { title: "Atlas of Colours", category: "Packaging", year: 2023, shape: "split",
      client: "Pigment maker", role: "Packaging & naming",
      desc: "Packaging for twelve pigments. Each box is half white, half colour, so the shelf itself becomes a colour chart.",
      tools: ["Illustrator", "Foil & emboss"] },
  ],

  /* CV — newest first */
  experience: [
    { when: "2023 — Now", what: "Senior Visual Designer", where: "Studio Nocturne", note: "Identity and campaign work for cultural clients. Art direction for a team of four." },
    { when: "2020 — 2023", what: "Graphic Designer", where: "Paper & Pulse", note: "Editorial systems, book covers and packaging. Two national design awards." },
    { when: "2018 — 2020", what: "Junior Designer", where: "Little Lantern Press", note: "Layout, illustration and production for an independent publisher." },
  ],
  education: [
    { when: "2014 — 2018", what: "BA Visual Communication", where: "School of Art & Design", note: "Graduated with distinction." },
  ],
  skills: ["Brand identity", "Editorial design", "Typography", "Illustration", "Art direction", "Motion"],
  tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "After Effects", "Glyphs", "Procreate"],
  languages: ["Arabic — native", "English — fluent", "French — conversational"],
  awards: ["Type Directors Club, Certificate of Excellence — 2025", "European Design Awards, Silver — 2024"],
};
