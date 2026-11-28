/* Hindi Commonsense — animation engine (GSAP master timeline, seek-driven for deterministic frame capture) */
const W = 1920, H = 1080;
const TLN = window.TL;                    // timeline.json (scenes + narration segment timings)
const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
const SFX = [];                           // sound-effect cues -> exported for the audio mixer
const sfx = (n, t, v = 1) => SFX.push({ n, t: +t.toFixed(3), v });

/* ---------- tiny DOM helpers ---------- */
const UNITLESS = new Set(["opacity", "zIndex", "fontWeight", "lineHeight", "flex", "scale"]);
const h = (tag, cls, html, parent, css) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (css) for (const k in css) { let v = css[k]; if (typeof v === "number" && !UNITLESS.has(k)) v = v + "px"; e.style[k] = v; }
  if (parent) parent.appendChild(e);
  return e;
};
const icon = (name, size = 48, color = "currentColor", sw = 2.2) => {
  const s = (window.ICONS[name] || "").replace("<svg", `<svg width="${size}" height="${size}" style="stroke:${color};stroke-width:${sw}"`);
  return s;
};
/* deterministic tween: explicit from/to so frame-jumping never reads stale DOM state */
const A = (el, t, d, from, to, ease) =>
  tl.fromTo(el, from, Object.assign({}, to, { duration: d, ease: ease || "power3.out", immediateRender: false }), t);
const hide = (el) => { el.style.opacity = 0; return el; };
/* offsets are expressed as xPercent/yPercent so they never fight with GSAP x/y used for absolute positioning */
const pct = (px, el, w) => (px / Math.max(1, w ? el.offsetWidth : el.offsetHeight)) * 100;
const pop = (el, t, d = 0.55, o = {}) => { hide(el); A(el, t, d, { opacity: 0, scale: o.s0 ?? 0.6, yPercent: pct(o.y ?? 18, el) }, { opacity: 1, scale: 1, yPercent: 0 }, "back.out(1.8)"); return el; };
const rise = (el, t, d = 0.6, dy = 40) => { hide(el); A(el, t, d, { opacity: 0, yPercent: pct(dy, el) }, { opacity: 1, yPercent: 0 }); return el; };
const fadeIn = (el, t, d = 0.45) => { hide(el); A(el, t, d, { opacity: 0 }, { opacity: 1 }, "power1.out"); return el; };
const fadeOut = (el, t, d = 0.4) => A(el, t, d, { opacity: 1 }, { opacity: 0 }, "power1.in");
const slideIn = (el, t, dx = -120, d = 0.6) => { hide(el); A(el, t, d, { opacity: 0, xPercent: pct(dx, el, true) }, { opacity: 1, xPercent: 0 }); return el; };

/* ---------- segment timing helpers ---------- */
const seg = (k) => { if (!TLN.segs[k]) throw new Error("no seg " + k); return TLN.segs[k]; };
const t0 = (k) => seg(k).t0, t1 = (k) => seg(k).t1, dur = (k) => seg(k).t1 - seg(k).t0;
/* approximate time at which `sub` is spoken inside segment k (char-proportional, punctuation-weighted) */
const wt = (s) => { let w = 0; for (const ch of s) w += /[.,?!।]/.test(ch) ? 4 : 1; return w; };
function atw(k, sub, nth = 0) {
  const s = seg(k), txt = s.say; let idx = -1, from = 0;
  for (let i = 0; i <= nth; i++) { idx = txt.indexOf(sub, from); from = idx + 1; }
  if (idx < 0) { console.warn("atw miss", k, sub); return s.t0; }
  return s.t0 + (wt(txt.slice(0, idx)) / wt(txt)) * (s.t1 - s.t0);
}

