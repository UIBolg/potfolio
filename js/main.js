(() => {
  const D = window.SITE;
  const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- bind simple text ---------- */
  const parts = D.name.trim().split(/\s+/);
  const bind = { ...D, first: parts[0], last: parts.slice(1).join(" ") || "" };
  document.querySelectorAll("[data-bind]").forEach((n) => { n.textContent = bind[n.dataset.bind] ?? ""; });
  document.title = `${D.name} — ${D.title}`;
  $("#year").textContent = new Date().getFullYear();
  $("#status").textContent = D.status || "";

  /* ---------- satin covers ---------- */
  const FABRIC = {
    sage:      ["#a9bf9b", "#eef4e6", "#5d7552"],
    mint:      ["#b4d9c2", "#f0f9f3", "#5b927a"],
    champagne: ["#d5c09c", "#fbf1dd", "#8b7150"],
    lavender:  ["#b9a5d8", "#f1eafb", "#6c5a92"],
    blush:     ["#e4b7a7", "#fbeae3", "#9a6152"],
  };
  let uid = 0;
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  /* a floating phone with a skeleton UI, tinted to the fabric */
  function phone(dark, light) {
    const rows = [0, 1, 2].map((k) => `<circle cx="172" cy="${162 + k * 24}" r="7" fill="${light}"/><rect x="186" y="${157 + k * 24}" width="${52 - k * 10}" height="5" rx="2.5" fill="${dark}" opacity=".55"/><rect x="186" y="${165 + k * 24}" width="${30 + k * 6}" height="4" rx="2" fill="${dark}" opacity=".25"/>`).join("");
    return `<g transform="rotate(-6 200 150)"><rect x="146" y="36" width="108" height="228" rx="20" fill="#000" opacity=".12" transform="translate(6 10)"/>
      <rect x="146" y="36" width="108" height="228" rx="20" fill="#fffdf8"/><rect x="186" y="44" width="28" height="6" rx="3" fill="${dark}" opacity=".18"/>
      <rect x="158" y="62" width="50" height="6" rx="3" fill="${dark}" opacity=".7"/><rect x="158" y="74" width="34" height="4" rx="2" fill="${dark}" opacity=".3"/>
      <rect x="158" y="90" width="84" height="50" rx="10" fill="${dark}" opacity=".85"/><circle cx="226" cy="104" r="8" fill="${light}" opacity=".5"/><rect x="166" y="124" width="40" height="5" rx="2.5" fill="${light}" opacity=".8"/>
      ${rows}<rect x="158" y="234" width="84" height="18" rx="9" fill="${dark}" opacity=".9"/></g>`;
  }
  function satin(p, i) {
    const [base, light, dark] = FABRIC[p.fabric] || FABRIC.sage;
    const r = rng(97 + i * 131), id = `f${uid++}`;
    let folds = "";
    for (let k = 0; k < 7; k++) {
      const y = -40 + k * 58 + r() * 30, a = 40 + r() * 90, w = 26 + r() * 34, tilt = (r() - .5) * 120;
      const d = `M-80 ${y} C 60 ${y - a}, 160 ${y + a + tilt}, 260 ${y + tilt * .4} S 420 ${y - a * .6}, 500 ${y + 10}
                 L500 ${y + 10 + w} C 400 ${y + w - a * .4}, 330 ${y + w + a * .5}, 250 ${y + w + tilt * .4} S 40 ${y + w - a}, -80 ${y + w} Z`;
      folds += `<path d="${d}" fill="${k % 2 ? dark : light}" opacity="${k % 2 ? .55 : .9}"/>`;
    }
    return `<defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
      <radialGradient id="${id}v" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${dark}" stop-opacity=".35"/></radialGradient></defs>
      <rect width="400" height="300" fill="${base}"/><g filter="url(#${id})">${folds}</g><rect width="400" height="300" fill="url(#${id}v)"/>${phone(dark, light)}`;
  }
  const cover = (p, i) => p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy">`
    : `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${satin(p, i)}</svg>`;

  /* ---------- projects ---------- */
  const grid = $("#grid");
  D.projects.forEach((p, i) => {
    const li = el("li", "card");
    li.dataset.cat = p.category;
    const no = String(i + 1).padStart(2, "0");
    li.innerHTML = `<button type="button" class="cover-btn" aria-label="Open ${esc(p.title)}" tabindex="-1">
        <div class="cover">${cover(p, i)}</div>
      </button>
      <div class="info">
        <div class="info-top"><span class="no">${no}</span><span class="tag">${esc(p.category)}</span><span class="year">${esc(p.year)}</span></div>
        <h4>${esc(p.title)}</h4>
        <p class="desc">${esc(p.desc)}</p>
        <dl class="facts"><div><dt>Role</dt><dd>${esc(p.role || "—")}</dd></div><div><dt>Client</dt><dd>${esc(p.client || "—")}</dd></div></dl>
        <ul class="tools">${(p.tools || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <button type="button" class="btn ghost open">View project <span aria-hidden="true">→</span></button>
      </div>`;
    li.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => openProject(p, i)));
    grid.append(li);
  });

  const cats = ["All", ...new Set(D.projects.map((p) => p.category))];
  const filters = $("#filters");
  if (cats.length <= 2) filters.hidden = true;
  cats.forEach((c, i) => {
    const b = el("button", "", esc(c));
    b.type = "button";
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      grid.querySelectorAll(".card").forEach((card) => { card.hidden = c !== "All" && card.dataset.cat !== c; });
    });
    filters.append(b);
  });

  const modal = $("#modal");
  function openProject(p, i) {
    $("#mCover").innerHTML = cover(p, i);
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

  /* ---------- CV ---------- */
  const timeline = (list, target) => list.forEach((r) => {
    $(target).append(el("li", "", `<span class="when">${esc(r.when)}</span>
      <div><p class="what">${esc(r.what)}</p><p class="where">${esc(r.where)}</p>${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}${r.points ? `<ul class="points">${r.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`));
  });
  timeline(D.experience, "#experience");
  timeline(D.education, "#education");
  const fill = (list, target) => list.forEach((t) => $(target).append(el("li", "", esc(t))));
  fill(D.skills, "#skills"); fill(D.tools, "#tools"); fill(D.softSkills, "#softSkills"); fill(D.courses, "#courses");
  $("#print").addEventListener("click", () => window.print());

  /* ---------- contact ---------- */
  D.links.forEach(([label, url]) => $("#socials").append(el("li", "", `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">↗</span></a>`)));
  const hint = $("#copyHint");
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(D.email); hint.textContent = "Copied"; emit("email:copied", hint); }
    catch { location.href = `mailto:${D.email}`; }
    setTimeout(() => (hint.textContent = "Copy"), 1800);
  });

  const form = $("#form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("input, textarea").forEach((f) => { const bad = !f.checkValidity(); f.classList.toggle("invalid", bad); if (bad) ok = false; });
    const note = $("#formNote");
    if (!ok) { note.style.color = "#c25b5b"; note.textContent = "Please fill in every field with a valid email."; emit("form:error", form.querySelectorAll(".invalid")); return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(`Hello from ${d.name}`)}&body=${encodeURIComponent(body)}`;
    note.style.color = ""; note.textContent = "Opening your email app…";
    emit("form:sent", note);
    form.reset();
  });

  /* ---------- router ---------- */
  const pages = [...document.querySelectorAll("[data-page]")];
  const links = [...document.querySelectorAll("nav a")];
  function route() {
    const id = (location.hash || "#home").slice(1);
    const target = pages.find((p) => p.id === id) || pages[0];
    pages.forEach((p) => (p.hidden = p !== target));
    links.forEach((a) => {
      if (a.getAttribute("href") === `#${target.id}`) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    window.scrollTo({ top: 0, behavior: "instant" });
    emit("page:shown", target);
  }
  window.addEventListener("hashchange", route);
  route();

  const top = $(".top");
  window.addEventListener("scroll", () => top.classList.toggle("scrolled", scrollY > 8), { passive: true });
})();
