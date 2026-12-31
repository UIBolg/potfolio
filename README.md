# Portfolio — Minimal · Mint

The portfolio of Nagham Alhamad, UI/UX designer, in a soft, editorial style: ivory, sage, champagne and lavender satin.
It is plain HTML, CSS and JavaScript, with no build step.

- **Home**: your name, your title, a short intro and an index of the other pages.
- **Projects**: a filterable grid. Click a project to open its details.
- **CV**: experience, education, skills, tools, languages and awards. "Download PDF" prints a clean CV.
- **Contact**: the email address copies with one click, plus social links and a form that opens the visitor's email app.

## Make it yours

All the text lives in `js/data.js`: your name, title, email, links, projects and CV.
Each project gets a generated satin cover (set `fabric` to sage, mint, champagne, lavender or blush). To use a real image instead, put it in an `images/` folder and add `image: "images/file.jpg"` to that project.

Colours are set as variables at the top of `css/style.css` (`--sage`, `--sage-deep`, `--gold`, `--champagne`, `--lavender`, `--ink`).

## Run

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works).

## Animation

Animations use [Motion](https://motion.dev) (MIT). `js/vendor/motion.min.js` is a 15 KB build with only `animate`, `inView`, `stagger`, `hover` and `press`.
`js/motion.js` holds every animation: page changes, scroll reveals, the project window, and feedback on copy, form errors and button presses.
Nothing moves when the visitor's system asks for reduced motion, and the site still works if the file fails to load.

## Resume

`files/Nagham-Alhamad-CV.pdf` is the downloadable CV, linked from the nav and the CV page. It is a copy of the original with the phone number taken out. Replace the file to update it; keep the same name.
