/* Scenes 1-3: Hook, Intro, What is an auxiliary verb */
const SCENE_BUILDERS = [];

/* ============================== HOOK ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("hook", { theme: "night", noBadge: true }), R = S.inner;
  const fs = 92, y = 370;
  const kick = h("div", "kicker", "CAN YOU SPOT THE PROBLEM?", R); centerX(kick, 190); fadeIn(kick, 0.5, 0.7);
  A(kick, t0("h6") - 0.4, 0.4, { opacity: 1 }, { opacity: 0 }, "power1.in");

  const cShe = chip(R, "She", "subj", fs), cRead = chip(R, "reading", "main", fs), cBook = chip(R, "a book", "obj", fs);
  const cIs = chip(R, "is", "aux", fs), slot = chip(R, '<span style="opacity:0">is</span>', "ghost", fs);
  const q = h("div", null, "?", R, { position: "absolute", left: 0, top: 0, fontWeight: 800, fontSize: fs + "px", color: "#FFB020", opacity: 0 });
  hide(cShe); hide(cRead); hide(cBook); hide(cIs); hide(slot);
  const tight = layoutRow([cShe, cRead, cBook], 960, y, 20);
  const open = layoutRow([cShe, slot, cRead, cBook], 960, y, 20);
  place([cShe, cRead, cBook], tight); gsap.set(cIs, { x: open[1].x, y }); gsap.set(slot, { x: open[1].x, y });
  gsap.set(q, { x: open[1].x + open[1].w / 2 - 28, y: y + 18 });
  const rowL = tight[0].x, rowW = tight[2].x + tight[2].w - tight[0].x;
  const rowL2 = open[0].x, rowW2 = open[3].x + open[3].w - open[0].x;

  pop(cShe, atw("h1", "She reading") - 0.05, 0.5);
  pop(cRead, atw("h1", "reading") - 0.05, 0.5);
  pop(cBook, atw("h1", "a book") - 0.05, 0.5);
  sfx("pop", atw("h1", "She reading"), 0.7); sfx("pop", atw("h1", "reading"), 0.7); sfx("pop", atw("h1", "a book"), 0.7);

  /* wrong: red squiggle + X, words shake */
  const tWrong = t0("h2") + 0.1, tOpenX = atw("h2", "One tiny") - 0.2;
  const redbar = h("div", null, null, R, { position: "absolute", left: rowL, top: y + fs * 1.64 + 22, width: rowW, height: 10, borderRadius: 6, background: "var(--bad)", transformOrigin: "0 50%", opacity: 0 });
  A(redbar, tWrong, 0.6, { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1 });
  const wrongTag = h("div", "ico", icon("circle-x", 66, "#FB7185"), R, { position: "absolute", left: rowL + rowW + 40, top: y + 30, opacity: 0 });
  pop(wrongTag, tWrong + 0.2, 0.5); sfx("buzz", tWrong + 0.2, 0.55);
  A(wrongTag, tOpenX, 0.8, { x: 0 }, { x: (open[3].x + open[3].w) - (tight[2].x + tight[2].w) }, "power3.inOut");
  [cShe, cRead, cBook].forEach((c, i) => tl.fromTo(c, { rotation: 0 }, { keyframes: { rotation: [0, -2.5, 2.5, -2, 2, 0] }, duration: 0.7, immediateRender: false }, tWrong + 0.15 + i * 0.05));
  /* open a gap, flash question mark */
  const tOpen = atw("h2", "One tiny") - 0.2;
  A(cShe, tOpen, 0.8, { x: tight[0].x }, { x: open[0].x }, "power3.inOut");
  A(cRead, tOpen, 0.8, { x: tight[1].x }, { x: open[2].x }, "power3.inOut");
  A(cBook, tOpen, 0.8, { x: tight[2].x }, { x: open[3].x }, "power3.inOut");
  A(redbar, tOpen, 0.8, { left: rowL, width: rowW }, { left: rowL2, width: rowW2 }, "power3.inOut");
  fadeIn(slot, tOpen + 0.4, 0.4);
  tl.fromTo(q, { opacity: 0.15 }, { opacity: 1, duration: 0.35, repeat: 9, yoyo: true, ease: "sine.inOut", immediateRender: false }, tOpen + 0.5);
  /* the fix: "is" flies in */
  const tIs = atw("h4", "is,") - 0.15, tLand = tIs + 0.85;
  A(q, tIs, 0.2, { opacity: 1 }, { opacity: 0 }); A(slot, tIs, 0.3, { opacity: 1 }, { opacity: 0 });
  sfx("whoosh", tIs, 0.9);
  A(cIs, tIs, 0.85, { opacity: 0, y: y + 560, scale: 2.6, rotation: -220 }, { opacity: 1, y, scale: 1, rotation: 0 }, "back.out(1.25)");
  sfx("pop", tLand, 1); sfx("sparkle", tLand, 0.9);
  burst(R, open[1].x + open[1].w / 2, y + fs * 0.82, tLand, "#FFB020", 18, 190);
  ring(R, open[1].x + open[1].w / 2, y + fs * 0.82, tLand, "#FFB020", 200);
  A(redbar, tLand, 0.3, { opacity: 1 }, { opacity: 0 }); A(wrongTag, tLand, 0.3, { opacity: 1 }, { opacity: 0 });
  const green = h("div", null, null, R, { position: "absolute", left: rowL2, top: y + fs * 1.64 + 22, width: rowW2, height: 10, borderRadius: 6, background: "var(--good)", transformOrigin: "0 50%", opacity: 0, boxShadow: "0 0 24px rgba(52,211,153,.7)" });
  A(green, tLand + 0.1, 0.7, { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1 });
  const ok = h("div", "ico", icon("circle-check", 66, "#34D399"), R, { position: "absolute", left: rowL2 + rowW2 + 40, top: y + 30, opacity: 0 });
  pop(ok, tLand + 0.35, 0.5); sfx("ding", tLand + 0.35, 0.8);

  /* name it: auxiliary verb */
  const tH5 = t0("h5") + 0.2;
  [cShe, cRead, cBook].forEach((c) => A(c, tH5, 0.5, { opacity: 1 }, { opacity: 0.3 }));
  A(green, tH5, 0.4, { opacity: 1 }, { opacity: 0 }); A(ok, tH5, 0.4, { opacity: 1 }, { opacity: 0 });
  tl.fromTo(cIs, { scale: 1 }, { scale: 1.22, duration: 0.6, ease: "back.out(2)", immediateRender: false }, tH5);
  const nameTag = h("div", null, `<div class="tagp" style="background:#FFB020;font-size:30px;padding:10px 26px">AUXILIARY VERB</div><div class="mean" style="font-size:46px;margin-top:12px">सहायक क्रिया</div>`, R,
    { position: "absolute", left: open[1].x + open[1].w / 2 - 250, width: 500, top: y + fs * 1.64 + 60, textAlign: "center" });
  pop(nameTag, tH5 + 0.3, 0.6); sfx("pop", tH5 + 0.3, 0.8);
  const arrowUp = h("div", "ico", icon("arrow-up", 56, "#FFB020", 3), R, { position: "absolute", left: open[1].x + open[1].w / 2 - 28, top: y + fs * 1.64 + 4 });
  hide(arrowUp); A(arrowUp, tH5 + 0.2, 0.5, { opacity: 0, y: 20 }, { opacity: 1, y: 0 });
  /* title */
  const title = h("div", "h1", `<span style="background:linear-gradient(90deg,#FFD166,#FF9F1C);-webkit-background-clip:text;color:transparent">Auxiliary Verbs</span>`, R); centerX(title, 120);
  pop(title, t0("h6") - 0.1, 0.7, { y: 40 });
  const tsub = h("div", "dv", "सहायक क्रियाएँ — इंग्लिश की सबसे ज़रूरी छोटी चीज़", R, { fontSize: "36px", color: "#DCE6FF" }); centerX(tsub, 235);
  rise(tsub, t0("h6") + 0.4, 0.6, 20);
  /* practice teaser */
  const tz = h("div", "card", `<span class="ico" style="margin-right:16px;vertical-align:middle">${icon("trophy", 52, "#FFB020")}</span><span style="font-weight:700;font-size:38px;vertical-align:middle">Practice test at the end!</span>`, R,
    { position: "absolute", left: 560, width: 800, top: 690, padding: "22px 36px", textAlign: "center", borderRadius: "60px" });
  pop(tz, atw("h7", "practice test") - 0.1, 0.6); sfx("pop", atw("h7", "practice test"), 0.8);
});