/* ---------- layers ---------- */
const stage = document.getElementById("stage");
const BG = h("div", null, null, stage, { position: "absolute", inset: 0, zIndex: 0 });
const FX = h("div", null, null, stage, { position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 });
const SC = h("div", null, null, stage, { position: "absolute", inset: 0, zIndex: 2 });
const HUD = h("div", null, null, stage, { position: "absolute", inset: 0, pointerEvents: "none", zIndex: 4 });
const SUB = h("div", null, null, stage, { position: "absolute", left: 0, right: 0, bottom: 46, display: "flex", justifyContent: "center", pointerEvents: "none", zIndex: 3 });
const FADE = h("div", null, null, stage, { position: "absolute", inset: 0, background: "#000", opacity: 0, pointerEvents: "none", zIndex: 5 });

const THEMES = {
  night:  "radial-gradient(1200px 800px at 15% 10%,rgba(96,120,255,.25),transparent 60%),linear-gradient(145deg,#060A1E 0%,#0D1848 55%,#1A1150 100%)",
  teal:   "radial-gradient(1200px 800px at 85% 15%,rgba(45,212,191,.22),transparent 60%),linear-gradient(145deg,#05141C 0%,#0A3646 58%,#0E2A55 100%)",
  plum:   "radial-gradient(1200px 800px at 80% 85%,rgba(236,100,180,.22),transparent 60%),linear-gradient(145deg,#12071F 0%,#2E1058 55%,#531A63 100%)",
  ember:  "radial-gradient(1200px 800px at 15% 85%,rgba(255,150,60,.22),transparent 60%),linear-gradient(145deg,#150A12 0%,#44122F 55%,#6E2630 100%)",
  slate:  "radial-gradient(1200px 800px at 50% 0%,rgba(124,156,255,.2),transparent 60%),linear-gradient(145deg,#080E1F 0%,#16233F 60%,#1C2D5A 100%)",
  forest: "radial-gradient(1200px 800px at 20% 20%,rgba(52,211,153,.2),transparent 60%),linear-gradient(145deg,#051410 0%,#0A3A2B 55%,#0C3157 100%)",
};
let zTheme = 1;
function themeLayer(name, tIn, first) {
  const e = h("div", null, null, BG, { position: "absolute", inset: 0, background: THEMES[name], zIndex: zTheme++ });
  if (first) return e;
  hide(e); A(e, tIn - 0.35, 0.9, { opacity: 0 }, { opacity: 1 }, "power1.inOut");
  return e;
}

/* persistent ambience: grid, glows, particles */
(function ambience() {
  const D = TLN.duration;
  const grid = h("div", null, null, FX, {
    position: "absolute", inset: -60, zIndex: 50, opacity: 0.9,
    backgroundImage: "radial-gradient(rgba(255,255,255,.09) 1.6px,transparent 1.8px)", backgroundSize: "56px 56px",
  });
  A(grid, 0, D, { x: 0, y: 0 }, { x: -56, y: -56 }, "none");
  const glow = (c, size, x0, y0, seed) => {
    const g = h("div", null, null, FX, { position: "absolute", width: size, height: size, left: 0, top: 0, borderRadius: "50%", zIndex: 51,
      background: `radial-gradient(circle,${c} 0%,transparent 62%)`, mixBlendMode: "screen" });
    let px = x0, py = y0, t = 0, r = seed;
    const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    while (t < D) {
      const nx = -300 + rnd() * 1900, ny = -300 + rnd() * 1000, d = 16 + rnd() * 8;
      A(g, t, d, { x: px, y: py }, { x: nx, y: ny }, "sine.inOut"); px = nx; py = ny; t += d;
    }
    return g;
  };
  glow("rgba(255,176,32,.16)", 1100, 1000, 100, 7);
  glow("rgba(80,140,255,.22)", 1300, -200, 400, 11);
  glow("rgba(45,212,191,.12)", 1000, 700, 600, 23);
  /* floating particles */
  let r = 99; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 18; i++) {
    const sz = 6 + rnd() * 14, x = rnd() * W;
    const p = h("div", null, null, FX, { position: "absolute", left: x, top: 0, width: sz, height: sz, zIndex: 52,
      borderRadius: rnd() > 0.5 ? "50%" : "3px", background: ["#FFB020", "#7C9CFF", "#2DD4BF", "#FF6B8A"][i % 4], opacity: 0 });
    let t = rnd() * 10;
    while (t < D) {
      const d = 28 + rnd() * 24;
      A(p, t, d, { y: H + 40, rotation: 0 }, { y: -80, rotation: 180 + rnd() * 180 }, "none");
      tl.fromTo(p, { opacity: 0 }, { keyframes: { opacity: [0, 0.32, 0.32, 0], easeEach: "none" }, duration: d, immediateRender: false }, t);
      t += d;
    }
  }
  /* vignette */
  h("div", null, null, FX, { position: "absolute", inset: 0, zIndex: 60, background: "radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.45) 100%)" });
})();

