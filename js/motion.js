/* Motion (motion.dev): once, in view, transforms and opacity only.
   Uses the small build in js/vendor/motion.min.js. With reduced motion or no
   script, everything is already in place: the name set, the pins down, the cat sitting. */
(() => {
  const M = window.Motion;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!M || reduce) return;
  const { animate, inView, stagger, press } = M;
  const ease = [0.16, 1, 0.3, 1];

  /* The name drops in letter by letter, then she settles */
  animate("#heroName .ch", { opacity: [0, 1], transform: ["translateY(-40%) rotate(-6deg)", "none"] }, { duration: 0.6, delay: stagger(0.035), ease: [0.3, 1.5, 0.5, 1] });
  animate(".me-img", { opacity: [0, 1], transform: ["translateY(24px)", "none"] }, { duration: 0.8, delay: 0.2, ease });

  /* The pins land in order */
  animate(".pin", { opacity: [0, 1], transform: ["translateY(-14px)", "none"] }, { duration: 0.5, delay: stagger(0.15, { startDelay: 0.6 }), ease: [0.3, 1.4, 0.5, 1] });

  /* Signature: the cat walks the dashed route across the map in little hops and sits at her feet */
  const cat = document.getElementById("cat"), catImg = cat.querySelector("img"), route = document.getElementById("route");
  const walk = () => {
    cat.classList.remove("idle");
    const dist = cat.getBoundingClientRect().right + 40;
    const hops = 8, dur = 3;
    animate(route, { transform: ["scaleX(0)", "scaleX(1)"] }, { duration: dur * 0.9, ease: [0.4, 0, 0.3, 1] });
    animate(cat, { transform: [`translateX(${-dist}px)`, "none"] }, { duration: dur, ease: [0.4, 0, 0.3, 1] });
    animate(catImg, { transform: ["translateY(0) rotate(4deg)", "translateY(-14%) rotate(-3deg)", "translateY(0) rotate(4deg)"] }, { duration: dur / hops, repeat: hops - 1, ease: "easeOut" })
      .finished.then(() => animate(catImg, { transform: ["scale(1.06, .92)", "scale(.98, 1.03)", "none"] }, { duration: 0.5, ease }).finished)
      .then(() => { catImg.style.transform = ""; cat.style.transform = ""; cat.classList.add("idle"); });
  };
  cat.style.transform = "translateX(-200vw)";
  route.style.transform = "scaleX(0)";
  setTimeout(() => { cat.style.transform = ""; walk(); }, 900);
  cat.addEventListener("pointerenter", () => cat.classList.contains("idle") && animate(catImg, { transform: ["none", "translateY(-10%) rotate(-4deg)", "none"] }, { duration: 0.5, ease }));

  /* The one reveal: entries open as they come into view */
  document.querySelectorAll(".step, .sheet, .turn, .deck").forEach((el, i) => {
    inView(el, () => {
      animate(el, { opacity: [0.001, 1], transform: ["translateY(20px)", "none"] }, { duration: 0.6, delay: (i % 3) * 0.08, ease })
        .finished.then(() => { el.style.opacity = ""; el.style.transform = ""; });
    }, { amount: 0.15 });
  });

  /* The first time "About" is seen, she turns all the way round once */
  const stage = document.getElementById("turnStage");
  const right = document.querySelector('.turn-btn[data-step="1"]');
  inView(stage, () => {
    let n = 0;
    const t = setInterval(() => { right.click(); if (++n === 4) clearInterval(t); }, 380);
    stage.addEventListener("pointerdown", () => clearInterval(t), { once: true });
  }, { amount: 0.6 });

  /* The project window opens */
  document.addEventListener("project:open", ({ detail: modal }) => {
    animate(modal, { opacity: [0, 1], transform: ["translateY(16px)", "none"] }, { duration: 0.4, ease });
  });

  /* Feedback */
  document.addEventListener("email:copied", ({ detail: hint }) => animate(hint, { transform: ["scale(1)", "scale(1.15)", "scale(1)"] }, { duration: 0.35, ease }));
  document.addEventListener("form:error", ({ detail: fields }) => {
    fields.forEach((f) => animate(f, { transform: ["translateX(0)", "translateX(-5px)", "translateX(5px)", "translateX(0)"] }, { duration: 0.35 }));
  });
})();