/* ============================== INTRO ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("intro", { theme: "slate", enter: "circle", noBadge: true }), R = S.inner;
  const g = h("div", null, null, R, { position: "absolute", inset: 0 });
  const logo = h("div", "logo", "HC", g, { position: "absolute", left: 960 - 110, top: 190, width: 220, height: 220, borderRadius: "58px", fontSize: "96px", boxShadow: "0 20px 80px rgba(255,159,28,.6)" });
  hide(logo); A(logo, S.t0 + 0.15, 1.0, { opacity: 0, scale: 0.2, rotation: -160 }, { opacity: 1, scale: 1, rotation: 0 }, "back.out(1.5)");
  sfx("sparkle", S.t0 + 0.4, 0.9);
  burst(g, 960, 300, S.t0 + 0.8, "#FFB020", 20, 260);
  const name = h("div", "h1", "", g, { fontSize: "104px" }); centerX(name, 450);
  "Hindi Commonsense".split("").forEach((ch, i) => {
    const sp = h("span", null, ch === " " ? "&nbsp;" : ch, name, { display: "inline-block", opacity: 0 });
    A(sp, S.t0 + 0.7 + i * 0.04, 0.45, { opacity: 0, y: 40 }, { opacity: 1, y: 0 });
  });
  const tg = h("div", "dv", `English made simple <span style="color:#FFB020">•</span> इंग्लिश अब आसान`, g, { fontSize: "44px", color: "#DCE6FF" }); centerX(tg, 590);
  rise(tg, S.t0 + 1.7, 0.7, 24);
  A(g, t0("i3") - 0.05, 0.6, { opacity: 1, y: 0, scale: 1 }, { opacity: 0, y: -60, scale: 0.9 }, "power2.in");

  /* agenda */
  const head = h("div", "kicker", "TODAY'S PLAN", R); centerX(head, 120); fadeIn(head, t0("i3"), 0.6);
  const items = [
    ["What is an Auxiliary Verb?", "ऑक्ज़िलरी वर्ब क्या है?", "lightbulb", "i4", 0],
    ["The 3 Families of Helpers", "तीन परिवार: Be, Do, Have", "users", "i5", 0],
    ["4 Powerful Jobs", "चार ज़रूरी काम", "zap", "i6", 0],
    ["Common Mistakes", "आम गलतियाँ और उनके हल", "triangle-alert", "i7", 0],
    ["Practice Time", "अभ्यास और रिकैप", "target", "i7", 1],
  ];
  items.forEach(([en, hi, ic, k, nth], i) => {
    const row = card(R, { left: 380, top: 200 + i * 116, width: 1160, height: 98, borderRadius: "28px" });
    const ts = nth ? atw("i7", "And five") - 0.1 : t0(k);
    h("div", "num-dot", String(i + 1), row, { position: "absolute", left: 22, top: 18 });
    h("div", null, en, row, { position: "absolute", left: 110, top: 12, fontWeight: 700, fontSize: "38px" });
    h("div", "mean", hi, row, { position: "absolute", left: 110, top: 58, fontSize: "26px" });
    h("div", "ico", icon(ic, 46, "#FFB020"), row, { position: "absolute", right: 34, top: 25 });
    slideIn(row, ts, 140, 0.65); sfx("pop", ts + 0.1, 0.6);
  });
});

