/* Motion (motion.dev) — animations that explain a change.
   Uses the small build in js/vendor/motion.min.js. Nothing moves when the
   visitor asks the system to reduce motion. */
(() => {
  const M = window.Motion;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!M || reduce) return;
  const { animate, inView, stagger, press } = M;
  const ease = [0.2, 0.7, 0.1, 1];
  const up = (y = 16) => ({ opacity: [0, 1], transform: [`translateY(${y}px)`, "none"] });

  /* Reveal items once, as they scroll into view */
  const seen = new WeakSet();
  function revealOnScroll(selector, root, delayStep = 0.08) {
    root.querySelectorAll(selector).forEach((el, i) => {
      if (seen.has(el)) return;
      seen.add(el);
      el.style.opacity = "0";
      inView(el, () => {
        animate(el, up(20), { duration: 0.7, delay: (i % 4) * delayStep, ease }).finished.then(() => { el.style.opacity = ""; });
      }, { amount: 0.2 });
    });
  }

  /* Page change: the new page rises in, then its parts follow */
  document.addEventListener("page:shown", ({ detail: page }) => {
    animate(page, { opacity: [0, 1] }, { duration: 0.45, ease });
    if (page.id === "home") {
      animate(".hero .line > *", { transform: ["translateY(105%)", "none"] }, { duration: 1, delay: stagger(0.1), ease });
      animate(".hero-foot, .index li", up(14), { duration: 0.7, delay: stagger(0.07, { startDelay: 0.35 }), ease });
    } else {
      animate(page.querySelector(".head"), up(12), { duration: 0.6, ease });
    }
    revealOnScroll(".card", page, 0);
    revealOnScroll(".timeline > li, .cv-side h3, .cv-side ul", page);
    if (page.id === "contact") animate(".contact > *", up(18), { duration: 0.7, delay: stagger(0.12, { startDelay: 0.1 }), ease });
  });

  /* Project window opens from where it sits, then its text follows */
  document.addEventListener("project:open", ({ detail: modal }) => {
    animate(modal, { opacity: [0, 1], transform: ["translateY(24px) scale(.98)", "none"] }, { duration: 0.5, ease });
    animate(modal.querySelectorAll(".m-body > *"), up(10), { duration: 0.5, delay: stagger(0.05, { startDelay: 0.15 }), ease });
  });

  /* Feedback */
  document.addEventListener("email:copied", ({ detail: hint }) => {
    animate(hint, { transform: ["scale(1)", "scale(1.18)", "scale(1)"] }, { duration: 0.4, ease });
  });
  document.addEventListener("form:sent", ({ detail: note }) => animate(note, up(6), { duration: 0.4, ease }));
  document.addEventListener("form:error", ({ detail: fields }) => {
    fields.forEach((f) => animate(f, { transform: ["translateX(0)", "translateX(-6px)", "translateX(6px)", "translateX(-3px)", "translateX(0)"] }, { duration: 0.4 }));
  });

  /* Press: buttons and links give way slightly under the pointer */
  press(".btn, .filters button, .email, .socials a, nav a, .cover-btn", (el) => {
    animate(el, { transform: "scale(.97)" }, { duration: 0.12 });
    return () => animate(el, { transform: "scale(1)" }, { duration: 0.3, ease });
  });
})();
