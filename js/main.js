(() => {
  const D = window.SITE;
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- bind simple text ---------- */
  document.querySelectorAll("[data-bind]").forEach((n) => { n.textContent = D[n.dataset.bind] ?? ""; });
  document.title = `${D.name}, ${D.title}`;
  $("#year").textContent = new Date().getFullYear();

  /* The name, split into letters so it can move. Screen readers get the plain name. */
  const hero = $("#heroName");
  let k = 0;
  hero.setAttribute("aria-label", D.name);
  hero.innerHTML = D.name.trim().split(/\s+/).map((w) => `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch" style="--i:${k++}">${esc(c)}</span>`).join("")}</span>`).join(" ");

  /* ---------- project cards: a rounded square with 2 phones ---------- */
  /* Card colours come from the theme's tokens: olive is the green, terracotta the signal, burgundy the ink */
  const COLOR = { olive: ["var(--color-green)", "var(--color-green-soft)"], terracotta: ["var(--color-accent)", "var(--color-accent-soft)"], burgundy: ["var(--color-ink)", "var(--color-paper-3)"] };
  const INK = "var(--color-ink)", SHEET = "var(--color-sheet)";
  let uid = 0;
  function screenUI(x, y, dark, light) {
    const rows = [0, 1, 2].map((r) => `<circle cx="${x + 18}" cy="${y + 130 + r * 26}" r="8" style="fill:${light}"/><rect x="${x + 34}" y="${y + 124 + r * 26}" width="${56 - r * 10}" height="6" rx="3" style="fill:${dark}" opacity=".6"/><rect x="${x + 34}" y="${y + 134 + r * 26}" width="${30 + r * 6}" height="4" rx="2" style="fill:${dark}" opacity=".25"/>`).join("");
    return `<rect x="${x + 10}" y="${y + 30}" width="60" height="7" rx="3.5" style="fill:${dark}" opacity=".75"/><rect x="${x + 10}" y="${y + 43}" width="38" height="5" rx="2.5" style="fill:${dark}" opacity=".3"/>
      <rect x="${x + 10}" y="${y + 60}" width="100" height="52" rx="12" style="fill:${dark}"/><circle cx="${x + 92}" cy="${y + 76}" r="9" style="fill:${light}" opacity=".55"/><rect x="${x + 20}" y="${y + 94}" width="44" height="6" rx="3" style="fill:${light}" opacity=".85"/>
      ${rows}<rect x="${x + 10}" y="${y + 214}" width="100" height="20" rx="10" style="fill:${dark}"/>`;
  }
  function phone(x, y, dark, light, src) {
    const id = `s${uid++}`;
    const inner = src
      ? `<clipPath id="${id}"><rect x="${x + 6}" y="${y + 6}" width="108" height="236" rx="16"/></clipPath><image href="${esc(src)}" x="${x + 6}" y="${y + 6}" width="108" height="236" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id})"/>`
      : screenUI(x, y, dark, light);
    return `<rect x="${x}" y="${y}" width="120" height="248" rx="22" style="fill:${INK}"/><rect x="${x + 4}" y="${y + 4}" width="112" height="240" rx="19" style="fill:${SHEET}"/>${inner}<rect x="${x + 44}" y="${y + 10}" width="32" height="7" rx="3.5" style="fill:${INK}"/>`;
  }
  function cover(p) {
    const [bg, light] = COLOR[p.color] || COLOR.olive;
    const [a, b] = p.screens || [];
    return `<svg viewBox="0 0 400 400" aria-hidden="true"><rect width="400" height="400" style="fill:${bg}"/>
      <ellipse cx="200" cy="350" rx="130" ry="14" style="fill:${INK}" opacity=".18"/>
      <g class="ph ph-back">${phone(178, 62, bg, light, b)}</g>
      <g class="ph ph-front">${phone(102, 86, bg, light, a)}</g></svg>`;
  }

  /* Work: a fanned deck. The card in front is the one shown; the others lean away to each side. */
  const grid = $("#grid");
  const cards = D.projects.map((p, i) => {
    const li = el("li", "deck-card");
    li.innerHTML = `<button type="button" class="card-cover" aria-label="${esc(p.title)}">${cover(p)}</button>`;
    li.querySelector("button").addEventListener("click", () => (i === active ? openProject(p, i) : show(i)));
    grid.append(li);
    return li;
  });
  let active = 0;
  function show(n) {
    const N = cards.length;
    active = (n + N) % N;
    cards.forEach((c, i) => {
      let d = i - active;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      c.style.setProperty("--d", d);
      c.style.setProperty("--ad", Math.abs(d));
      c.classList.toggle("front", d === 0);
      const b = c.querySelector("button");
      b.setAttribute("aria-label", d === 0 ? `Open ${D.projects[i].title}` : `Show ${D.projects[i].title}`);
    });
    const p = D.projects[active];
    $("#deckTitle").textContent = p.title;
    $("#deckDesc").textContent = p.desc;
    $("#deckTools").innerHTML = [p.role, ...(p.tools || [])].map((t) => `<li>${esc(t)}</li>`).join("");
  }
  show(0);
  document.querySelectorAll(".deck-step").forEach((b) => b.addEventListener("click", () => show(active + +b.dataset.step)));
  $("#deckOpen").addEventListener("click", () => openProject(D.projects[active], active));
  $("#deck").addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { show(active + 1); cards[active].querySelector("button").focus(); e.preventDefault(); }
    if (e.key === "ArrowLeft") { show(active - 1); cards[active].querySelector("button").focus(); e.preventDefault(); }
  });
  let swipeX = null;
  $("#deck").addEventListener("pointerdown", (e) => { swipeX = e.clientX; });
  $("#deck").addEventListener("pointerup", (e) => { if (swipeX !== null && Math.abs(e.clientX - swipeX) > 50) show(active + (e.clientX < swipeX ? 1 : -1)); swipeX = null; });

  /* How I work: each step carries a small picture of itself */
  const VIS = [
    `<div class="v-ask"><p class="bubble ink">A pet management app</p><p class="bubble">Who uses it every day?</p><p class="bubble">What must it do first?</p><p class="bubble">Where do they get stuck?</p></div>`,
    `<div class="v-tokens">${["green", "accent", "ink", "water", "hedge"].map((c) => `<span style="background:var(--color-${c})"></span>`).join("")}<p><b>Radius</b> 12, 20, pill</p><p><b>Space</b> 4, 8, 16, 24</p></div>`,
    `<div class="v-frame"><i class="f-bar"></i><i class="f-top"></i><i></i><i class="f-short"></i><i class="f-tiles"><b></b><b></b><b></b></i><i class="f-cta"></i></div>`,
    `<div class="v-check"><p>Design review</p><ul><li>Flows approved by the client</li><li>Tested with users</li><li>Specs ready for developers</li></ul></div>`,
  ];
  $("#steps").innerHTML = D.process.map(([t, x], i) => `<li class="step"><div class="step-vis notebook" aria-hidden="true">${VIS[i] || ""}</div><h3>${esc(t)}</h3><p class="muted">${esc(x)}</p></li>`).join("");

  /* Footer: email with a copy key, and the places to find her */
  $("#footRows").innerHTML = [...D.links, ["Resume", "files/Nagham-Alhamad-CV.pdf"]]
    .map(([k, url]) => `<div><dt>${esc(k)}</dt><dd><a href="${esc(url)}"${k === "Resume" ? " download" : ' target="_blank" rel="noopener"'}>${k === "Resume" ? "Download PDF" : esc(url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a></dd></div>`).join("");
  const footHint = $("#footHint");
  $("#footCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); footHint.textContent = "Copied"; emit("email:copied", footHint); }
    catch { location.href = `mailto:${D.email}`; }
    setTimeout(() => (footHint.textContent = "Copy"), 1800);
  });

  /* The projects pinned on the hero map, a different mark for each */
  const SHAPES = ["disc", "diamond", "triangle"];
  const SPOTS = [[12, 18], [33, 10], [21, 31]];
  $("#pins").innerHTML = D.projects.map((p, i) => `<li class="pin" style="--x:${SPOTS[i % 3][0]}%;--y:${SPOTS[i % 3][1]}%"><button type="button" class="pin-btn"><i class="mark-${SHAPES[i % 3]}" aria-hidden="true"></i><span class="tag">${esc(p.title)}</span><span class="num tag-y">${esc(p.year.slice(0, 4))}</span></button></li>`).join("");
  $("#pins").querySelectorAll(".pin-btn").forEach((b, i) => b.addEventListener("click", () => openProject(D.projects[i], i)));

  const modal = $("#modal");
  function openProject(p) {
    $("#mCover").innerHTML = cover(p);
    $("#mMeta").innerHTML = `<span>${esc(p.category)}</span><span class="num">${esc(p.year)}</span>`;
    $("#mTitle").textContent = p.title;
    $("#mDesc").textContent = p.desc;
    $("#mFacts").innerHTML = [["Client", p.client], ["Role", p.role], ["Tools", (p.tools || []).join(", ")]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "Not given")}</dd></div>`).join("");
    modal.showModal();
    emit("project:open", modal);
  }
  modal.querySelector(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  /* ---------- about ---------- */
  $("#quick").innerHTML = D.quick.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("#likes").innerHTML = D.likes.map(([label, icon]) => `<li><img src="images/character/${esc(icon)}.webp" alt="" loading="lazy"><span>${esc(label)}</span></li>`).join("");

  /* Turnaround: drag, arrow keys or buttons turn the character */
  const stage = $("#turnStage"), views = [...stage.querySelectorAll("img")], label = $("#turnLabel");
  let view = 0;
  function turnTo(n) {
    view = (n + views.length) % views.length;
    views.forEach((v, j) => v.classList.toggle("on", j === view));
    const name = views[view].dataset.view;
    label.textContent = name;
    stage.setAttribute("aria-label", `Nagham's character, ${name.toLowerCase()} view. Drag, or use the left and right arrow keys, to turn her around.`);
  }
  document.querySelectorAll(".turn-btn").forEach((b) => b.addEventListener("click", () => turnTo(view + +b.dataset.step)));
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { turnTo(view + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { turnTo(view - 1); e.preventDefault(); }
  });
  let dragX = null, dragView = 0;
  stage.addEventListener("pointerdown", (e) => { dragX = e.clientX; dragView = view; stage.setPointerCapture(e.pointerId); stage.classList.add("dragging"); });
  stage.addEventListener("pointermove", (e) => { if (dragX !== null) turnTo(dragView + Math.round((e.clientX - dragX) / 40)); });
  const endDrag = () => { dragX = null; stage.classList.remove("dragging"); };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  /* ---------- CV ---------- */
  const timeline = (list, target) => list.forEach((r) => {
    $(target).append(el("li", "", `<span class="when">${esc(r.when)}</span>
      <div><p class="what">${esc(r.what)}</p><p class="where">${esc(r.where)}</p>${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}${r.points ? `<ul class="points">${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`));
  });
  timeline(D.experience, "#experienceList");
  timeline(D.education, "#education");
  const fill = (list, target) => list.forEach((t) => $(target).append(el("li", "", esc(t))));
  fill(D.skills, "#skills"); fill(D.tools, "#tools"); fill(D.softSkills, "#softSkills"); fill(D.courses, "#courses");
  $("#print").addEventListener("click", () => window.print());

  /* ---------- contact: the face reacts ---------- */
  const faces = [...document.querySelectorAll("#face img")];
  let moodTimer;
  const mood = (m, ms) => {
    faces.forEach((f) => f.classList.toggle("on", f.dataset.mood === m));
    clearTimeout(moodTimer);
    if (ms) moodTimer = setTimeout(() => mood("thoughtful"), ms);
  };
  D.links.forEach(([label, url]) => $("#socials").append(el("li", "", `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`)));
  const hint = $("#copyHint");
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); hint.textContent = "Copied"; mood("delighted", 2200); emit("email:copied", hint); }
    catch { location.href = `mailto:${D.email}`; }
    setTimeout(() => (hint.textContent = "Copy"), 1800);
  });

  const form = $("#form");
  form.addEventListener("focusin", () => mood("curious"));
  form.addEventListener("focusout", (e) => { if (!form.contains(e.relatedTarget)) mood("thoughtful"); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("input, textarea").forEach((f) => { const bad = !f.checkValidity(); f.classList.toggle("invalid", bad); if (bad) ok = false; });
    const note = $("#formNote");
    if (!ok) { note.classList.add("err"); note.textContent = "Please fill in every field with a valid email."; mood("curious"); emit("form:error", form.querySelectorAll(".invalid")); return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.message}\n\n${d.name} (${d.email})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(`Hello from ${d.name}`)}&body=${encodeURIComponent(body)}`;
    note.classList.remove("err"); note.textContent = "Opening your email app…";
    mood("delighted", 3500);
    emit("form:sent", note);
    form.reset();
  });

  /* ---------- nav: mark the section in view ---------- */
  const links = [...document.querySelectorAll("nav a")];
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((a) => (a.getAttribute("href") === `#${en.target.id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section").forEach((s) => io.observe(s));

  const top = $(".top");
  window.addEventListener("scroll", () => top.classList.toggle("scrolled", scrollY > 8), { passive: true });
})();