/* ============================== WHAT IS IT ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("what", { theme: "teal", enter: "wipe" });
  const R = S.inner;
  const A_ = S.stage(S.t0 + 0.1, t0("w3") - 0.05), B_ = S.stage(t0("w3") - 0.05, t0("w5") - 0.05),
        C_ = S.stage(t0("w5") - 0.05, t0("w7") - 0.05), D_ = S.stage(t0("w7") - 0.05, t0("w8") - 0.05),
        E_ = S.stage(t0("w8") - 0.05, t0("w11") - 0.05), F_ = S.stage(t0("w11") - 0.05, null);

  /* A: verb = action word */
  const aH = h("div", "h1", `<span class="mainc">Verb</span> = Action Word`, A_); centerX(aH, 120);
  const aHi = h("div", "mean", "क्रिया यानी काम बताने वाला शब्द", A_, { fontSize: "36px" }); centerX(aHi, 240);
  const verbs = [["Eat", "खाना", "utensils", "Eat"], ["Read", "पढ़ना", "book-open", "read"], ["Play", "खेलना", "play", "play"], ["Write", "लिखना", "pen-line", "write"]];
  verbs.forEach(([en, hi, ic, kw], i) => {
    const c = card(A_, { left: 215 + i * 380, top: 330, width: 340, height: 320 });
    h("div", "ico", icon(ic, 96, "#2DD4BF", 2), c, { position: "absolute", left: 0, width: 340, top: 40, justifyContent: "center", display: "flex" });
    h("div", null, en, c, { position: "absolute", left: 0, width: 340, top: 170, textAlign: "center", fontWeight: 800, fontSize: "62px" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 340, top: 245, textAlign: "center", fontSize: "38px" });
    const ts = atw("w1", kw === "Eat" ? "Eat, read" : kw, 0) - 0.1; pop(c, ts, 0.5); sfx("pop", ts, 0.7);
  });
  const mvt = h("div", null, `<div class="tagp" style="background:#2DD4BF;font-size:28px">MAIN VERB</div> <span class="dv" style="font-size:38px;margin-left:12px">मुख्य क्रिया — असली काम</span>`, A_);
  centerX(mvt, 700); pop(mvt, t0("w2") + 0.2, 0.6); sfx("ding", t0("w2") + 0.2, 0.6);

  /* B: auxiliary = helper */
  const hh = h("div", "ico", icon("hand-helping", 150, "#FFB020", 1.6), B_, { position: "absolute", left: 960 - 75, top: 110 }); pop(hh, t0("w3") + 0.1, 0.7);
  const bw = h("div", "h1", `<span class="aux">Auxiliary</span> = Helper`, B_, { fontSize: "104px" }); centerX(bw, 300); pop(bw, atw("w3", "auxiliary means") - 0.1, 0.7, { y: 40 });
  const bhi = h("div", "mean", "सहायक क्रिया  •  मददगार", B_, { fontSize: "52px" }); centerX(bhi, 450); rise(bhi, atw("w3", "auxiliary") + 1.2, 0.6, 20);
  const alt = h("div", null, `also called <span class="tagp" style="background:#FFB020;font-size:34px;margin-left:12px">HELPING VERB</span>`, B_, { fontSize: "40px", color: "#DCE6FF" }); centerX(alt, 590);
  pop(alt, t0("w4") + 0.2, 0.6);
  /* mini diagram: aux chip nudging main chip */
  const m1 = chip(B_, "is", "aux", 62), m2 = chip(B_, "reading", "main", 62), plus = h("div", "ico", icon("arrow-right", 60, "#fff", 3), B_);
  const pr = layoutRow([m1, m2], 960, 690, 80); place([m1, m2], pr); gsap.set(plus, { x: pr[0].x + pr[0].w + 10 - 0, y: 700, position: "absolute" });
  plus.style.position = "absolute"; plus.style.left = "0px"; plus.style.top = "0px"; gsap.set(plus, { x: pr[0].x + pr[0].w + 8, y: 692 });
  pop(m1, t0("w4") + 0.6, 0.5); pop(m2, t0("w4") + 0.9, 0.5); fadeIn(plus, t0("w4") + 0.85, 0.4);

  /* C: sentence with labels */
  const sC = sentence(C_, "She:subj is:aux reading:main a_book:obj", { y: 330, fs: 84, gap: 24 });
  const cs = [atw("w5", "She is"), atw("w5", "She is") + 0.35, atw("w5", "Reading is"), atw("w5", "a book") ];
  const lbl = [["SUBJECT", "कर्ता", "#7C9CFF"], ["HELPER", "सहायक क्रिया", "#FFB020"], ["MAIN VERB", "मुख्य क्रिया", "#2DD4BF"], ["OBJECT", "कर्म", "#A9B8D6"]];
  sC.chips.forEach((c, i) => pop(c, S.t0 + 0.2 === 0 ? 0 : t0("w5") + 0.2 + i * 0.35, 0.5));
  const tM = atw("w5", "Reading is"), tH = atw("w5", "Is is the helper");
  [[0, t0("w5") + 1.3], [3, t0("w5") + 1.6], [2, tM], [1, tH]].forEach(([i, ts]) => {
    const p = sC.pos[i], box = h("div", null, `<div class="tagp" style="background:${lbl[i][2]};font-size:24px">${lbl[i][0]}</div><div class="mean" style="font-size:30px;margin-top:6px">${lbl[i][1]}</div>`, C_,
      { position: "absolute", left: p.x + p.w / 2 - 140, width: 280, top: 330 + 84 * 1.64 + 24, textAlign: "center" });
    pop(box, ts, 0.5); sfx("pop", ts, 0.6);
  });
  tl.fromTo(sC.chips[2], { scale: 1 }, { scale: 1.1, duration: 0.4, yoyo: true, repeat: 1, immediateRender: false }, tM);
  tl.fromTo(sC.chips[1], { scale: 1 }, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1, immediateRender: false }, tH);
  const hint = card(C_, { left: 330, top: 660, width: 1260, height: 130, borderRadius: "30px" });
  h("div", null, `<div><span class="mainc" style="font-weight:800">reading</span> <span class="dv" style="font-size:34px">= असली काम</span> &nbsp;&nbsp;|&nbsp;&nbsp; <span class="aux" style="font-weight:800">is</span> <span class="dv" style="font-size:34px">= काम अभी हो रहा है (समय)</span></div>`, hint,
    { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: 600 });
  pop(hint, t0("w6") + 0.2, 0.6);

  /* D: two more sentences */
  const d1 = sentence(D_, "They:subj have:aux finished:main", { y: 190, fs: 78, gap: 22 });
  const d2 = sentence(D_, "We:subj do:aux not:not know:main", { y: 470, fs: 78, gap: 22 });
  const td1 = atw("w7", "They have") - 0.1, td2 = atw("w7", "We do") - 0.1;
  d1.chips.forEach((c, i) => pop(c, td1 + i * 0.25, 0.5)); d2.chips.forEach((c, i) => pop(c, td2 + i * 0.22, 0.5));
  [[d1, 190, td1 + 0.9], [d2, 470, td2 + 0.9]].forEach(([d, yy, ts]) => {
    const p = d.pos[1], lab = h("div", null, `<div class="ico">${icon("arrow-up", 44, "#FFB020", 3)}</div><div class="tagp" style="background:#FFB020;font-size:24px">HELPER</div>`, D_,
      { position: "absolute", left: p.x + p.w / 2 - 80, width: 160, top: yy + 78 * 1.64 + 10, textAlign: "center" });
    pop(lab, ts, 0.5);
  });

  /* E: cricket */
  const L = card(E_, { left: 200, top: 190, width: 700, height: 520 }), Rr = card(E_, { left: 1020, top: 190, width: 700, height: 520 });
  h("div", null, "🏏", L, { position: "absolute", left: 0, width: 700, top: 40, textAlign: "center", fontSize: "150px" });
  h("div", null, "BATTER", L, { position: "absolute", left: 0, width: 700, top: 230, textAlign: "center", fontWeight: 800, fontSize: "60px" });
  h("div", null, "scores the runs", L, { position: "absolute", left: 0, width: 700, top: 310, textAlign: "center", fontSize: "38px", color: "#DCE6FF" });
  h("div", null, `<span class="tagp" style="background:#2DD4BF;font-size:30px">MAIN VERB</span>`, L, { position: "absolute", left: 0, width: 700, top: 400, textAlign: "center" });
  h("div", null, "☝️", Rr, { position: "absolute", left: 0, width: 700, top: 40, textAlign: "center", fontSize: "150px" });
  h("div", null, "UMPIRE", Rr, { position: "absolute", left: 0, width: 700, top: 230, textAlign: "center", fontWeight: 800, fontSize: "60px" });
  h("div", null, "decides the rules", Rr, { position: "absolute", left: 0, width: 700, top: 310, textAlign: "center", fontSize: "38px", color: "#DCE6FF" });
  h("div", null, `<span class="tagp" style="background:#FFB020;font-size:30px">AUXILIARY VERB</span>`, Rr, { position: "absolute", left: 0, width: 700, top: 400, textAlign: "center" });
  slideIn(L, t0("w8") + 0.1, -160, 0.7); sfx("pop", t0("w8") + 0.2, 0.7);
  const tU = atw("w9", "But the umpire");
  slideIn(Rr, tU, 160, 0.7); sfx("pop", tU + 0.1, 0.7);
  const qc = ["Is it out?", "Is it a four?", "Is it a no-ball?"].map((s) => chip(E_, s, "aux", 32));
  const qp = layoutRow(qc, 1370, 745, 22); place(qc, qp);
  qc.forEach((c, i) => { const ts = [atw("w9", "Is it out"), atw("w9", "Is it a four"), atw("w9", "Is it a no-ball")][i]; pop(c, ts, 0.45); sfx("pop", ts, 0.5); });
  const lqc = chip(E_, "रन बनाता है", "main", 32); gsap.set(lqc, { x: 550 - lqc.offsetWidth / 2, y: 745 }); pop(lqc, t0("w8") + 1.2, 0.45);

  /* F: equation */
  const eq = (y, role, word, big, hi, t, col) => {
    const c = chip(F_, word, role, 66), r = h("div", "chip c-glass", `${big} <span class="dv" style="font-size:42px;color:#FFD98A">${hi}</span>`, F_, { fontSize: "58px", border: `2px solid ${col}` });
    const eqs = h("div", null, "=", F_, { position: "absolute", fontWeight: 800, fontSize: "80px", color: "#fff" });
    const wL = c.offsetWidth, wR = r.offsetWidth, tot = wL + wR + 120, x0 = 960 - tot / 2;
    gsap.set(c, { x: x0, y }); gsap.set(eqs, { x: x0 + wL + 24, y: y - 6 }); gsap.set(r, { x: x0 + wL + 120, y: y + 6 });
    pop(c, t, 0.5); fadeIn(eqs, t + 0.3, 0.3); slideIn(r, t + 0.45, 60, 0.6); sfx("pop", t, 0.7);
  };
  eq(210, "main", "Main verb", "MEANING", "अर्थ", t0("w11") + 0.1, "#2DD4BF");
  eq(420, "aux", "Auxiliary verb", "STRUCTURE", "ढाँचा", atw("w11", "The auxiliary") - 0.1, "#FFB020");
  const trio = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:10px">${icon("clock", 46, "#FFB020")}</span>time &nbsp;&nbsp;<span class="ico" style="vertical-align:middle;margin-right:10px">${icon("circle-help", 46, "#FFB020")}</span>questions &nbsp;&nbsp;<span class="ico" style="vertical-align:middle;margin-right:10px">${icon("circle-x", 46, "#FFB020")}</span>negatives`, F_, { fontSize: "40px", fontWeight: 600, color: "#DCE6FF" });
  centerX(trio, 650); rise(trio, t1("w11") - 1.3, 0.6, 24);
});

