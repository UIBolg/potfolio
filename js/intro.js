/* The opening.
   1. An empty card waits in the middle of the screen and Nagham grows up into it.
   2. The card settles, then slides to its place in the grid.
   3. The other cards come out from behind it.
   4. Text rises line by line, the flower opens, the dividers draw, the cat sits down.
   Any key, tap or scroll skips to the end. Clicking the name plays it again. */
{
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const OUT = "cubic-bezier(.16, 1, .3, 1)";
  const INOUT = "cubic-bezier(.7, 0, .15, 1)";
  const UNFOLD = "cubic-bezier(.5, .05, .1, 1)";

  /* Milliseconds. Change the pace here. */
  const T = { rise: 650, settle: 1150, move: 1300, home: 2050, unfold: 1360, text: 1980 };
  const CARDS = { head: 0, work: 0, nav: 50, ask: 110, bio: 170, links: 200 };   // when each card leaves
  const TEXT = { nav: 0, head: 60, ask: 140, work: 260, bio: 320, links: 260 };  // when its text starts

  const PULL = { bio: .2, links: 0 };   // the two small cards grow in place, the rest start behind the portrait

  let running = null;

  /* Wrap every word so it can rise from behind its own line. Returns words grouped by line. */
  function split(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (walker.currentNode.data.trim()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parts = document.createDocumentFragment();
      for (const bit of node.data.split(/(\s+)/)) {
        if (!bit.trim()) { parts.append(bit); continue; }
        const w = document.createElement("span"), s = document.createElement("span");
        w.className = "w"; s.textContent = bit; w.append(s); parts.append(w);
      }
      node.replaceWith(parts);
    }
    const words = $$(".w", el);
    const tops = [...new Set(words.map(w => Math.round(w.getBoundingClientRect().top / 8)))].sort((a, b) => a - b);
    return words.map(w => [w.firstChild, tops.indexOf(Math.round(w.getBoundingClientRect().top / 8))]);
  }

  function play() {
    if (running) return;
    const all = [];
    const run = (el, frames, delay, duration, easing = OUT, extra = {}) => {
      const a = el.animate(frames, { delay, duration, easing, fill: "backwards", ...extra });
      all.push(a);
      return a;
    };
    const box = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, top: r.top }; };

    /* Measure first, then animate */
    const face = $("#face"), photo = $("img", face);
    const f = box(face), p = box(photo);
    const cards = $$("[data-card]").map(el => [el, box(el)]);
    const texts = $$("[data-lines]");
    const before = texts.map(el => el.innerHTML);
    const lines = texts.map(split);

    /* 1 and 2: the portrait */
    const dx = innerWidth / 2 - f.x, dy = innerHeight / 2 - f.y;
    const big = Math.max(1, Math.min(1.32, innerHeight * .84 / f.h, innerWidth * .84 / f.w));
    const mid = s => `translate(${dx}px, ${dy}px) scale(${s})`;
    run(face, [
      { transform: mid(big), offset: 0 },
      { transform: mid(big), offset: T.rise / T.home, easing: INOUT },
      { transform: mid(1), offset: T.settle / T.home },
      { transform: mid(1), offset: T.move / T.home, easing: INOUT },
      { transform: "none", offset: 1 },
    ], 0, T.home, "linear");
    photo.style.transformOrigin = `50% ${f.top + f.h - p.top}px`;
    run(photo, [{ scale: .28 }, { scale: 1 }], 60, T.rise + 60, "cubic-bezier(.3, .7, .2, 1)");

    /* 3: the other cards come out from behind it */
    for (const [el, c] of cards) {
      const delay = T.unfold + CARDS[el.dataset.card];
      const pull = PULL[el.dataset.card] ?? .92;
      const fromX = (innerWidth / 2 - c.x) * pull, fromY = (innerHeight / 2 - c.y) * pull;
      run(el, [{ transform: `translate(${fromX}px, ${fromY}px) scale(.06)` }, { transform: "none" }], delay, 760, UNFOLD);
      run(el, [{ visibility: "hidden" }, { visibility: "hidden" }], 0, delay, "linear");
    }

    /* 4: what is written on them */
    texts.forEach((el, i) => {
      const start = T.text + TEXT[el.closest("[data-card]").dataset.card];
      const item = el.closest(".item");
      const row = item ? $$(".item").indexOf(item) * 110 : 0;
      for (const [word, line] of lines[i]) run(word, [{ transform: "translateY(125%)" }, { transform: "none" }], start + row + line * 95, 720);
    });
    $$("#bloom g").forEach((g, i, l) => run(g, [{ transform: "rotate(0deg) scale(0)" }, { transform: `rotate(${(i * 360) / l.length}deg) scale(1)` }], T.text + 180, 1100));
    $$(".item").forEach((it, i) => i && run(it, [{ transform: "scaleX(0)" }, { transform: "none" }], T.text + 200 + i * 110, 700, OUT, { pseudoElement: "::before" }));
    run($(".item.open .shot"), [{ opacity: 0 }, { opacity: 1 }], T.text - 60, 700, "ease-out");
    $$(".item.open .ph").forEach((ph, i) => run(ph, [{ translate: "0 40%" }, { translate: "0 0" }], T.text - 60 + i * 80, 900));
    [$(".item.open .go"), $(".ask > .ico"), $(".glasses")].forEach((el, i) => run(el, [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "none" }], T.text + 260 + i * 60, 500));
    run($(".hero .cat"), [
      { transform: "translateY(12%) scale(0)", offset: 0 },
      { transform: "translateY(-12%) scale(.98, 1.05)", offset: .55, easing: "ease-in" },
      { transform: "translateY(0) scale(1.05, .94)", offset: .8, easing: "ease-out" },
      { transform: "none", offset: 1 },
    ], T.text + 480, 560, "ease-out");
    $$("main > .sec, .foot").forEach(el => run(el, [{ opacity: 0 }, { opacity: 1 }], T.text, 500, "ease-out"));

    root.classList.remove("intro");

    const skip = () => all.forEach(a => a.finish());
    const events = ["keydown", "pointerdown", "wheel", "touchmove"];
    events.forEach(e => addEventListener(e, skip, { passive: true }));
    running = Promise.allSettled(all.map(a => a.finished)).then(() => {
      events.forEach(e => removeEventListener(e, skip));
      texts.forEach((el, i) => { el.innerHTML = before[i]; });
      photo.style.transformOrigin = "";
      running = null;
    });
  }

  if (root.classList.contains("intro")) {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const ready = Promise.all([$("#face img").decode().catch(() => {}), document.fonts.load("800 1em Urbanist"), document.fonts.load("italic 300 1em Urbanist")]);
    Promise.race([ready, wait(1800)]).then(() => {
      if (root.classList.contains("intro") && scrollY < 4) play();
      else root.classList.remove("intro");
    });
  }

  $(".name").addEventListener("click", e => {
    if (still.matches || scrollY > 4) return;   // from further down, the name just goes back to the top
    e.preventDefault();
    play();
  });
}
