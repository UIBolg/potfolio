# The Illuminated Codex ✦ portfolio

A portfolio for a graphic & visual designer, bound as a medieval illuminated manuscript.
Long before the word "designer" existed, scribes and illuminators ruled the grid, chose the
letterforms, ground the pigments and laid the gold. This site is built in their manner.

| Page | What happens there |
| --- | --- |
| **Incipit** (home) | Says up front that this is a portfolio. Your initial is painted as a gilded miniature, and the gold catches the light wherever the cursor moves. A quill writes your name in blackletter, and the title is *rubricated* in red, as scribes did. Below is a table of contents with folio numbers. In the margins, an ivy border grows down the page, a snail (a favourite creature in the margins of c. 1300) turns its eyes toward the cursor and hides when you get close, and a bird sings in square-note neumes when clicked. |
| **Opera** (projects) | Each project is an illuminated miniature: a diapered ground, a gold frame and its initial in gold leaf. Opening one turns it into a book spread with the story, your role, tools and the project's colours named as historical pigments. You can filter by chapter. |
| **Vita** (CV) | A rolled scroll (*rotulus*) that unrolls, with each role marked by a wax seal and the years set in Roman numerals (hover to see the modern year). Skills are shown as pigment pots: lapis lazuli, vermilion, verdigris and so on. One button prints a plain-paper copy. |
| **Epistola** (contact) | Visitors write a letter on ruled vellum. Pressing **Seal** folds it, stamps it with wax and sends it off to their mail app. |

Extra touches:
- The running head gives **today's date in the Roman calendar** (Kalends, Nones and Ides).
- Silk ribbon bookmarks turn the pages with a page-turn animation.
- **Light the candle** (bottom left) to read by candlelight. The room goes dark, the light follows your cursor, and a *palimpsest* appears: older text scraped from the vellum, showing through beneath.
- Respects `prefers-reduced-motion`, works with a keyboard, and adapts to phones and tablets.

## Make it yours

Everything personal lives in **`js/data.js`**: name, title, email, social links, projects (three colours each: gold, pattern, ground), CV entries, skills with their pigments, tools, languages and awards.

## Run it

No build step is needed. Open `index.html`, or serve the folder:

```bash
npx serve .
```

To publish it, enable **GitHub Pages** for the repository (Settings → Pages → deploy from branch).
