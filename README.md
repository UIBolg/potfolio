# Portfolio — Nagham Alhamad

The portfolio of Nagham Alhamad, UI/UX designer. It is one scrolling page, starring her illustrated character, in the character's colours: cream, beige, olive, burgundy and terracotta.
It is plain HTML, CSS and JavaScript, with no build step.

- **Hero**: only the name, with the character standing beside it and her things (coffee, laptop, plant, books, palette) floating around her.
- **Work**: rounded square cards, each a solid colour with 2 phones. On hover the phones fan out. Click a card to open its details.
- **About**: the character turns around when you drag her or use the arrow buttons. Quick facts and "Away from the screen" interests follow.
- **Experience**: the CV, with skills and tools. "Download CV" prints a clean CV.
- **Contact**: the character's face reacts: curious while you type, delighted when you copy the email or send the form.

## Make it yours

All the text lives in `js/data.js`: name, bio, quick facts, interests, email, links, projects and CV.
Each project card takes a `color`: olive, terracotta or burgundy. To show real screens in the 2 phones, add `screens: ["images/a.png", "images/b.png"]` to that project.

The character pictures are in `images/character/`. Colours and the display font are variables at the top of `css/style.css` (`--display`, `--burgundy`, `--olive`, `--terracotta`, `--ink`).

## Run

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works).

## Animation

Animations use [Motion](https://motion.dev) (MIT). `js/vendor/motion.min.js` is a 15 KB build with only `animate`, `inView`, `stagger`, `hover` and `press`.
`js/motion.js` holds the animations: the name dropping in letter by letter, the character stepping in, her things following the mouse, scroll reveals, one full turn of the character the first time "About" is seen, the project window, and feedback on copy, form errors and button presses.
Nothing moves when the visitor's system asks for reduced motion, and the site still works if the file fails to load.

## Resume

`files/Nagham-Alhamad-CV.pdf` is the downloadable CV, linked from the nav and the Experience section. It is a copy of the original with the phone number taken out. Replace the file to update it; keep the same name.