/* ============================== HINDI CONNECTION ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("hindi", { theme: "forest", enter: "zoom" });
  const G = S.stage(S.t0 + 0.1, null);
  const th = h("div", "h2", `You <span class="aux">already know</span> helpers!`, G); centerX(th, 120); pop(th, t0("y1") + 0.2, 0.7);
  const thi = h("div", "mean", "हिंदी में भी वही काम होता है", G, { fontSize: "38px" }); centerX(thi, 205); rise(thi, t0("y1") + 1.0, 0.5, 16);
  const rows = [
    ["मैं पढ़ <b>रहा हूँ</b>", "I:subj am:aux reading:main", "रहा हूँ  =  am + -ing", atw("y2", "जैसे") - 0.1],
    ["वह जा <b>चुका है</b>", "He:subj has:aux gone:main", "चुका है  =  has + 3rd form", atw("y4", "Next") + 0.3],
    ["<b>क्या</b> तुम चाय पीते हो?", "Do:aux you:subj drink:main tea:obj ?:obj", "क्या  =  Do / Does / Did", atw("y5", "Questions") + 0.2],
    ["मैं चाय <b>नहीं</b> पीता", "I:subj do:aux not:not drink:main tea:obj", "नहीं  =  do + not", atw("y6", "Negatives") + 0.2],
  ];
  rows.forEach(([hi, spec, lab, ts], i) => {
    const c = card(G, { left: 200, top: 262 + i * 148, width: 1520, height: 134, borderRadius: "30px" });
    const hp = h("div", "dv", hi, c, { position: "absolute", left: 44, top: 12, fontSize: "52px" });
    hp.querySelectorAll("b").forEach((b) => { b.style.color = "#FFB020"; b.style.fontWeight = 800; });
    h("div", "mean", lab, c, { position: "absolute", left: 44, top: 90, fontSize: "28px" });
    h("div", "ico", icon("arrow-right", 56, "#FFB020", 3), c, { position: "absolute", left: 690, top: 38 });
    const s = sentence(c, spec, { cx: 1190, y: 30, fs: 50, gap: 12 });
    slideIn(c, ts, -90, 0.6); sfx("pop", ts, 0.6);
    s.chips.forEach((ch, j) => pop(ch, ts + 0.9 + j * 0.15, 0.4));
    tl.fromTo(hp, { scale: 1 }, { scale: 1.06, duration: 0.4, yoyo: true, repeat: 1, immediateRender: false, transformOrigin: "0 50%" }, ts + 0.3);
  });
  const fin = h("div", "mean", "जगह अलग, काम वही", G, { fontSize: "44px" }); centerX(fin, 20); fin.style.top = "850px"; fin.style.display = "none";
});
