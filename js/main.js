(() => {
  const D = window.SITE;
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- bind simple text ---------- */
  document.querySelectorAll("[data-bind]").forEach((n) => { n.textContent = D[n.dataset.bind] ?? ""; });
  document.title = `${D.name} — ${D.title}`;
  $("#year").textContent = new Date().getFullYear();

  /* The name, split into letters so it can move. Screen readers get the plain name. */
  const hero = $("#heroName");
  let k = 0;
  hero.setAttribute("aria-label", D.name);
  hero.innerHTML = D.name.trim().split(/\s+/).map((w) => `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch" style="--i:${k++}">${esc(c)}</span>`).join("")}</span>`).join(" ");

  /* ---------- project cards: a rounded square with 2 phones ---------- */
  const COLOR = { olive: ["#6b7a4e", "#dfe5cf"], terracotta: ["#c86a3f", "#f6dccd"], burgundy: ["#6b2a2a", "#f0d6d0"] };
  let uid = 0;
  function screenUI(x, y, dark, light) {
    const rows = [0, 1, 2].map((r) => `<circle cx="${x + 18}" cy="${y + 130 + r * 26}" r="8" fill="${light}"/><rect x="${x + 34}" y="${y + 124 + r * 26}" width="${56 - r * 10}" height="6" rx="3" fill="${dark}" opacity=".6"/><rect x="${x + 34}" y="${y + 134 + r * 26}" width="${30 + r * 6}" height="4" rx="2" fill="${dark}" opacity=".25"/>`).join("");
    return `<rect x="${x + 10}" y="${y + 30}" width="60" height="7" rx="3.5" fill="${dark}" opacity=".75"/><rect x="${x + 10}" y="${y + 43}" width="38" height="5" rx="2.5" fill="${dark}" opacity=".3"/>
      <rect x="${x + 10}" y="${y + 60}" width="100" height="52" rx="12" fill="${dark}"/><circle cx="${x + 92}" cy="${y + 76}" r="9" fill="${light}" opacity=".55"/><rect x="${x + 20}" y="${y + 94}" width="44" height="6" rx="3" fill="${light}" opacity=".85"/>
      ${rows}<rect x="${x + 10}" y="${y + 214}" width="100" height="20" rx="10" fill="${dark}"/>`;
  }
  function phone(x, y, dark, light, src) {
    const id = `s${uid++}`;
    const inner = src
      ? `<clipPath id="${id}"><rect x="${x + 6}" y="${y + 6}" width="108" height="236" rx="16"/></clipPath><image href="${esc(src)}" x="${x + 6}" y="${y + 6}" width="108" height="236" preserveAspectRatio="xMidYMin slice" clip-path="url(#${id})"/>`
      : screenUI(x, y, dark, light);
    return `<rect x="${x}" y="${y}" width="120" height="248" rx="22" fill="#1d1a17"/><rect x="${x + 4}" y="${y + 4}" width="112" height="240" rx="19" fill="#fffdf8"/>${inner}<rect x="${x + 44}" y="${y + 10}" width="32" height="7" rx="3.5" fill="#1d1a17"/>`;
  }
  function cover(p) {
    const [bg, light] = COLOR[p.color] || COLOR.olive;
    const [a, b] = p.screens || [];
    return `<svg viewBox="0 0 400 400" aria-hidden="true"><rect width="400" height="400" fill="${bg}"/>
      <ellipse cx="200" cy="350" rx="130" ry="14" fill="#000" opacity=".16"/>
      <g class="ph ph-back">${phone(178, 62, bg, light, b)}</g>
      <g class="ph ph-front">${phone(102, 86, bg, light, a)}</g></svg>`;
  }

  const grid = $("#grid");
  D.projects.forEach((p, i) => {
    const li = el("li", "card");
    li.innerHTML = `<button type="button" class="card-cover" aria-label="Open ${esc(p.title)}">${cover(p)}</button>
      <div class="card-text">
        <p class="card-meta">${esc(p.category)} · ${esc(p.year)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="desc">${esc(p.desc)}</p>
        <ul class="tools">${(p.tools || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>`;
    li.querySelector("button").addEventListener("click", () => openProject(p, i));
    grid.append(li);
  });

  const modal = $("#modal");
  function openProject(p) {
    $("#mCover").innerHTML = cover(p);
    $("#mMeta").textContent = `${p.category} · ${p.year}`;
    $("#mTitle").textContent = p.title;
    $("#mDesc").textContent = p.desc;
    $("#mFacts").innerHTML = [["Client", p.client], ["Role", p.role], ["Tools", (p.tools || []).join(", ")]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "—")}</dd></div>`).join("");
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
  D.links.forEach(([label, url]) => $("#socials").append(el("li", "", `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`)));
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
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(`Hello from ${d.name}`)}&body=${encodeURIComponent(body)}`;
    note.classList.remove("err"); note.textContent = "Opening your email app…";
    mood("delighted", 3500);
    emit("form:sent", note);
    form.reset();
  });

  /* ---------- life: ribbons, falling leaves, hand-drawn underlines ---------- */
  const RIBBON = {
    skills: D.skills,
    hello: ["Let’s make something lovely", "Say hello", "Open to new projects", "Coffee is on me"],
  };
  document.querySelectorAll("[data-ribbon]").forEach((t) => {
    const once = RIBBON[t.dataset.ribbon].map((x) => `<span>${esc(x)}</span><b>✦</b>`).join("");
    t.innerHTML = once + once + once + once;
  });
  const LEAF = '<svg viewBox="0 0 40 60"><path d="M20 2C34 16 38 36 20 58 2 36 6 16 20 2Z"/><path d="M20 8V56" stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none"/></svg>';
  $("#leaves").innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="leaf" style="--x:${8 + i * 13}%;--d:${9 + (i % 3) * 3}s;--w:${i * -2.1}s;--s:${0.6 + (i % 4) * 0.18}">${LEAF}</i>`).join("");
  document.querySelectorAll(".sec h2").forEach((h) => h.insertAdjacentHTML("beforeend",
    '<svg class="squiggle" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12 C 40 2, 70 20, 110 10 S 180 2, 220 12 S 280 18, 296 8" pathLength="1"/></svg>'));

  /* Underlines draw themselves and the character peeks in when they come into view */
  const seenIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); seenIO.unobserve(en.target); }
  }), { threshold: 0.6 });
  document.querySelectorAll(".squiggle, .peek, .scene").forEach((n) => seenIO.observe(n));

  /* Cards lean toward the pointer */
  document.querySelectorAll(".card-cover").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
      c.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    });
    c.addEventListener("pointerleave", () => { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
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
