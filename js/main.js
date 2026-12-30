/* Projects list, the cat, the turning character and the copy button. */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  /* A flower of olive leaves on the headline card */
  const LEAVES = 14;
  $("#bloom").innerHTML = Array.from({ length: LEAVES }, (_, i) =>
    `<g transform="rotate(${(i * 360) / LEAVES})"><path d="M0 0C-13-18-11-42 0-57C11-42 13-18 0 0ZM0 0V-48"/></g>`).join("");

  /* Projects: one is always open */
  const items = $$("#acc .item");
  items.forEach(item => $("button", item).addEventListener("click", () => {
    items.forEach(i => {
      i.classList.toggle("open", i === item);
      $("button", i).setAttribute("aria-expanded", i === item);
    });
  }));

  /* The cat answers in the languages on Nagham's bookshelf */
  const MEOWS = [["Meow", "en"], ["Мяу", "ru"], ["Miyav", "tr"], ["Miau", "es"]];
  let said = 0;
  $$(".cat").forEach(cat => {
    const bubble = $(".meow", cat);
    let timer;
    cat.addEventListener("click", () => {
      const [text, lang] = MEOWS[said++ % MEOWS.length];
      bubble.textContent = text;
      bubble.lang = lang;
      bubble.classList.add("on");
      clearTimeout(timer);
      timer = setTimeout(() => bubble.classList.remove("on"), 1600);
      if (!still.matches) {
        $("img", cat).animate(
          [{ translate: "0 0", scale: "1.05 .92" }, { translate: "0 -18%", scale: ".97 1.04", offset: .4, easing: "ease-in" }, { translate: "0 0", scale: "1.04 .95", offset: .8 }, { translate: "0 0", scale: "1 1" }],
          { duration: 460, easing: "ease-out" });
      }
    });
  });

  /* Turn the character: drag, or use the two buttons */
  const views = $$("#stage img");
  const ORDER = [[0, 1], [1, 1], [2, 1], [3, 1], [2, -1], [1, -1]]; // the other half of the turn is mirrored
  let at = 0;
  const show = n => {
    at = (n + ORDER.length) % ORDER.length;
    const [v, flip] = ORDER[at];
    views.forEach((img, i) => { img.classList.toggle("on", i === v); img.style.scale = `${flip} 1`; });
  };
  $$("#turn .round").forEach(b => b.addEventListener("click", () => show(at + Number(b.dataset.step))));
  const stage = $("#stage");
  let from = null, start = 0;
  stage.addEventListener("pointerdown", e => { from = e.clientX; start = at; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", e => { if (from !== null) show(start + Math.round((e.clientX - from) / 55) + ORDER.length * 9); });
  ["pointerup", "pointercancel"].forEach(t => stage.addEventListener(t, () => { from = null; }));

  /* Copy the email address */
  const copy = $("#copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($(".email").textContent);
      copy.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren($(".email"));
      copy.textContent = "Selected, now copy it";
    }
    setTimeout(() => { copy.textContent = "Copy email"; }, 2000);
  });
}
