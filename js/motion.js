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

  /* Hero: the letters drop in one by one, then she steps in and her things pop up around her */
  animate("#heroName .ch", { opacity: [0, 1], transform: ["translateY(-60%) rotate(-8deg)", "none"] }, { duration: 0.7, delay: stagger(0.04), ease: [0.3, 1.6, 0.5, 1] });
  animate(".me-img", { opacity: [0, 1], transform: ["translateY(40px)", "none"] }, { duration: 0.9, delay: 0.25, ease }).finished.then(() => { document.querySelector(".me-img").style.transform = ""; });
  animate(".float", { opacity: [0, 1], scale: [0.4, 1] }, { duration: 0.6, delay: stagger(0.09, { startDelay: 0.7 }), ease: [0.3, 1.5, 0.5, 1] });

  /* The cat walks in from the left in little hops, then sits down at her feet */
  const cat = document.getElementById("cat"), catImg = cat.querySelector("img");
  const walkIn = () => {
    cat.classList.remove("idle");
    cat.style.transform = "";
    const dist = cat.getBoundingClientRect().right + 40;
    const hops = 7, dur = 2.8;
    animate(cat, { transform: [`translateX(${-dist}px)`, "none"] }, { duration: dur, ease: [0.4, 0, 0.3, 1] });
    animate(catImg, { transform: ["translateY(0) rotate(4deg)", "translateY(-14%) rotate(-3deg)", "translateY(0) rotate(4deg)"] }, { duration: dur / hops, repeat: hops - 1, ease: "easeOut" })
      .finished.then(() => animate(catImg, { transform: ["scale(1.06, .92)", "scale(.98, 1.03)", "none"] }, { duration: 0.5, ease }).finished)
      .then(() => { catImg.style.transform = ""; cat.style.transform = ""; cat.classList.add("idle"); });
  };
  cat.style.transform = "translateX(-200vw)";
  setTimeout(walkIn, 900);
  /* Tap or hover the cat and it does a happy hop */
  const hop = () => cat.classList.contains("idle") && animate(catImg, { transform: ["none", "translateY(-10%) rotate(-4deg)", "none"] }, { duration: 0.5, ease });
  cat.addEventListener("pointerenter", hop);

  /* Her things drift away from the pointer, at different depths */
  const me = document.getElementById("me");
  const floats = [...me.querySelectorAll(".float")];
  let raf = 0, px = 0, py = 0;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      floats.forEach((f) => { const d = +f.dataset.depth; f.style.transform = `translate(${(-px * d).toFixed(1)}px, ${(-py * d).toFixed(1)}px)`; });
    });
  }, { passive: true });

  /* Reveal parts once, as they scroll into view */
  function reveal(selector, step = 0.08) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.opacity = "0";
      inView(el, () => {
        animate(el, up(22), { duration: 0.7, delay: (i % 3) * step, ease }).finished.then(() => { el.style.opacity = ""; el.style.transform = ""; });
      }, { amount: 0.15 });
    });
  }
  reveal(".sec .head");
  reveal(".card, .turn, .about-text, .likes li, .timeline > li, .cv-side h3, .cv-side ul, .contact > *");

  /* The first time "About" is seen, she turns all the way round once */
  const stage = document.getElementById("turnStage");
  const right = document.querySelector('.turn-btn[data-step="1"]');
  inView(stage, () => {
    let n = 0;
    const t = setInterval(() => { right.click(); if (++n === 4) clearInterval(t); }, 380);
    stage.addEventListener("pointerdown", () => clearInterval(t), { once: true });
  }, { amount: 0.6 });

  /* Project window opens, then its text follows */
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
  press(".btn, .email, .socials a, nav a, .turn-btn, .scroll-cue", (el) => {
    animate(el, { transform: "scale(.97)" }, { duration: 0.12 });
    return () => animate(el, { transform: "scale(1)" }, { duration: 0.3, ease });
  });
})();
