/* ==========================================================
   THE ILLUMINATED CODEX — the scribe's workings
   ========================================================== */
{
  const D = window.CODEX;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const routes = ["home", "projects", "cv", "contact"];
  const folio = { home: "fol. j r", projects: "fol. ij r", cv: "fol. iij v", contact: "fol. iiij r" };
  let route = null;

  /* ---------- Roman numerals & the Roman calendar ---------- */
  function roman(n) {
    const map = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let out = "";
    for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
    return out;
  }
  function romanDate(d = new Date()) {
    const M = ["Ian.", "Feb.", "Mart.", "Apr.", "Mai.", "Iun.", "Iul.", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
    const m = d.getMonth(), day = d.getDate();
    const late = [2, 4, 6, 9].includes(m); // March, May, July, October
    const nones = late ? 7 : 5, ides = late ? 15 : 13;
    const dim = new Date(d.getFullYear(), m + 1, 0).getDate();
    const fmt = (n, mark, mo) => n === 1 ? `${mark} ${M[mo]}` : n === 2 ? `prid. ${mark} ${M[mo]}` : `a.d. ${roman(n)} ${mark} ${M[mo]}`;
    if (day === 1) return `Kal. ${M[m]}`;
    if (day <= nones) return fmt(nones - day + 1, "Non.", m);
    if (day <= ides) return fmt(ides - day + 1, "Id.", m);
    return fmt(dim - day + 2, "Kal.", (m + 1) % 12);
  }
  const year = new Date().getFullYear();

  /* ---------- Bind personal data ---------- */
  const initials = D.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  $$("[data-bind=name]").forEach(el => (el.textContent = D.name));
  $$("[data-bind=title]").forEach(el => (el.textContent = D.title));
  $$("[data-bind=email]").forEach(el => (el.textContent = D.email));
  $$("[data-bind=initials]").forEach(el => (el.textContent = initials));
  $$("[data-bind-href=mailto]").forEach(el => (el.href = "mailto:" + D.email));
  $("#roman-date").textContent = `${romanDate()} ${roman(year)}`;
  $("#year-roman").textContent = roman(year);
  $("#year-roman").title = String(year);
  $('[data-page="cv"] .page-head').dataset.printName = `${D.name} · ${D.title} · ${D.email}`;
  document.title = `${D.name} — ${D.title} · The Illuminated Codex`;
  $("#roads").insertAdjacentHTML("beforeend", D.links.map(([n, u, h]) =>
    `<li><a href="${esc(u)}" target="_blank" rel="noopener"><span>${esc(n)}</span><b>${esc(h)}</b></a></li>`).join(""));

  /* ---------- Historical pigments, for naming colours ---------- */
  const PIGMENTS = [
    ["Shell gold", "#c9a13b"], ["Orpiment", "#e0b040"], ["Vermilion", "#c8381f"], ["Red ochre", "#7a1f16"],
    ["Lapis lazuli", "#26619c"], ["Azurite", "#1f3a8a"], ["Indigo", "#173d5c"], ["Verdigris", "#2f7a64"],
    ["Malachite", "#4f8a3a"], ["Terre verte", "#1e3b2a"], ["Madder rose", "#c94a6b"], ["Tyrian purple", "#66023c"],
    ["Folium", "#3a1f4f"], ["Kermes", "#4a1f3b"], ["Yellow ochre", "#cc7722"], ["Lead white", "#f2efe6"], ["Oak-gall ink", "#2b1d14"],
  ];
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  function pigmentName(hex) {
    const [r, g, b] = rgb(hex);
    let best = PIGMENTS[0], bd = Infinity;
    for (const p of PIGMENTS) { const [R, G, B] = rgb(p[1]); const d = (r - R) ** 2 + (g - G) ** 2 + (b - B) ** 2; if (d < bd) { bd = d; best = p; } }
    return best[0];
  }

  /* ---------- An illuminated miniature, painted in SVG ---------- */
  const glintPath = "M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2Z";
  function miniature(letter, [gold, pat, ground], id) {
    const g = `url(#g${id})`;
    const leaves = [[52, 300], [78, 220], [40, 160], [86, 90], [248, 300], [222, 220], [260, 160], [214, 90]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 6 : 4.5}" fill="${i % 2 ? g : "#f6ecd4"}" stroke="#2b1d14" stroke-width=".8"/>`).join("");
    const corners = [[14, 14], [286, 14], [14, 346], [286, 346]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${g}" stroke="#4a3008" stroke-width="1.5" filter="url(#f${id})"/><circle cx="${x}" cy="${y}" r="7" fill="${pat}" stroke="#4a3008"/>`).join("");
    const glints = [[70, 70, 0], [230, 300, 1.3], [200, 110, 2.6], [110, 250, 3.4]]
      .map(([x, y, d]) => `<path class="glint" d="${glintPath}" transform="translate(${x} ${y})" fill="#fffbe8" style="animation-delay:${d}s"/>`).join("");
    return `<svg class="gold-glow" viewBox="0 0 300 360" aria-hidden="true">
      <defs>
        <linearGradient id="g${id}" class="gild" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="360">
          <stop offset="0" stop-color="#6e4c0c"/><stop class="s1" offset=".32" stop-color="${gold}"/>
          <stop class="hl" offset=".5" stop-color="#fff4c4"/><stop class="s2" offset=".68" stop-color="${gold}"/><stop offset="1" stop-color="#5e400a"/>
        </linearGradient>
        <pattern id="p${id}" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="26" height="26" fill="${ground}"/><rect width="13" height="13" fill="${pat}" opacity=".55"/><rect x="13" y="13" width="13" height="13" fill="${pat}" opacity=".55"/>
          <circle cx="13" cy="13" r="1.8" fill="${gold}"/><circle cx="0" cy="0" r="1.8" fill="${gold}"/><circle cx="26" cy="26" r="1.8" fill="${gold}"/>
        </pattern>
        <filter id="f${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="1.3" flood-color="#3b2508" flood-opacity=".6"/></filter>
      </defs>
      <rect x="14" y="14" width="272" height="332" fill="url(#p${id})"/>
      <g fill="none" stroke="#f6ecd4" stroke-width="3" stroke-linecap="round" opacity=".85">
        <path d="M40 330 C 30 270, 92 262, 74 214 S 22 150, 60 110 S 112 62, 74 38"/>
        <path d="M260 330 C 270 270, 208 262, 226 214 S 278 150, 240 110 S 188 62, 226 38"/>
      </g>
      ${leaves}
      <rect x="14" y="14" width="272" height="332" fill="none" stroke="${g}" stroke-width="12" filter="url(#f${id})"/>
      <rect x="27" y="27" width="246" height="306" fill="none" stroke="#f6ecd4" stroke-width="1.2" opacity=".7"/>
      ${corners}
      <text x="150" y="262" text-anchor="middle" font-family="UnifrakturMaguntia, serif" font-size="250" fill="${g}" stroke="#4a3008" stroke-width="2.5" paint-order="stroke" filter="url(#f${id})">${esc(letter)}</text>
      ${glints}
    </svg>`;
  }

  /* ---------- Home ---------- */
  const homeInitial = $("#home-initial");
  homeInitial.innerHTML = miniature(D.name.trim()[0] || "A", ["#c9a13b", "#b8321f", "#1f3a8a"], "home");
  if (!reduced) homeInitial.firstElementChild.classList.add("gild-in");

  function writeName() {
    const svg = $("#quill-name"), t = $(".name-text", svg);
    t.textContent = D.name;
    t.setAttribute("font-size", "120");
    t.setAttribute("y", "120");
    const b = t.getBBox();
    svg.setAttribute("viewBox", `${b.x - 6} ${b.y - 6} ${b.width + 12} ${b.height + 12}`);
    svg.setAttribute("preserveAspectRatio", "xMinYMid meet");
    svg.style.maxHeight = "190px";
    svg.style.aspectRatio = `${b.width + 12} / ${b.height + 12}`;
    if (reduced) return;
    t.style.setProperty("--dash", 1400);
    t.style.strokeDasharray = 1400;
    t.classList.remove("write"); void t.getBBox(); t.classList.add("write");
  }

  /* ---------- Ivy border growing down the margin ---------- */
  const ivy = $("#ivy");
  const IVY_COLORS = ["#2f7a64", "#1f3a8a", "#b8321f", "#c9a13b"];
  const leafD = "M0 0 C -6 -2, -10 -8, -6 -12 C -4 -16, 0 -14, 0 -18 C 0 -14, 4 -16, 6 -12 C 10 -8, 6 -2, 0 0 Z";
  let ivyDrawn = false;
  function growIvy() {
    const W = ivy.clientWidth, H = $("#codex").offsetHeight;
    if (!W) return;
    const cx = W * 0.62, amp = Math.min(18, W * 0.2), seg = 70;
    let d = `M${cx} 30`, parts = "";
    for (let y = 30, i = 0; y < H - 40; y += seg, i++) {
      const s = i % 2 ? 1 : -1;
      d += ` C ${cx + s * amp} ${y + seg * 0.33}, ${cx + s * amp} ${y + seg * 0.66}, ${cx} ${y + seg}`;
      const ly = y + seg / 2, side = i % 2 ? 1 : -1;
      const delay = reduced ? 0 : (ly / H * 3.6).toFixed(2);
      parts += `<path class="leafp" d="${leafD}" fill="${IVY_COLORS[i % 4]}" transform="translate(${cx + side * (amp + 2)} ${ly}) rotate(${side * 70}) scale(1.15)" style="--d:${delay}s"/>`;
      if (i % 3 === 1) parts += `<circle cx="${cx - side * (amp - 4)}" cy="${ly + 16}" r="3.2" fill="#c9a13b" stroke="#2b1d14" stroke-width=".7" style="--d:${delay}s"/>`;
    }
    ivy.setAttribute("viewBox", `0 0 ${W} ${H}`);
    ivy.innerHTML = `<path class="stem" d="${d}"/>${parts}`;
    const len = Math.ceil($(".stem", ivy).getTotalLength());
    ivy.style.setProperty("--len", len);
    ivy.classList.toggle("drawing", !ivyDrawn && !reduced);
    ivyDrawn = true;
  }

  /* ---------- Projects ---------- */
  const folios = $("#folios");
  folios.innerHTML = D.projects.map((p, i) => `
    <li data-cat="${esc(p.category)}">
      <button class="folio-btn" data-i="${i}" aria-label="Open ${esc(p.title)}, ${esc(p.category)}, ${p.year}">
        ${miniature(p.title.trim()[0], p.colors, "p" + i)}
        <div class="folio-cap"><h3>${esc(p.title)}</h3><p>${esc(p.category)} · <span title="${p.year}">${roman(p.year)}</span></p></div>
      </button>
    </li>`).join("");
  $$(".chap").forEach(b => b.addEventListener("click", () => {
    $$(".chap").forEach(c => c.classList.toggle("is-on", c === b));
    const f = b.dataset.filter;
    $$("li", folios).forEach(li => li.classList.toggle("gone", f !== "all" && li.dataset.cat !== f));
    requestAnimationFrame(growIvy);
  }));

  const spread = $("#spread");
  folios.addEventListener("click", e => {
    const btn = e.target.closest(".folio-btn");
    if (!btn) return;
    const i = +btn.dataset.i, p = D.projects[i], letter = p.title.trim()[0];
    $("#s-mini").innerHTML = miniature(letter, p.colors, "big");
    $("#s-fig").textContent = `Fig. ${roman(i + 1)}: the initial ${letter}, painted for ${p.title}`;
    $("#s-meta").textContent = `Opus ${roman(i + 1)} · ${p.category} · ${roman(p.year)}`;
    $("#s-title").textContent = p.title;
    $("#s-desc").textContent = p.desc;
    $("#s-facts").innerHTML = `<dt>Made for</dt><dd>${esc(p.client)}</dd><dt>Role</dt><dd>${esc(p.role)}</dd><dt>Tools</dt><dd>${esc(p.tools.join(", "))}</dd><dt>Year</dt><dd>${roman(p.year)} <small>(${p.year})</small></dd>`;
    $("#s-swatches").innerHTML = p.colors.map(c => `<li><i style="background:${esc(c)}"></i>${esc(pigmentName(c))}</li>`).join("");
    spread.showModal();
  });
  spread.addEventListener("click", e => { if (e.target === spread || e.target.closest("[data-close]")) spread.close(); });

  /* ---------- CV ---------- */
  $("#chronicle").innerHTML = D.chronicle.map((c, i) => `
    <li class="entry">
      <span class="seal" aria-hidden="true">${roman(i + 1)}</span>
      <div>
        <p class="dates" title="${c.from} – ${c.to || "today"}">${roman(c.from)} — ${c.to ? roman(c.to) : "<i>ad hodiernum diem</i>"}</p>
        <h3>${esc(c.what)}</h3>
        <p class="where">${esc(c.where)}</p>
        <p class="note">${esc(c.note)}</p>
      </div>
    </li>`).join("");
  $("#skills").innerHTML = D.skills.map(([s, v, pig, hex]) =>
    `<li><span class="pot" style="--p:${esc(hex)}"><i data-v="${v}"></i></span><b>${esc(s)}</b><small>${esc(pig)} · ${v}%</small></li>`).join("");
  $("#tools").textContent = D.tools.join(" · ");
  $("#languages").innerHTML = D.languages.map(t => `<li>${esc(t)}</li>`).join("");
  $("#awards").innerHTML = D.awards.map(t => `<li>${esc(t)}</li>`).join("");
  const fillPots = () => $$(".pot i").forEach(i => (i.style.height = i.dataset.v + "%"));
  $("#print-cv").addEventListener("click", () => { fillPots(); print(); });

  /* ---------- Contact: sealing a letter ---------- */
  const stage = $(".letter-stage"), form = $("#letter"), note = $(".sent-note");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const from = $("#f-from").value.trim(), reply = $("#f-reply").value.trim(), msg = $("#f-msg").value.trim();
    const err = $(".letter-error");
    if (!msg || !from) { err.textContent = "A letter wants a few words and a signature."; return; }
    if (!/^\S+@\S+\.\S+$/.test(reply)) { err.textContent = "No messenger could find that address."; return; }
    err.textContent = "";
    const mailto = `mailto:${D.email}?subject=${encodeURIComponent("A letter from " + from)}&body=${encodeURIComponent(msg + "\n\n— " + from + " (" + reply + ")")}`;
    stage.classList.add("sealing");
    setTimeout(() => stage.classList.add("away"), reduced ? 0 : 1700);
    setTimeout(() => {
      note.innerHTML = `<h3>Sealed &amp; sent.</h3>
        <p>Your letter is waiting in your mail app, addressed to <b>${esc(D.email)}</b>. Just press send.<br/>
        If no mail app opened, <a href="${esc(mailto)}">try again</a> or copy the address above.</p>
        <button class="btn" type="button" id="again">Write another letter</button>`;
      note.classList.add("on");
      $("#again").onclick = () => { form.reset(); stage.classList.remove("sealing", "away"); note.classList.remove("on"); };
      location.href = mailto;
    }, reduced ? 50 : 2800);
  });

  /* ---------- Router with a turning leaf ---------- */
  const main = $("#main"), leaf = $(".leaf");
  function show(r) {
    if (!routes.includes(r)) r = "home";
    const first = route === null;
    route = r;
    $$(".page").forEach(p => (p.hidden = p.dataset.page !== r));
    $$(".ribbon").forEach(a => a.dataset.route === r ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    $("#foliation").textContent = folio[r];
    scrollTo(0, 0);
    if (r === "home" && !first) writeName();
    if (r === "cv") {
      const rot = $(".rotulus");
      rot.classList.remove("unroll"); void rot.offsetWidth; rot.classList.add("unroll");
      $$(".pot i").forEach(i => (i.style.height = 0));
      setTimeout(fillPots, 500);
    }
    if (r === "contact") $("#letter-date").textContent = `Given ${romanDate()}, in the year ${roman(year)}`;
    requestAnimationFrame(growIvy);
    if (!first) { const h = $(`[data-page="${r}"] h1, [data-page="${r}"] h2`); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function travel(r) {
    if (r === route) { scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (reduced) { location.hash = r; return; }
    const back = routes.indexOf(r) < routes.indexOf(route);
    leaf.style.display = "block";
    leaf.style.left = back ? "0" : "50%";
    leaf.style.transformOrigin = back ? "right center" : "left center";
    main.classList.add("turning");
    const turn = leaf.animate([
      { transform: "perspective(2400px) rotateY(0deg)" },
      { transform: `perspective(2400px) rotateY(${back ? 90 : -90}deg)`, offset: 0.5 },
      { transform: `perspective(2400px) rotateY(${back ? 180 : -180}deg)`, opacity: 0.6 },
    ], { duration: 1000, easing: "cubic-bezier(.45,.05,.35,1)" });
    setTimeout(() => { location.hash = r; main.classList.remove("turning"); }, 420);
    turn.onfinish = () => (leaf.style.display = "none");
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-route]");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    travel(a.dataset.route);
  });
  addEventListener("hashchange", () => show(location.hash.slice(1)));

  /* ---------- Candle: night reading ---------- */
  const candle = $("#candle");
  candle.addEventListener("click", () => {
    const night = document.body.classList.toggle("night");
    candle.setAttribute("aria-pressed", night);
    candle.setAttribute("aria-label", night ? "Return to daylight" : "Read by candlelight");
    $(".candle-label").textContent = night ? "Return to daylight" : "Read by candlelight";
  });

  /* ---------- Light, gold, and the margin creatures ---------- */
  const pointer = { x: innerWidth * 0.3, y: innerHeight * 0.4, active: false };
  const light = { x: pointer.x, y: pointer.y };
  addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }, { passive: true });
  const rs = document.documentElement.style;

  function gild() {
    $$("svg.gold-glow").forEach(svg => {
      const r = svg.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const sx = (light.x - r.left) / r.width * 300, sy = (light.y - r.top) / r.height * 360;
      // project the light onto the gradient's diagonal so the shine sits under the cursor
      const t = Math.min(0.92, Math.max(0.08, (sx * 300 + sy * 360) / (300 * 300 + 360 * 360)));
      const grad = $(".gild", svg);
      $(".hl", grad).setAttribute("offset", t.toFixed(3));
      $(".s1", grad).setAttribute("offset", Math.max(0.02, t - 0.18).toFixed(3));
      $(".s2", grad).setAttribute("offset", Math.min(0.98, t + 0.18).toFixed(3));
    });
  }

  const snail = $("#snail"), bird = $("#bird");
  function creatures() {
    if (route !== "home") return;
    const r = snail.getBoundingClientRect();
    const ex = r.left + r.width * 0.86, ey = r.top + r.height * 0.45;
    const dx = pointer.x - ex, dy = pointer.y - ey, dist = Math.hypot(dx, dy);
    snail.classList.toggle("shy", pointer.active && dist < 120);
    const deg = Math.max(-55, Math.min(55, Math.atan2(dx, -dy) * 180 / Math.PI));
    $$(".stalk", snail).forEach((s, i) => (s.style.transform = `rotate(${deg * (i ? 0.8 : 1)}deg)`));
    const br = bird.getBoundingClientRect();
    bird.classList.toggle("flip", pointer.x < br.left + br.width / 2);
  }
  bird.addEventListener("click", () => {
    bird.classList.remove("sing"); void bird.offsetWidth; bird.classList.add("sing");
    if (reduced) return;
    const r = bird.getBoundingClientRect(), flip = bird.classList.contains("flip");
    const x0 = flip ? r.left - 120 : r.right - 30, y0 = r.top - 10;
    const staff = document.createElement("div");
    staff.className = "staff";
    Object.assign(staff.style, { left: x0 + "px", top: y0 - 40 + "px", width: "150px" });
    document.body.appendChild(staff);
    staff.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 2400 }).onfinish = () => staff.remove();
    [0, 1, 2, 3, 4].forEach(i => {
      const n = document.createElement("i");
      n.className = "neume";
      const nx = x0 + 14 + i * 26, ny = y0 - 40 + [14, 6, 10, 0, 8][i];
      Object.assign(n.style, { left: nx + "px", top: ny + "px" });
      document.body.appendChild(n);
      n.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none", offset: 0.25 }, { opacity: 1, offset: 0.8 }, { opacity: 0, transform: "translateY(-14px)" }],
        { duration: 2400, delay: i * 120, fill: "both" }).onfinish = () => n.remove();
    });
  });

  function loop(t) {
    const tx = pointer.active ? pointer.x : innerWidth * (0.5 + 0.3 * Math.sin(t / 3400));
    const ty = pointer.active ? pointer.y : innerHeight * (0.45 + 0.2 * Math.sin(t / 2600));
    light.x += (tx - light.x) * 0.16;
    light.y += (ty - light.y) * 0.16;
    rs.setProperty("--mx", light.x + "px");
    rs.setProperty("--my", light.y + "px");
    rs.setProperty("--lr", 250 + Math.sin(t / 90) * 6 + Math.sin(t / 37) * 5 + "px"); // candle flicker
    gild();
    creatures();
    requestAnimationFrame(loop);
  }

  /* ---------- Boot ---------- */
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(growIvy, 150); });
  addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 160), { passive: true });
  show(location.hash.slice(1) || "home");
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { writeName(); growIvy(); });
  requestAnimationFrame(loop);
}
