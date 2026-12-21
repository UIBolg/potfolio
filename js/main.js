(() => {
  const D = window.SITE;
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

  /* ---------- generated minimal covers ---------- */
  const C = { wash: "#e6f7ee", mint: "#a8ecc9", mid: "#6fd8a6", deep: "#2fae78", ink: "#0f2a20", white: "#ffffff" };
  const covers = {
    circle: () => `<rect width="400" height="300" fill="${C.wash}"/><circle cx="200" cy="150" r="92" fill="${C.mint}"/><circle cx="240" cy="150" r="92" fill="${C.deep}" style="mix-blend-mode:multiply" opacity=".55"/><circle cx="200" cy="150" r="5" fill="${C.ink}"/>`,
    arch: () => `<rect width="400" height="300" fill="${C.mint}"/><path d="M130 300V170a70 70 0 0 1 140 0v130z" fill="${C.wash}"/><path d="M165 300V185a35 35 0 0 1 70 0v115z" fill="${C.deep}"/><circle cx="300" cy="70" r="18" fill="${C.white}"/>`,
    grid: () => { let s = `<rect width="400" height="300" fill="${C.white}"/>`; const fills = [C.wash, C.mint, C.mid, C.deep];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { const k = (x * 7 + y * 3) % 5; if (k < 4) s += `<rect x="${50 + x * 52}" y="${45 + y * 54}" width="40" height="40" rx="${k % 2 ? 20 : 6}" fill="${fills[k]}"/>`; }
      return s; },
    wave: () => { let s = `<rect width="400" height="300" fill="${C.wash}"/>`;
      [C.mint, C.mid, C.deep, C.ink].forEach((f, i) => { const y = 120 + i * 40; s += `<path d="M0 ${y} C 70 ${y - 40}, 130 ${y + 40}, 200 ${y} S 330 ${y - 40}, 400 ${y} V300 H0z" fill="${f}" opacity="${i === 3 ? .9 : 1}"/>`; });
      return s; },
    stack: () => `<rect width="400" height="300" fill="${C.mint}"/><g transform="rotate(-8 200 150)"><rect x="120" y="70" width="150" height="190" rx="6" fill="${C.white}"/><rect x="138" y="96" width="80" height="8" rx="4" fill="${C.deep}"/><rect x="138" y="114" width="110" height="4" rx="2" fill="${C.mid}"/><rect x="138" y="124" width="96" height="4" rx="2" fill="${C.mid}"/></g><rect x="150" y="50" width="150" height="190" rx="6" fill="${C.deep}"/><rect x="172" y="80" width="70" height="10" rx="5" fill="${C.white}"/><rect x="172" y="100" width="106" height="5" rx="2.5" fill="${C.mint}"/><rect x="172" y="112" width="92" height="5" rx="2.5" fill="${C.mint}"/><circle cx="225" cy="185" r="28" fill="${C.mint}"/>`,
    phone: () => `<rect width="400" height="300" fill="${C.mint}"/><circle cx="300" cy="80" r="46" fill="${C.wash}"/><rect x="148" y="40" width="112" height="230" rx="22" fill="${C.ink}"/><rect x="155" y="47" width="98" height="216" rx="16" fill="${C.white}"/><rect x="167" y="66" width="74" height="44" rx="10" fill="${C.deep}"/><rect x="167" y="120" width="50" height="6" rx="3" fill="${C.mid}"/>${[0, 1, 2].map((i) => `<circle cx="174" cy="${146 + i * 26}" r="7" fill="${C.wash}"/><rect x="188" y="${142 + i * 26}" width="${48 - i * 8}" height="8" rx="4" fill="${C.mint}"/>`).join("")}<rect x="167" y="228" width="74" height="22" rx="11" fill="${C.mid}"/>`,
    chart: () => { let s = `<rect width="400" height="300" fill="${C.white}"/><rect x="40" y="40" width="320" height="220" rx="14" fill="${C.wash}"/>`;
      [70, 120, 95, 160, 135, 190].forEach((h, i) => { s += `<rect x="${78 + i * 44}" y="${232 - h}" width="26" height="${h}" rx="6" fill="${i === 5 ? C.deep : i % 2 ? C.mid : C.mint}"/>`; });
      return s + `<path d="M91 150 L135 118 L179 132 L223 86 L267 100 L311 60" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="311" cy="60" r="6" fill="${C.ink}"/>`; },
    split: () => `<rect width="400" height="300" fill="${C.white}"/><rect x="200" width="200" height="300" fill="${C.deep}"/>${[0, 1, 2].map((i) => `<rect x="${92 + i * 80}" y="95" width="56" height="110" rx="4" fill="${[C.mint, C.wash, C.mid][i]}" stroke="${C.ink}" stroke-opacity=".08"/>`).join("")}`,
  };
  const cover = (p) => p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy">`
    : `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(covers[p.shape] || covers.circle)()}</svg>`;

  /* ---------- projects ---------- */
  const grid = $("#grid");
  D.projects.forEach((p, i) => {
    const li = el("li", "card");
    li.dataset.cat = p.category;
    li.innerHTML = `<button type="button" aria-label="Open ${esc(p.title)}">
      <div class="cover">${cover(p)}<span class="view">View project</span></div>
      <div class="meta"><h4>${esc(p.title)}</h4><span class="cat">${esc(p.category)} · ${p.year}</span></div>
    </button>`;
    li.querySelector("button").addEventListener("click", () => openProject(p));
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
  function openProject(p) {
    $("#mCover").innerHTML = cover(p);
    $("#mMeta").textContent = `${p.category} · ${p.year}`;
    $("#mTitle").textContent = p.title;
    $("#mDesc").textContent = p.desc;
    $("#mFacts").innerHTML = [["Client", p.client], ["Role", p.role], ["Tools", (p.tools || []).join(", ")]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "—")}</dd></div>`).join("");
    modal.showModal();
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
    try { await navigator.clipboard.writeText(D.email); hint.textContent = "Copied"; }
    catch { location.href = `mailto:${D.email}`; }
    setTimeout(() => (hint.textContent = "Copy"), 1800);
  });

  const form = $("#form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("input, textarea").forEach((f) => { const bad = !f.checkValidity(); f.classList.toggle("invalid", bad); if (bad) ok = false; });
    const note = $("#formNote");
    if (!ok) { note.style.color = "#c25b5b"; note.textContent = "Please fill in every field with a valid email."; return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.message}\n\n— ${d.name} (${d.email})`;
    location.href = `mailto:${D.email}?subject=${encodeURIComponent(`Hello from ${d.name}`)}&body=${encodeURIComponent(body)}`;
    note.style.color = ""; note.textContent = "Opening your email app…";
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
  }
  window.addEventListener("hashchange", route);
  route();

  const top = $(".top");
  window.addEventListener("scroll", () => top.classList.toggle("scrolled", scrollY > 8), { passive: true });
})();