/* ---------- HUD (brand + progress) ---------- */
(function hud() {
  const brand = h("div", "brand", `<div class="logo">HC</div><div class="bname">HINDI COMMONSENSE</div>`, HUD, { position: "absolute", left: 64, top: 40, zIndex: 5 });
  tl.set(brand, { opacity: 0 }, 0);
  A(brand, 4.0, 0.8, { opacity: 0 }, { opacity: 1 }, "power1.out");   // appears after the hook
  const bar = h("div", null, null, HUD, { position: "absolute", left: 0, top: 0, height: 6, width: W, transformOrigin: "0 50%",
    background: "linear-gradient(90deg,#FFB020,#2DD4BF)", zIndex: 6 });
  A(bar, 0, TLN.duration, { scaleX: 0 }, { scaleX: 1 }, "none");
  A(FADE, TLN.duration - 1.1, 1.1, { opacity: 0 }, { opacity: 1 }, "power1.in");
})();

/* ---------- subtitles (English + Hindi meaning) ---------- */
(function subtitles() {
  const dev = /[ऀ-ॿ]/;
  Object.entries(TLN.segs).forEach(([k, s]) => {
    if (s.gap) return;
    const box = h("div", "sub", null, SUB, { position: "absolute", bottom: 0, opacity: 0 });
    const hi = dev.test(s.sub);
    h("div", hi ? "sl hi" : "sl en", s.sub, box);
    if (s.m) h("div", "sl m", s.m, box);
    A(box, s.t0 - 0.04, 0.22, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, "power2.out");
    A(box, s.t1 + 0.12, 0.16, { opacity: 1 }, { opacity: 0 }, "power1.in");
  });
})();

