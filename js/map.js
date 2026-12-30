/* The survey map behind the hero, drawn on load and on resize, never a picture:
   contours traced from noise (marching squares), hedges, a lane, a stream, the
   garden edged in the signal colour, place names from her world, grain and two creases. */
(() => {
  const canvas = document.getElementById("map");
  if (!canvas) return;
  const css = getComputedStyle(document.documentElement);
  const tok = (n) => css.getPropertyValue(n).trim();
  const C = {
    paper: tok("--color-paper"), contour: tok("--color-contour"), water: tok("--color-water"), hedge: tok("--color-hedge"),
    ink: tok("--color-ink"), ink2: tok("--color-ink-2"), accent: tok("--color-accent"), muted: tok("--color-muted"),
    sheet: tok("--color-sheet"), grid: tok("--color-grid-strong"),
  };
  const font = tok("--font-body");

  /* seeded value noise */
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const r = rng(20260);
  const P = 64, table = Array.from({ length: P * P }, r);
  const lerp = (a, b, t) => a + (b - a) * t;
  const fade = (t) => t * t * (3 - 2 * t);
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = fade(x - xi), yf = fade(y - yi);
    const g = (i, j) => table[(((yi + j) % P + P) % P) * P + (((xi + i) % P + P) % P)];
    return lerp(lerp(g(0, 0), g(1, 0), xf), lerp(g(0, 1), g(1, 1), xf), yf);
  }
  const height = (x, y) => vnoise(x / 260, y / 260) * 0.62 + vnoise(x / 110 + 9, y / 110 + 3) * 0.28 + vnoise(x / 48 + 17, y / 48) * 0.1;

  function draw() {
    const box = canvas.getBoundingClientRect();
    const W = Math.max(320, Math.round(box.width)), H = Math.max(320, Math.round(box.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = C.paper; g.fillRect(0, 0, W, H);

    /* contours by marching squares */
    const S = 9, cols = Math.ceil(W / S) + 1, rows = Math.ceil(H / S) + 1;
    const f = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) f[j * cols + i] = height(i * S, j * S);
    const levels = 26;
    for (let L = 1; L < levels; L++) {
      const t = L / levels, heavy = L % 5 === 0;
      g.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
        const code = (a > t) | ((b > t) << 1) | ((c > t) << 2) | ((d > t) << 3);
        if (code === 0 || code === 15) continue;
        const x = i * S, y = j * S;
        const e = [
          [x + S * (t - a) / (b - a), y], [x + S, y + S * (t - b) / (c - b)],
          [x + S * (t - d) / (c - d), y + S], [x, y + S * (t - a) / (d - a)],
        ];
        const segs = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 0], [1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[0, 2]], 10: [[0, 1], [2, 3]], 11: [[1, 2]], 12: [[1, 3]], 13: [[0, 1]], 14: [[0, 3]] }[code];
        segs.forEach(([p, q]) => { g.moveTo(e[p][0], e[p][1]); g.lineTo(e[q][0], e[q][1]); });
      }
      g.strokeStyle = C.contour; g.globalAlpha = heavy ? 0.7 : 0.38; g.lineWidth = heavy ? 1.3 : 0.7; g.stroke();
    }
    g.globalAlpha = 1;

    /* contour heights, a few along the heavy lines */
    g.font = `500 11px ${font}`; g.fillStyle = C.contour;
    [[0.12, 0.2, "250"], [0.58, 0.12, "300"], [0.86, 0.62, "275"], [0.3, 0.78, "225"]].forEach(([px, py, v]) => g.fillText(v, px * W, py * H));

    /* the stream */
    g.beginPath(); g.moveTo(-20, H * 0.9);
    g.bezierCurveTo(W * 0.25, H * 0.78, W * 0.45, H * 1.02, W * 0.7, H * 0.86); g.bezierCurveTo(W * 0.85, H * 0.78, W * 0.95, H * 0.84, W + 20, H * 0.8);
    g.strokeStyle = C.water; g.lineWidth = 3; g.globalAlpha = 0.7; g.stroke(); g.lineWidth = 1; g.globalAlpha = 0.35;
    g.translate(0, 6); g.stroke(); g.translate(0, -6); g.globalAlpha = 1;

    /* the lane, two walls */
    g.beginPath(); g.moveTo(W * 0.48, -10); g.bezierCurveTo(W * 0.5, H * 0.3, W * 0.42, H * 0.55, W * 0.5, H + 10);
    g.strokeStyle = C.ink2; g.lineWidth = 1; g.globalAlpha = 0.45; g.stroke();
    g.translate(14, 0); g.stroke(); g.translate(-14, 0); g.globalAlpha = 1;

    /* hedges, dotted, parting the fields */
    g.setLineDash([1, 6]); g.lineCap = "round"; g.lineWidth = 2.4; g.strokeStyle = C.hedge; g.globalAlpha = 0.75;
    [[[0.04, 0.12], [0.3, 0.06], [0.44, 0.18]], [[0.04, 0.12], [0.08, 0.5], [0.04, 0.88]], [[0.08, 0.5], [0.3, 0.46], [0.45, 0.52]],
     [[0.54, 0.08], [0.78, 0.05], [0.97, 0.14]], [[0.97, 0.14], [0.95, 0.7]], [[0.3, 0.06], [0.3, 0.46]]].forEach((pts) => {
      g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H))); g.stroke();
    });
    g.setLineDash([]); g.globalAlpha = 1;

    /* her garden, edged in the signal like a title plan */
    g.beginPath(); [[0.56, 0.14], [0.94, 0.18], [0.92, 0.74], [0.6, 0.78], [0.54, 0.44]].forEach(([x, y], k) => (k ? g.lineTo(x * W, y * H) : g.moveTo(x * W, y * H)));
    g.closePath(); g.strokeStyle = C.accent; g.lineWidth = 3; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1;

    /* a hatched studio by the lane */
    const bx = W * 0.36, by = H * 0.3;
    g.save(); g.beginPath(); g.rect(bx, by, 46, 28); g.clip();
    g.strokeStyle = C.ink2; g.lineWidth = 1; g.globalAlpha = 0.5;
    for (let k = -30; k < 80; k += 5) { g.beginPath(); g.moveTo(bx + k, by); g.lineTo(bx + k - 28, by + 28); g.stroke(); }
    g.restore(); g.strokeStyle = C.ink2; g.globalAlpha = 0.7; g.strokeRect(bx, by, 46, 28); g.globalAlpha = 1;

    /* place names from her world, set along their fields */
    g.font = `500 13px ${font}`; g.fillStyle = C.ink2; g.globalAlpha = 0.8;
    [["Studio", 0.36, 0.28, 0], ["The garden", 0.66, 0.22, -0.03], ["Coffee corner", 0.14, 0.4, 0.04], ["Reading nook", 0.16, 0.08, 0], ["Language lane", 0.5, 0.62, -1.45], ["Cat's path", 0.66, 0.95, 0]]
      .forEach(([t, x, y, a]) => { g.save(); g.translate(x * W, y * H); g.rotate(a); g.fillText(t, 0, 0); g.restore(); });
    g.globalAlpha = 1;

    /* paper grain and two fold creases, on the map only */
    const grain = rng(7);
    g.fillStyle = C.ink;
    for (let k = 0; k < (W * H) / 260; k++) { g.globalAlpha = grain() * 0.05; g.fillRect(grain() * W, grain() * H, 1, 1); }
    g.globalAlpha = 0.07; g.fillRect(W * 0.5, 0, 1, H); g.fillRect(0, H * 0.5, W, 1);
    g.fillStyle = C.sheet; g.globalAlpha = 0.5; g.fillRect(W * 0.5 + 1, 0, 1, H); g.fillRect(0, H * 0.5 + 1, W, 1);
    g.globalAlpha = 1;
  }

  draw();
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 150); });
  if (document.fonts) document.fonts.ready.then(draw);
})();
