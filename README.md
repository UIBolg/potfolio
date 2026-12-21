# The Night Atelier ✦ portfolio

A portfolio for a graphic & visual designer, built as a studio that only opens after dark.

| Page | What happens there |
| --- | --- |
| **Threshold** (home) | Hundreds of fireflies swarm together to write your name. Move the cursor (your *lantern*) and they scatter, then drift back. Click to make them burst. The lantern also shows hidden notes and sketches drawn in invisible ink. |
| **Projects**: *The Cabinet of Bottled Dreams* | Each project is a glass jar on a shelf, holding a swirl of generative light in that project's colours. Hover to tilt the jar and lift its cork. Click to uncork it and read the full story, with the project's palette. You can filter by discipline. |
| **CV**: *The Chronicle in Constellations* | Your career as a constellation. Each stop is a star that lights up as you scroll. Skills fill up like vials. The **Download** button prints a clean, plain-paper CV. |
| **Contact**: *The Paper Bird Post Office* | Visitors write a letter on parchment. When they seal it, the letter folds into a paper bird and flies away, then their mail app opens with the message filled in. |

More touches:
- The little moon in the header shows **tonight's real moon phase**, and the letter is dated with it.
- Press **L** to put out the lantern.
- Respects `prefers-reduced-motion`, works with a keyboard, and adapts to phones and tablets.

## Make it yours

Everything personal lives in **`js/data.js`**: your name, title, email, projects (with three glow colours per jar), CV entries, skills, tools, languages and awards. The social links are in the *Contact* section of `index.html`.

## Run it

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

To publish it, enable **GitHub Pages** for the repository (Settings → Pages → deploy from branch).
