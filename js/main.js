/* ==========================================================
   THE NIGHT ATELIER — enchantments
   ========================================================== */
(() => {
  const D = window.ATELIER;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const routes = ["home", "projects", "cv", "contact"];
  let route = "home";

  /* ---------- Bind personal data ---------- */
  const initials = D.name.split(/\s+/).map(w => w[0]).join("").slice(0, 3).toUpperCase();
  $$("[data-bind=name]").forEach(el => (el.textContent = D.name));
  $$("[data-bind=title]").forEach(el => (el.textContent = D.title));
  $$("[data-bind=email]").forEach(el => (el.textContent = D.email));
  $$("[data-bind=initials]").forEach(el => (el.textContent = initials));
  $$("[data-bind-href=mailto]").forEach(el => (el.href = "mailto:" + D.email));
  $("#year").textContent = new Date().getFullYear();
  document.title = `${D.name} — ${D.title} · The Night Atelier`;
  $('[data-page="cv"] .page-head').dataset.printName = `${D.name} · ${D.title} · ${D.email}`;

  /* ---------- Moon: tonight's real phase ---------- */
  const moon = (() => {
    const synodic = 29.530588853;
    const ref = Date.UTC(2000, 0, 6, 18, 14);
    const days = (Date.now() - ref) / 864e5;
    const p = ((days % synodic) + synodic) % synodic / synodic; // 0 new → .5 full
    const names = ["new moon", "waxing crescent", "first quarter", "waxing gibbous", "full moon", "waning gibbous", "last quarter", "waning crescent"];
    const name = names[Math.round(p * 8) % 8];
    const r = 16, cx = 20, cy = 20;
    const rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
    const outer = p < 0.5 ? 1 : 0;
    const inner = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 0 : 1;
    const d = `M${cx} ${cy - r} A${r} ${r} 0 0 ${outer} ${cx} ${cy + r} A${rx} ${r} 0 0 ${inner} ${cx} ${cy - r}Z`;
    $(".moon-lit").setAttribute("d", d);
    $(".moon-label").textContent = name;
    return { name, p };
  })();

  /* ---------- Lantern (cursor light) ---------- */
  const pointer = { x: innerWidth / 2, y: innerHeight / 2, active: false };
  const light = { x: pointer.x, y: pointer.y };
  addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }, { passive: true });
  addEventListener("pointerleave", () => (pointer.active = false));
  addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "l" && !/input|textarea/i.test(e.target.tagName)) document.body.classList.toggle("dark-lantern");
  });
  const rootStyle = document.documentElement.style;
  function moveLight(t) {
    // On touch / idle, the lantern drifts on its own like a will-o'-the-wisp
    const tx = pointer.active ? pointer.x : innerWidth * (0.5 + 0.3 * Math.sin(t / 3100));
    const ty = pointer.active ? pointer.y : innerHeight * (0.5 + 0.25 * Math.sin(t / 2300));
    light.x += (tx - light.x) * 0.14;
    light.y += (ty - light.y) * 0.14;
    rootStyle.setProperty("--mx", light.x + "px");
    rootStyle.setProperty("--my", light.y + "px");
  }

  /* ---------- Sky: stars + fireflies that write the name ---------- */
  const sky = $("#sky");
  const ctx = sky.getContext("2d");
  let W, H, DPR;
  const stars = [];
  const flies = [];
  const sprite = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,240,200,1)");
    grd.addColorStop(0.18, "rgba(255,210,122,.85)");
    grd.addColorStop(0.45, "rgba(255,170,80,.18)");
    grd.addColorStop(1, "rgba(255,150,60,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    return c;
  })();

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    sky.width = W * DPR; sky.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    stars.length = 0;
    const n = Math.round((W * H) / 5200);
    for (let i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.1 + 0.2, tw: Math.random() * 6.28, sp: 0.5 + Math.random() * 2 });
  }

  function makeFly(x, y, ambient) {
    return {
      x, y, vx: 0, vy: 0, tx: null, ty: null, ambient,
      seed: Math.random() * 1000, size: ambient ? 6 + Math.random() * 10 : 3 + Math.random() * 3,
      a: 0, keep: ambient || Math.random() < 0.06,
    };
  }

  // Sample the pixels of the name, positioned exactly over the real <h1>
  function nameTargets() {
    const h1 = $("#hero-name");
    const r = h1.getBoundingClientRect();
    if (!r.width) return [];
    const cs = getComputedStyle(h1);
    const size = parseFloat(cs.fontSize);
    const off = document.createElement("canvas");
    off.width = W; off.height = Math.max(H, r.bottom + 50);
    const g = off.getContext("2d");
    g.font = `400 ${size}px Fraunces, Georgia, serif`;
    g.fillStyle = "#fff";
    g.textBaseline = "alphabetic";
    // wrap words the same way the h1 does
    const words = D.name.split(/\s+/);
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (g.measureText(test).width > r.width + 4 && line) { lines.push(line); line = w; } else line = test;
    }
    lines.push(line);
    const lh = parseFloat(cs.lineHeight) || size * 0.9;
    lines.forEach((l, i) => g.fillText(l, r.left, r.top + lh * i + size * 0.74));
    const step = Math.max(3, Math.round(size / 26));
    const data = g.getImageData(0, 0, off.width, off.height).data;
    const pts = [];
    for (let y = 0; y < off.height; y += step)
      for (let x = 0; x < off.width; x += step)
        if (data[(y * off.width + x) * 4 + 3] > 140) pts.push([x + (Math.random() - 0.5) * 1.5, y + scrollY + (Math.random() - 0.5) * 1.5]);
    // shuffle, then cap for performance
    for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    return pts.slice(0, W < 700 ? 1100 : 2400);
  }

  function formName() {
    const pts = route === "home" ? nameTargets() : [];
    let textFlies = flies.filter(f => !f.ambient);
    // grow the swarm if needed
    while (textFlies.length < pts.length) {
      const f = makeFly(Math.random() * W, H + Math.random() * 200, false);
      flies.push(f); textFlies.push(f);
    }
    textFlies.forEach((f, i) => {
      if (pts[i]) { f.tx = pts[i][0]; f.ty = pts[i][1]; } else { f.tx = f.ty = null; }
    });
  }

  function scatter(x, y, force = 14) {
    for (const f of flies) {
      const dx = f.x - x, dy = f.y - y;
      const d = Math.hypot(dx, dy) || 1;
      const k = force * Math.min(1, 260 / d);
      f.vx += (dx / d) * k * (0.5 + Math.random());
      f.vy += (dy / d) * k * (0.5 + Math.random());
    }
  }
  addEventListener("click", e => {
    if (route === "home" && !e.target.closest("a,button,input,textarea,dialog")) scatter(e.clientX, e.clientY);
  });

  function drawSky(t) {
    ctx.clearRect(0, 0, W, H);
    // stars
    for (const s of stars) {
      const a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t / 1000 * s.sp + s.tw));
      ctx.fillStyle = `rgba(239,230,210,${a})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }
    ctx.globalCompositeOperation = "lighter";
    const sy = scrollY;
    const home = route === "home";
    for (const f of flies) {
      const n = f.seed;
      if (f.tx !== null) {
        // spring toward the letter
        const tx = f.tx, ty = f.ty - sy;
        f.vx += (tx - f.x) * 0.018;
        f.vy += (ty - f.y) * 0.018;
        f.vx *= 0.86; f.vy *= 0.86;
        f.a += (1 - f.a) * 0.05;
      } else {
        // wander like a firefly
        f.vx += Math.cos(t / 900 + n) * 0.03 + Math.sin(t / 2300 + n * 2) * 0.02;
        f.vy += Math.sin(t / 1100 + n * 3) * 0.03 - 0.004;
        if (f.ambient && pointer.active) { // curious ones drift toward the lantern
          const dx = pointer.x - f.x, dy = pointer.y - f.y, d = Math.hypot(dx, dy);
          if (d < 320 && d > 60) { f.vx += dx / d * 0.02; f.vy += dy / d * 0.02; }
        }
        f.vx *= 0.97; f.vy *= 0.97;
        const want = f.keep ? 1 : 0;
        f.a += (want - f.a) * 0.02;
        if (f.x < -40) f.x = W + 40; if (f.x > W + 40) f.x = -40;
        if (f.y < -40) f.y = H + 40; if (f.y > H + 40) f.y = -40;
      }
      // the lantern's breath pushes letters apart
      if (home && pointer.active && !f.ambient) {
        const dx = f.x - pointer.x, dy = f.y - pointer.y, d2 = dx * dx + dy * dy;
        if (d2 < 7000) { const d = Math.sqrt(d2) || 1; f.vx += dx / d * 1.6; f.vy += dy / d * 1.6; }
      }
      f.x += f.vx; f.y += f.vy;
      if (f.a < 0.02) continue;
      const blink = f.ambient ? 0.35 + 0.65 * Math.max(0, Math.sin(t / 700 + n * 7)) : 0.75 + 0.25 * Math.sin(t / 400 + n);
      const alpha = f.a * blink;
      const s = f.size;
      ctx.globalAlpha = alpha * (f.ambient ? 0.9 : 0.55);
      ctx.drawImage(sprite, f.x - s * 2, f.y - s * 2, s * 4, s * 4);
      if (!f.ambient) { ctx.globalAlpha = alpha; ctx.fillStyle = "#fff4d8"; ctx.fillRect(f.x - 0.8, f.y - 0.8, 1.6, 1.6); }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function initSky() {
    resize();
    const amb = Math.round(Math.min(90, (W * H) / 16000));
    for (let i = 0; i < amb; i++) flies.push(makeFly(Math.random() * W, Math.random() * H, true));
  }

  /* ---------- Router with ink-veil transition ---------- */
  const veil = $(".ink-veil");
  function show(r) {
    if (!routes.includes(r)) r = "home";
    route = r;
    $$(".page").forEach(p => {
      const on = p.dataset.page === r;
      p.hidden = !on;
      p.classList.toggle("entering", on);
    });
    $$("nav a").forEach(a => a.dataset.route === r ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    $$(".ink-set").forEach(s => s.classList.toggle("on", s.dataset.for === r));
    scrollTo(0, 0);
    if (r === "cv") requestAnimationFrame(() => { fillVials(); updateChronicle(); });
    if (r === "contact") $("#letter-date").textContent = letterDate();
    if (reduced && r === "projects") requestAnimationFrame(() => jars.forEach(j => { j.painter = makePainter(j.canvas, j.p.colors, 1); stillLife(j.painter); }));
    // let fonts/layout settle, then re-form the name
    requestAnimationFrame(() => requestAnimationFrame(formName));
    const heading = $(`[data-page="${r}"] h1, [data-page="${r}"] h2`);
    if (heading && document.activeElement !== document.body) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }

  function travel(r, x = innerWidth / 2, y = innerHeight / 2) {
    if (r === route) { scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (reduced) { location.hash = r; return; }
    veil.style.setProperty("--vx", x + "px");
    veil.style.setProperty("--vy", y + "px");
    const pos = `at ${x}px ${y}px`;
    const grow = veil.animate([{ clipPath: `circle(0% ${pos})` }, { clipPath: `circle(150% ${pos})` }], { duration: 520, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" });
    if (route === "home") scatter(x, y, 22); // the name bursts as you leave
    grow.onfinish = () => {
      location.hash = r;
      setTimeout(() => {
        veil.animate([{ clipPath: `circle(150% ${pos})` }, { clipPath: `circle(0% ${pos})` }], { duration: 620, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" });
      }, 60);
    };
  }
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-route]");
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    travel(a.dataset.route, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
  });
  addEventListener("hashchange", () => show(location.hash.slice(1)));

  /* ---------- Generative jar contents ---------- */
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function makePainter(canvas, colors, seed, density = 1) {
    const g = canvas.getContext("2d");
    let w = 0, h = 0;
    const motes = [];
    const fit = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes.length = 0;
      const n = Math.round((w * h) / 520 * density);
      for (let i = 0; i < n; i++) motes.push({ a: Math.random() * 6.28, r: Math.random(), s: 0.4 + Math.random() * 1.6, c: colors[i % colors.length], z: Math.random() });
      g.fillStyle = "#07061a"; g.fillRect(0, 0, w, h);
    };
    fit();
    return {
      fit,
      paint(t) {
        if (!w) return;
        t = t / 1000 + seed;
        g.globalCompositeOperation = "source-over";
        g.fillStyle = "rgba(7,6,26,.16)";
        g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = "lighter";
        // drifting nebulae
        colors.forEach((c, i) => {
          const x = w * (0.5 + 0.3 * Math.sin(t * 0.3 + i * 2.1));
          const y = h * (0.55 + 0.25 * Math.cos(t * 0.23 + i * 1.7));
          const rad = Math.max(w, h) * 0.45;
          const grd = g.createRadialGradient(x, y, 0, x, y, rad);
          grd.addColorStop(0, hexA(c, 0.05)); grd.addColorStop(1, hexA(c, 0));
          g.fillStyle = grd; g.fillRect(0, 0, w, h);
        });
        // a swirling vortex of motes
        const cx = w / 2, cy = h * 0.55, R = Math.min(w, h) * 0.46;
        for (const m of motes) {
          m.a += 0.004 * m.s * (1.4 - m.r) + 0.002;
          const rr = R * (0.15 + m.r * 0.85) * (1 + 0.08 * Math.sin(t * 2 + m.z * 9));
          const x = cx + Math.cos(m.a) * rr;
          const y = cy + Math.sin(m.a) * rr * (0.55 + 0.25 * Math.sin(t * 0.5)) + Math.sin(t + m.z * 6) * 6;
          g.fillStyle = hexA(m.c, 0.55 + 0.45 * Math.sin(t * 3 + m.z * 20));
          g.beginPath(); g.arc(x, y, m.s, 0, 6.283); g.fill();
        }
      },
    };
  }

  // with reduced motion, paint a single settled frame instead of animating
  function stillLife(painter) { for (let k = 0; k < 40; k++) painter.paint(k * 16); }

  /* ---------- Projects: the cabinet ---------- */
  const cabinet = $("#cabinet");
  const jars = [];
  D.projects.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "shelf-slot";
    li.dataset.cat = p.category;
    li.innerHTML = `
      <button class="jar-btn" aria-label="Uncork ${p.title}, ${p.category}, ${p.year}">
        <div class="jar" style="--glow:${hexA(p.colors[0], 0.35)}">
          <div class="jar-cork"></div>
          <div class="jar-neck"></div>
          <div class="jar-glass"><canvas></canvas></div>
          <div class="jar-label">${p.title}<small>${p.category} · ${p.year}</small></div>
        </div>
      </button>
      <p class="jar-caption">nº ${String(i + 1).padStart(2, "0")} · ${p.client}</p>`;
    cabinet.appendChild(li);
    const btn = $(".jar-btn", li), jar = $(".jar", li);
    const entry = { li, canvas: $("canvas", li), p, painter: null, visible: false };
    jars.push(entry);
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      jar.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 14}deg) translateY(-6px)`;
    });
    btn.addEventListener("pointerleave", () => (jar.style.transform = ""));
    btn.addEventListener("click", () => openJar(p, i));
  });
  const jarIO = new IntersectionObserver(es => es.forEach(e => {
    const j = jars.find(j => j.li === e.target);
    j.visible = e.isIntersecting;
  }));
  jars.forEach(j => jarIO.observe(j.li));

  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => c.classList.toggle("is-on", c === chip));
    const f = chip.dataset.filter;
    jars.forEach(j => j.li.classList.toggle("gone", f !== "all" && j.p.category !== f));
    requestAnimationFrame(() => jars.forEach(j => j.painter && j.painter.fit()));
  }));

  const dlg = $("#uncorked");
  let bigPainter = null;
  function openJar(p, i) {
    $("#u-meta").textContent = `Jar nº ${String(i + 1).padStart(2, "0")} · ${p.category} · ${p.year}`;
    $("#u-title").textContent = p.title;
    $("#u-desc").textContent = p.desc;
    $("#u-facts").innerHTML = `<dt>For</dt><dd>${p.client}</dd><dt>Role</dt><dd>${p.role}</dd><dt>Tools</dt><dd>${p.tools.join(" · ")}</dd>`;
    $("#u-palette").innerHTML = p.colors.map(c => `<span style="background:${c}" data-hex="${c}"></span>`).join("");
    dlg.showModal();
    bigPainter = makePainter($("#u-canvas"), p.colors, i * 7, 1.4);
    if (reduced) { stillLife(bigPainter); bigPainter = null; }
  }
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
  dlg.addEventListener("close", () => (bigPainter = null));

  /* ---------- CV: the chronicle ---------- */
  const chron = $("#chronicle");
  D.chronicle.forEach(c => {
    const li = document.createElement("li");
    li.className = "star-entry";
    li.innerHTML = `<span class="star-when">${c.when}</span><h3>${c.what}</h3><p class="star-where">${c.where}</p><p class="star-note">${c.note}</p>`;
    chron.appendChild(li);
  });
  $("#skills").innerHTML = D.skills.map(([s, v]) => `<li><span>${s}</span><span class="pct">${v}%</span><span class="vial"><i data-v="${v}"></i></span></li>`).join("");
  $("#tools").innerHTML = D.tools.map(t => `<li>${t}</li>`).join("");
  $("#languages").innerHTML = D.languages.map(t => `<li>${t}</li>`).join("");
  $("#awards").innerHTML = D.awards.map(t => `<li>${t}</li>`).join("");

  function fillVials() { $$(".vial i").forEach(i => (i.style.width = i.dataset.v + "%")); }
  function updateChronicle() {
    if (route !== "cv") return;
    const r = chron.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
    chron.style.setProperty("--progress", prog * 100 + "%");
    $$(".star-entry", chron).forEach(li => {
      const lr = li.getBoundingClientRect();
      if (lr.top < innerHeight * 0.72) li.classList.add("lit");
    });
  }
  addEventListener("scroll", () => {
    document.body.classList.toggle("scrolled", scrollY > 40);
    updateChronicle();
  }, { passive: true });
  $("#print-cv").addEventListener("click", () => { $$(".star-entry").forEach(l => l.classList.add("lit")); fillVials(); print(); });

  /* ---------- Contact: paper birds ---------- */
  function letterDate() {
    const d = new Date();
    const n = d.getDate();
    const suf = n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th";
    return `the ${n}${suf} of ${d.toLocaleString("en", { month: "long" })}, ${d.getFullYear()}, under a ${moon.name}`;
  }
  const form = $("#letter");
  const note = $(".sent-note");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(form);
    const from = fd.get("from").trim(), reply = fd.get("reply").trim(), msg = fd.get("msg").trim();
    const err = $(".letter-error");
    if (!from || !msg) { err.textContent = "A letter needs a name and a few words, at least."; return; }
    if (!/^\S+@\S+\.\S+$/.test(reply)) { err.textContent = "That address doesn't look like one a bird could find."; return; }
    err.textContent = "";
    const mailto = `mailto:${D.email}?subject=${encodeURIComponent("A paper bird from " + from)}&body=${encodeURIComponent(msg + "\n\n— " + from + " (" + reply + ")")}`;
    const r = form.getBoundingClientRect();
    form.classList.add("folding");
    setTimeout(() => releaseBird(r.left + r.width / 2, r.top + r.height / 2), reduced ? 0 : 750);
    setTimeout(() => {
      form.hidden = true;
      note.innerHTML = `<h3>Your bird is <em>airborne</em>.</h3><p>It's landing in your mail app now. Just press send.<br/>If it got lost, <a href="${mailto}">send it from here</a>.</p><button class="btn-ghost" type="button" id="again">✦ Write another letter</button>`;
      note.classList.add("on");
      $("#again").onclick = () => { form.reset(); form.hidden = false; form.classList.remove("folding"); note.classList.remove("on"); };
      location.href = mailto;
    }, reduced ? 50 : 1700);
  });

  function releaseBird(x, y) {
    if (reduced) return;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 90 70");
    svg.classList.add("paper-bird");
    svg.innerHTML = `
      <polygon points="0,40 45,34 90,22 50,46" fill="#efe6d2"/>
      <polygon points="45,34 50,46 30,64" fill="#cfc2a4"/>
      <polygon class="wing" points="30,38 56,36 62,4" fill="#fff7e6"/>
      <polygon class="wing" points="34,38 52,37 40,10" fill="#e6d9bd" style="animation-delay:.08s"/>`;
    document.body.appendChild(svg);
    const ex = innerWidth + 120, ey = -140;
    const mx = x + (ex - x) * 0.35, my = y - 220;
    const anim = svg.animate([
      { transform: `translate(${x - 45}px, ${y - 35}px) scale(.2) rotate(0deg)`, opacity: 0 },
      { transform: `translate(${x - 45}px, ${y - 60}px) scale(1) rotate(-8deg)`, opacity: 1, offset: 0.15 },
      { transform: `translate(${mx}px, ${my}px) scale(1.1) rotate(-18deg)`, offset: 0.55 },
      { transform: `translate(${ex}px, ${ey}px) scale(.5) rotate(-30deg)`, opacity: 0.2 },
    ], { duration: 2600, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" });
    // trailing sparks
    const trail = setInterval(() => {
      const b = svg.getBoundingClientRect();
      for (const f of flies) if (f.ambient && Math.random() < 0.02) { f.x = b.left + 20; f.y = b.top + 40; f.vx = -2 - Math.random() * 2; f.vy = Math.random() * 2; }
    }, 120);
    anim.onfinish = () => { clearInterval(trail); svg.remove(); };
  }

  /* ---------- Main loop ---------- */
  function loop(t) {
    moveLight(t);
    drawSky(t);
    if (route === "projects") jars.forEach(j => {
      if (!j.visible || j.li.classList.contains("gone")) return;
      if (!j.painter) j.painter = makePainter(j.canvas, j.p.colors, j.p.year * 3.1);
      j.painter.paint(t);
    });
    if (bigPainter) bigPainter.paint(t);
    requestAnimationFrame(loop);
  }

  /* ---------- Boot ---------- */
  let rz;
  addEventListener("resize", () => {
    clearTimeout(rz);
    rz = setTimeout(() => { resize(); formName(); jars.forEach(j => j.painter && j.painter.fit()); }, 150);
  });

  if (reduced) {
    document.body.classList.add("no-sky");
    resize();
    drawSky(0);
    show(location.hash.slice(1) || "home");
    return;
  }

  initSky();
  show(location.hash.slice(1) || "home");
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(formName, 60));
  requestAnimationFrame(loop);
})();
