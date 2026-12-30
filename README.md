# potfolio

Nagham Alhamad's portfolio: a one-page site built around the illustrated character. Plain HTML, CSS and JavaScript, with nothing to install or build.

## See it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Where things are

| To change | Go to |
|---|---|
| Any text or link | `index.html` |
| Colours, sizes, spacing | the list at the top of `css/style.css` |
| Phone screens | `images/screens/` (585 × 1266 px, keep the same file names) |
| Character, cat and icons | `images/character/` |
| Resume | `files/Nagham-Alhamad-CV.pdf` |
| Speed and order of the opening | `T`, `CARDS` and `TEXT` at the top of `js/intro.js` |
| Project list, turning character, cat, copy button | `js/main.js` |

The phone screens are stand-ins drawn in each product's colours, not real screenshots.

## The opening

The character grows into an empty card, the card slides to its place, the other cards come out from behind it, and the text rises line by line. Any key, tap or scroll skips it. Clicking the name at the top of the page plays it again. It does not play for people who ask their device for less motion.