/* ---------- scene factory ---------- */
let sceneIdx = 0;
function scene(id, o = {}) {
  const sd = TLN.scenes.find((s) => s.id === id);
  const root = h("div", "scene", null, SC);
  const inner = h("div", "zoom", null, root);
  const n = ++sceneIdx;
  root.style.visibility = "hidden";
  themeLayer(o.theme || "night", sd.t0, n === 1);
  const enter = o.enter || "fade", tin = Math.max(0, sd.t0 - 0.28);
  if (n === 1) { tl.set(root, { autoAlpha: 1 }, 0); }
  else if (enter === "wipe")   A(root, tin, 0.8, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" }, { autoAlpha: 1, clipPath: "inset(0 0% 0 0)", ease: "power3.inOut" });
  else if (enter === "circle") A(root, tin, 0.9, { autoAlpha: 0, clipPath: "circle(0% at 50% 50%)" }, { autoAlpha: 1, clipPath: "circle(80% at 50% 50%)", ease: "power2.inOut" });
  else if (enter === "zoom")   A(root, tin, 0.7, { autoAlpha: 0, scale: 1.14 }, { autoAlpha: 1, scale: 1 });
  else if (enter === "up")     A(root, tin, 0.7, { autoAlpha: 0, y: 90 }, { autoAlpha: 1, y: 0 });
  else                         A(root, tin, 0.7, { autoAlpha: 0 }, { autoAlpha: 1 }, "power1.out");
  if (n > 1) sfx("whoosh", tin + 0.05, 0.7);
  if (!o.last) A(root, sd.t1 - 0.45, 0.45, { autoAlpha: 1 }, { autoAlpha: 0 }, "power1.in");
  A(inner, sd.t0, sd.t1 - sd.t0, { scale: 1 }, { scale: 1.028 }, "none");
  const api = { root, inner, t0: sd.t0, t1: sd.t1, sd };
  if (!o.noBadge && n > 1) {                                    // chapter badge (top-right)
    const b = h("div", "badge", `<span class="num">${String(n - 2).padStart(2, "0")}</span><span class="bt">${sd.chapter.toUpperCase()}</span>`, inner, { position: "absolute", right: 64, top: 38, zIndex: 5 });
    slideIn(b, sd.t0 + 0.2, 60, 0.6);
  }
  /* a "stage" = group of elements visible for [a,b] */
  api.stage = (a, b, css) => {
    const g = h("div", "grp", null, inner, Object.assign({ position: "absolute", inset: 0 }, css || {}));
    hide(g);
    A(g, a, 0.45, { opacity: 0, y: 24 }, { opacity: 1, y: 0 });
    if (b != null) A(g, b - 0.4, 0.4, { opacity: 1, y: 0 }, { opacity: 0, y: -24 }, "power1.in");
    return g;
  };
  return api;
}

/* ---------- reusable components ---------- */
function chip(parent, text, role = "obj", fs = 84, extra = {}) {
  const c = h("div", "chip c-" + role, text, parent, Object.assign({ fontSize: fs + "px" }, extra));
  gsap.set(c, { x: 0, y: 0, transformOrigin: "50% 55%" });
  return c;
}
function layoutRow(chips, cx, y, gap) {
  const ws = chips.map((c) => c.offsetWidth), total = ws.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
  let x = cx - total / 2;
  return ws.map((w) => { const p = { x, y, w }; x += w + gap; return p; });
}
const place = (chips, pos) => chips.forEach((c, i) => gsap.set(c, { x: pos[i].x, y: pos[i].y }));
/* "She:subj is:aux reading:main a_book:obj" -> chips */
function sentence(parent, spec, o = {}) {
  const fs = o.fs || 84, items = spec.split(" ").map((w) => { const [t, r] = w.split(":"); return [t.replace(/_/g, " "), r || "obj"]; });
  const chips = items.map(([t, r]) => chip(parent, t, r, fs));
  const pos = layoutRow(chips, o.cx ?? 960, o.y ?? 400, o.gap ?? 22);
  place(chips, pos);
  return { chips, pos, fs };
}
const tag = (parent, text, color, css) => h("div", "tagp", text, parent, Object.assign({ background: color }, css || {}));
const card = (parent, css, cls = "") => h("div", "card " + cls, null, parent, Object.assign({ position: "absolute" }, css));
const centerX = (el, y) => { el.style.left = "0px"; el.style.width = W + "px"; el.style.textAlign = "center"; el.style.top = y + "px"; el.style.position = "absolute"; return el; };

/* particle burst at (x,y) at time t */
function burst(parent, x, y, t, color = "#FFB020", n = 14, R = 130) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.3, s = 8 + (i % 3) * 5;
    const p = h("div", null, null, parent, { position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: i % 2 ? "50%" : "2px", background: i % 3 === 0 ? "#fff" : color, opacity: 0 });
    A(p, t, 0.8, { opacity: 1, x: 0, y: 0, scale: 1 }, { opacity: 0, x: Math.cos(a) * R * (0.7 + (i % 4) * 0.15), y: Math.sin(a) * R * (0.7 + (i % 4) * 0.15), scale: 0.2 }, "power2.out");
  }
}
function ring(parent, x, y, t, color = "#34D399", size = 160) {
  const r = h("div", null, null, parent, { position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", border: `4px solid ${color}`, opacity: 0 });
  A(r, t, 0.7, { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.8 }, "power2.out");
}
