/* Scenes 4-5: Families (Be/Do/Have) and the Four Jobs */

/* ============================== FAMILIES ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("fam", { theme: "plum", enter: "zoom" }), R = S.inner;
  const COL = { BE: "#A78BFA", DO: "#38BDF8", HAVE: "#F472B6" };
  const tBe = t0("f2") - 0.05, tDo = t0("f7") - 0.05, tHave = t0("f10") - 0.05, tEnd = t0("f13") - 0.05;

  /* overview */
  const O = S.stage(S.t0 + 0.1, tBe);
  const ov = [["BE", "होना", "am · is · are · was · were", "users"], ["DO", "करना  (सवाल / नकार)", "do · does · did", "repeat"], ["HAVE", "पास होना / हो चुका", "have · has · had", "layers"]];
  ov.forEach(([n, hi, ws, ic], i) => {
    const c = card(O, { left: 150 + i * 560, top: 210, width: 500, height: 540 });
    c.style.borderColor = COL[n]; c.style.boxShadow = `0 0 60px ${COL[n]}55, 0 34px 90px rgba(0,0,0,.4)`;
    h("div", "ico", icon(ic, 70, COL[n]), c, { position: "absolute", left: 0, width: 500, top: 40, display: "flex", justifyContent: "center" });
    h("div", null, n, c, { position: "absolute", left: 0, width: 500, top: 130, textAlign: "center", fontWeight: 800, fontSize: "120px", color: COL[n], lineHeight: 1 });
    h("div", null, ws, c, { position: "absolute", left: 0, width: 500, top: 300, textAlign: "center", fontWeight: 600, fontSize: "30px", color: "#DCE6FF" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 500, top: 380, textAlign: "center", fontSize: "38px" });
    h("div", null, "FAMILY " + (i + 1), c, { position: "absolute", left: 0, width: 500, top: 470, textAlign: "center", fontWeight: 700, fontSize: "22px", letterSpacing: ".2em", color: "#AEBBDD" });
    const ts = t0("f1") + 1.7 + i * 0.85; pop(c, ts, 0.6, { s0: 0.8, y: 60 }); sfx("pop", ts, 0.8);
  });

  /* helper: family heading */
  const head = (g, name, hi, t) => {
    const hd = h("div", null, `<span class="tagp" style="background:${COL[name]};font-size:34px;padding:10px 28px">${name} FAMILY</span><span class="mean" style="font-size:44px;margin-left:24px">${hi}</span>`, g);
    centerX(hd, 120); pop(hd, t, 0.55);
  };
  const exRows = (g, specs, keyTimes, hiTexts) => {
    specs.forEach((sp, i) => {
      const s = sentence(g, sp, { y: 200 + i * 190, fs: 64, gap: 18 }), ts = keyTimes[i];
      s.chips.forEach((c, j) => pop(c, ts + j * 0.18, 0.45)); sfx("pop", ts, 0.6);
      const hi = h("div", "mean", hiTexts[i], g, { fontSize: "34px" }); centerX(hi, 200 + i * 190 + 64 * 1.64 + 10); rise(hi, ts + 0.7, 0.5, 14);
    });
  };

  /* ---- BE ---- */
  const B1 = S.stage(tBe, t0("f4") - 0.05);
  head(B1, "BE", "होना (to be)", t0("f2") + 0.1);
  const bw = ["Am", "is", "are", "was", "were", "be", "been", "being"], bt = ["Am,", "is,", "are,", "was,", "were,", "be,", "been,", "being."];
  bw.forEach((w, i) => {
    const c = chip(B1, w.toLowerCase(), "glass", 76); c.style.borderColor = COL.BE; c.style.background = `linear-gradient(160deg,${COL.BE}55,${COL.BE}22)`;
    const row = Math.floor(i / 4), idx = i % 4, rowW = bw.slice(row * 4, row * 4 + 4);
    gsap.set(c, { x: 200 + idx * 360 + (360 - c.offsetWidth) / 2, y: 250 + row * 190 });
    const ts = atw("f2", bt[i]) - 0.05; pop(c, ts, 0.45); sfx("pop", ts, 0.55);
  });
  const call = h("div", "card", `<span style="font-weight:800;font-size:56px;color:${COL.BE}">BE</span> <span class="dv" style="font-size:46px"> = होना</span>&nbsp;&nbsp; <span style="font-size:34px;color:#DCE6FF">am · is · are → हूँ · है · हैं &nbsp;|&nbsp; was · were → था · थे</span>`, B1,
    { position: "absolute", left: 160, width: 1600, top: 640, padding: "26px 30px", textAlign: "center" });
  pop(call, t0("f3") + 0.8, 0.6);
  /* pronoun table */
  const B2 = S.stage(t0("f4") - 0.05, t0("f6") - 0.05);
  const colX = [210, 650, 1130], colW = [420, 460, 460], hdrY = 150, rowH = 128;
  const hdr = ["SUBJECT", "PRESENT", "PAST"], hdrHi = ["कर्ता", "वर्तमान", "भूतकाल"];
  hdr.forEach((t, i) => {
    const e = h("div", null, `${t}<div class="mean" style="font-size:24px;letter-spacing:0">${hdrHi[i]}</div>`, B2, { position: "absolute", left: colX[i], width: colW[i], top: hdrY, textAlign: "center", fontWeight: 700, fontSize: "28px", letterSpacing: ".2em", color: "#AEBBDD" });
    fadeIn(e, t0("f4") + 0.1, 0.5);
  });
  const rows = [["I", "am", "was"], ["You", "are", "were"], ["He · She · It", "is", "was"], ["We · They", "are", "were"]];
  const rowEls = rows.map((r, i) => {
    const bar = h("div", null, null, B2, { position: "absolute", left: 180, top: 230 + i * rowH, width: 1440, height: rowH - 16, borderRadius: "26px", background: "rgba(255,255,255,.07)", border: "1.5px solid rgba(255,255,255,.12)" });
    const cs = [h("div", null, r[0], B2, { position: "absolute", left: colX[0], width: colW[0], top: 230 + i * rowH + 20, textAlign: "center", fontWeight: 700, fontSize: "50px", color: "#BFD0FF" }),
      chip(B2, r[1], "aux", 56), chip(B2, r[2], "glass", 56)];
    gsap.set(cs[1], { x: colX[1] + (colW[1] - cs[1].offsetWidth) / 2, y: 230 + i * rowH + 12 });
    gsap.set(cs[2], { x: colX[2] + (colW[2] - cs[2].offsetWidth) / 2, y: 230 + i * rowH + 12 });
    cs[2].style.background = `linear-gradient(160deg,${COL.BE}66,${COL.BE}33)`;
    const ts = t0("f4") + 0.2 + i * 0.25; slideIn(bar, ts, -80, 0.5); cs.forEach((c) => slideIn(c, ts + 0.05, -60, 0.5));
    return { bar, cs };
  });
  const hlRow = (i, t, col, which) => {
    A(rowEls[i].bar, t, 0.3, { background: "rgba(255,255,255,.07)" }, { background: col + "55" });
    A(rowEls[i].bar, t + 0.95, 0.3, { background: col + "55" }, { background: "rgba(255,255,255,.07)" });
    tl.fromTo(rowEls[i].cs[which], { scale: 1 }, { scale: 1.18, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, t);
    sfx("pop", t, 0.45);
  };
  ["I am", "You are", "He, she", "We and"].forEach((s, i) => hlRow(i, atw("f4", s) - 0.05, "#FFB020", 1));
  ["I was", "He, she, it was", "You, we"].forEach((s, i) => hlRow([0, 2, 1][i], atw("f5", s) - 0.05, COL.BE, 2));
  hlRow(3, atw("f5", "they were") - 0.05, COL.BE, 2);
  /* examples */
  const B3 = S.stage(t0("f6") - 0.05, tDo);
  head(B3, "BE", "होना (to be)", t0("f6"));
  exRows(B3, ["I:subj am:aux a_teacher:obj", "She:subj is:aux happy:obj", "They:subj were:aux late:obj"],
    [atw("f6", "I am"), atw("f6", "She is"), atw("f6", "They were")], ["मैं शिक्षक हूँ।", "वह खुश है।", "वे देर से थे।"]);

  /* ---- DO ---- */
  const D1 = S.stage(tDo, t0("f9") - 0.05);
  head(D1, "DO", "करना — सवाल और नकार बनाना", t0("f7") + 0.1);
  const dw = [["do", "Do,", "I · you · we · they"], ["does", "Does,", "he · she · it"], ["did", "did,", "past (भूतकाल)"]];
  dw.forEach(([w, key, who], i) => {
    const c = chip(D1, w, "aux", 100), cx = 350 + i * 610;
    gsap.set(c, { x: cx - c.offsetWidth / 2, y: 250 });
    const ts = t0("f7") + 0.5 + i * 0.7; pop(c, ts, 0.5); sfx("pop", ts, 0.6);
    const col = card(D1, { left: cx - 250, top: 440, width: 500, height: 200, borderRadius: "30px" });
    h("div", "mean", "के साथ", col, { position: "absolute", left: 0, width: 500, top: 24, textAlign: "center", fontSize: "30px" });
    h("div", null, who, col, { position: "absolute", left: 0, width: 500, top: 80, textAlign: "center", fontWeight: 800, fontSize: i === 2 ? "40px" : "44px", color: "#fff" });
    const tt = atw("f8", i === 2 ? "did," : key); slideIn(col, tt - 0.05, 0, 0.5); hide(col); A(col, tt - 0.05, 0.55, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }); sfx("pop", tt, 0.5);
    A(c, tt, 0.4, { scale: 1 }, { scale: 1.15 }, "back.out(2)"); A(c, tt + 0.5, 0.3, { scale: 1.15 }, { scale: 1 });
  });
  const D2 = S.stage(t0("f9") - 0.05, tHave);
  head(D2, "DO", "करना", t0("f9"));
  exRows(D2, ["Do:aux you:subj like:main tea:obj ?:obj", "She:subj does:aux not:not know:main", "Did:aux he:subj call:main you:obj ?:obj"],
    [atw("f9", "Do you"), atw("f9", "She does"), atw("f9", "Did he")],
    ["क्या तुम्हें चाय पसंद है?", "वह नहीं जानती।", "क्या उसने तुम्हें फ़ोन किया?"]);

  /* ---- HAVE ---- */
  const H1 = S.stage(tHave, t0("f12") - 0.05);
  head(H1, "HAVE", "पास होना / काम पूरा हो चुका है", t0("f10") + 0.1);
  const hw = [["have", "Have,", "I · you · we · they"], ["has", "has,", "he · she · it"], ["had", "had", "past (भूतकाल)"]];
  hw.forEach(([w, key, who], i) => {
    const c = chip(H1, w, "aux", 100), cx = 350 + i * 610;
    gsap.set(c, { x: cx - c.offsetWidth / 2, y: 250 });
    const ts = t0("f10") + 0.5 + i * 0.7; pop(c, ts, 0.5); sfx("pop", ts, 0.6);
    const col = card(H1, { left: cx - 250, top: 440, width: 500, height: 200, borderRadius: "30px" });
    h("div", "mean", i === 2 ? "सब के साथ" : "के साथ", col, { position: "absolute", left: 0, width: 500, top: 24, textAlign: "center", fontSize: "30px" });
    h("div", null, who, col, { position: "absolute", left: 0, width: 500, top: 80, textAlign: "center", fontWeight: 800, fontSize: i === 2 ? "40px" : "44px", color: "#fff" });
    const tt = i === 2 ? atw("f11", "और has") + 1.3 : atw("f11", key === "Have," ? "Have, I" : "has, he"); hide(col); A(col, tt - 0.05, 0.55, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }); sfx("pop", tt, 0.5);
    A(c, tt, 0.4, { scale: 1 }, { scale: 1.15 }, "back.out(2)"); A(c, tt + 0.5, 0.3, { scale: 1.15 }, { scale: 1 });
  });
  const H2 = S.stage(t0("f12") - 0.05, tEnd);
  head(H2, "HAVE", "पास होना", t0("f12"));
  exRows(H2, ["I:subj have:aux a_bike:obj", "He:subj has:aux finished:main his_work:obj", "They:subj had:aux left:main"],
    [atw("f12", "I have"), atw("f12", "He has"), atw("f12", "They had")],
    ["मेरे पास बाइक है।", "उसने अपना काम पूरा कर लिया है।", "वे जा चुके थे।"]);

  /* ---- three families + modal teaser ---- */
  const E = S.stage(tEnd, null);
  ["BE", "DO", "HAVE"].forEach((n, i) => {
    const c = chip(E, n, "glass", 100); c.style.borderColor = COL[n]; c.style.background = `linear-gradient(160deg,${COL[n]}88,${COL[n]}33)`;
    const rw = [260, 230, 340][i]; gsap.set(c, { x: 330 + i * 460 + (360 - c.offsetWidth) / 2 + (i === 2 ? 20 : 0), y: 170 });
    pop(c, tEnd + 0.4 + i * 0.5, 0.5); sfx("pop", tEnd + 0.4 + i * 0.5, 0.6);
  });
  const mod = card(E, { left: 360, top: 460, width: 1200, height: 280, borderRadius: "40px" });
  mod.style.borderStyle = "dashed";
  h("div", null, `<span class="tagp" style="background:#FFD166;font-size:26px">BONUS · MODAL VERBS</span>`, mod, { position: "absolute", left: 0, width: 1200, top: 34, textAlign: "center" });
  h("div", null, "can  ·  will  ·  must", mod, { position: "absolute", left: 0, width: 1200, top: 100, textAlign: "center", fontWeight: 800, fontSize: "76px" });
  h("div", "mean", "अगले वीडियो में →", mod, { position: "absolute", left: 0, width: 1200, top: 210, textAlign: "center", fontSize: "38px" });
  pop(mod, t0("f14") + 0.2, 0.7); sfx("pop", t0("f14") + 0.3, 0.7);
});

/* ============================== FOUR JOBS ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("jobs", { theme: "ember", enter: "wipe" }), R = S.inner;
  const jobs = [["1", "SHOW TIME", "समय बताना", "clock"], ["2", "MAKE QUESTIONS", "सवाल बनाना", "circle-help"], ["3", "MAKE NEGATIVES", "नकार बनाना", "circle-x"], ["4", "SHORT ANSWERS", "छोटे जवाब", "message-circle"]];
  const J = { 1: t0("j1"), 2: t0("j6"), 3: t0("j12"), 4: t0("j16") };

  /* intro tiles */
  const I = S.stage(S.t0 + 0.1, t0("j1") - 0.05);
  jobs.forEach(([n, en, hi, ic], i) => {
    const c = card(I, { left: 130 + i * 410, top: 250, width: 370, height: 440 });
    h("div", "num-dot", n, c, { position: "absolute", left: 152, top: 34, width: 66, height: 66, fontSize: "34px" });
    h("div", "ico", icon(ic, 100, "#FFB020", 1.8), c, { position: "absolute", left: 0, width: 370, top: 130, display: "flex", justifyContent: "center" });
    h("div", null, en, c, { position: "absolute", left: 0, width: 370, top: 270, textAlign: "center", fontWeight: 800, fontSize: "34px", lineHeight: 1.15, padding: "0 20px" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 370, top: 370, textAlign: "center", fontSize: "34px" });
    const ts = atw("j0", "Why are") + 0.3 + i * 0.6; pop(c, ts, 0.55, { s0: 0.8, y: 60 }); sfx("pop", ts, 0.7);
  });

  /* stepper (persistent for the rest of the scene) */
  const stepW = 380, sx0 = (W - (4 * stepW + 3 * 20)) / 2;
  const pills = jobs.map(([n, en, hi, ic], i) => {
    const p = h("div", null, `<span class="num-dot" style="width:40px;height:40px;font-size:20px;display:inline-flex;margin-right:12px;vertical-align:middle">${n}</span><span style="font-weight:700;font-size:22px;letter-spacing:.06em;vertical-align:middle">${en}</span>`, S.inner,
      { position: "absolute", left: sx0 + i * (stepW + 20), top: 112, width: stepW, height: 62, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "34px", background: "rgba(255,255,255,.07)", border: "1.5px solid rgba(255,255,255,.16)", color: "#B8C4E6" });
    fadeIn(p, t0("j1") + i * 0.1, 0.5);
    const ta = J[i + 1], tb = i < 3 ? J[i + 2] : S.t1;
    A(p, ta, 0.4, { background: "rgba(255,255,255,.07)", color: "#B8C4E6", scale: 1 }, { background: "linear-gradient(160deg,#FFC247,#F59A0B)", color: "#2A1500", scale: 1.05 });
    if (i < 3) A(p, tb, 0.4, { background: "linear-gradient(160deg,#FFC247,#F59A0B)", color: "#2A1500", scale: 1.05 }, { background: "rgba(255,255,255,.07)", color: "#B8C4E6", scale: 1 });
    return p;
  });
  const sub = (a, b) => S.stage(a, b, { top: 0 });
  const jhead = (g, n, t) => { const e = h("div", null, `<span class="mean" style="font-size:40px">${jobs[n][2]}</span>`, g); centerX(e, 200); rise(e, t, 0.5, 16); };

  /* ---------- JOB 1: time ---------- */
  const T1 = sub(J[1] - 0.05, t0("j4") - 0.05);
  jhead(T1, 0, J[1] + 0.2);
  const lx0 = 260, lx1 = 1660, ly = 600, nodes = [400, 960, 1520];
  const line = h("div", null, null, T1, { position: "absolute", left: lx0, top: ly, width: lx1 - lx0, height: 8, borderRadius: 6, background: "linear-gradient(90deg,#7C9CFF,#FFB020,#2DD4BF)", transformOrigin: "0 50%" });
  A(line, J[1] + 0.3, 0.8, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1 }); hide(line); line.style.opacity = 1; tl.set(line, { opacity: 0 }, 0); tl.set(line, { opacity: 1 }, J[1] + 0.3);
  [["PAST", "बीता हुआ कल"], ["NOW", "अभी"], ["FUTURE", "आने वाला कल"]].forEach(([en, hi], i) => {
    const e = h("div", null, `<div style="font-weight:800;font-size:34px;letter-spacing:.14em">${en}</div><div class="mean" style="font-size:30px">${hi}</div>`, T1, { position: "absolute", left: nodes[i] - 160, width: 320, top: ly + 40, textAlign: "center" });
    pop(e, J[1] + 0.6 + i * 0.25, 0.5);
    const dot = h("div", null, null, T1, { position: "absolute", left: nodes[i] - 14, top: ly - 10, width: 28, height: 28, borderRadius: "50%", background: ["#7C9CFF", "#FFB020", "#2DD4BF"][i], boxShadow: "0 0 20px currentColor" });
    pop(dot, J[1] + 0.6 + i * 0.25, 0.5);
  });
  const mk = h("div", null, null, T1, { position: "absolute", left: 0, top: ly - 26, width: 60, height: 60, borderRadius: "50%", background: "radial-gradient(circle,#fff 0%,#FFB020 55%,transparent 72%)", opacity: 0 });
  const variants = [["I:subj was:aux eating:main", "I was eating", "मैं खा रहा था"], ["I:subj am:aux eating:main", "I am", "मैं खा रहा हूँ"], ["I:subj will:aux eat:main", "I will", "मैं खाऊँगा"]];
  variants.forEach(([sp, key, hi], i) => {
    const g = h("div", null, null, T1, { position: "absolute", inset: 0 });
    const s = sentence(g, sp, { y: 330, fs: 92, gap: 24 });
    const ts = atw("j2", key) - 0.1, te = i < 2 ? atw("j2", variants[i + 1][1]) - 0.1 : t1("j3") + 0.6;
    hide(g); A(g, ts, 0.4, { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1 }, "back.out(1.5)");
    if (i < 2) A(g, te - 0.05, 0.3, { opacity: 1 }, { opacity: 0 }, "power1.in");
    A(mk, ts, 0.7, { x: i === 0 ? nodes[0] - 30 : nodes[i - 1] - 30, opacity: 1 }, { x: nodes[i] - 30, opacity: 1 }, "power2.inOut");
    sfx("pop", ts + 0.1, 0.7);
    const flash = s.chips[1]; tl.fromTo(flash, { scale: 1 }, { scale: 1.16, duration: 0.35, yoyo: true, repeat: 1, immediateRender: false }, ts + 0.3);
  });
  const noteJ = h("div", null, `<span class="mainc" style="font-weight:800">eat</span> <span class="dv">वही है</span> &nbsp;→&nbsp; <span class="aux" style="font-weight:800">helper</span> <span class="dv">बदला</span> &nbsp;→&nbsp; <span class="dv">समय बदल गया ⏱</span>`, T1, { fontSize: "40px", fontWeight: 600 });
  centerX(noteJ, 740); pop(noteJ, t0("j3") + 0.3, 0.6);
  tl.set(mk, { opacity: 0 }, 0);

  const T2 = sub(t0("j4") - 0.05, J[2] - 0.05);
  const fm = (y, a, b, rhs, hi, t, dotcol) => {
    const c1 = chip(T2, a, "aux", 64), pl = h("div", null, "+", T2, { position: "absolute", fontWeight: 800, fontSize: "64px" }), c2 = chip(T2, b, "main", 64),
      eq = h("div", null, "=", T2, { position: "absolute", fontWeight: 800, fontSize: "64px" }), c3 = h("div", "chip c-glass", `${rhs} <span class="dv" style="font-size:38px;color:#FFD98A">${hi}</span>`, T2, { fontSize: "46px" });
    const w = [c1, pl, c2, eq, c3].map((e) => e.offsetWidth), tot = w.reduce((x, y2) => x + y2, 0) + 4 * 34; let x = 960 - tot / 2;
    [c1, pl, c2, eq, c3].forEach((e, i) => { gsap.set(e, { x, y: i === 1 || i === 3 ? y - 4 : (i === 4 ? y + 8 : y) }); x += w[i] + 34; });
    [c1, pl, c2, eq, c3].forEach((e, i) => pop(e, t + i * 0.28, 0.45)); sfx("pop", t, 0.6);
  };
  fm(280, "am / is / are", "verb-ing", "happening now", "अभी हो रहा है", atw("j4", "Be plus") - 0.05);
  fm(470, "has / have", "3rd form", "already done", "हो चुका है", atw("j4", "Have plus") - 0.05);
  const ex = [["She:subj is:aux reading:main", atw("j5", "She is")], ["He:subj has:aux eaten:main", atw("j5", "He has")]];
  ex.forEach(([sp, ts], i) => { const s = sentence(T2, sp, { y: 660, fs: 60, gap: 16, cx: 520 + i * 880 }); s.chips.forEach((c, j) => pop(c, ts + j * 0.15, 0.45)); });

  /* ---------- JOB 2: questions ---------- */
  const flipDemo = (g, words, order, punct0, punct1, y, fs, tFlip, tShow, o = {}) => {
    const chips = words.map(([t, r]) => chip(g, t, r, fs));
    const p0 = layoutRow(chips, 960, y, 22);
    const reord = order.map((i) => chips[i]), p1 = layoutRow(reord, 960, y, 22);
    chips.forEach((c, i) => { hide(c); gsap.set(c, { x: p0[i].x, y }); });
    const pu0 = h("div", null, punct0, g, { position: "absolute", fontWeight: 800, fontSize: fs + "px", left: 0, top: 0 }), pu1 = h("div", null, punct1, g, { position: "absolute", fontWeight: 800, fontSize: fs + "px", left: 0, top: 0, color: "#FFB020" });
    const lastW = p0[chips.length - 1], lastN = p1[chips.length - 1];
    gsap.set(pu0, { x: lastW.x + lastW.w + 10, y: y + fs * 0.35 }); gsap.set(pu1, { x: lastN.x + lastN.w + 10, y: y + fs * 0.35 }); hide(pu0); hide(pu1);
    chips.forEach((c, i) => pop(c, tShow + i * 0.2, 0.45)); fadeIn(pu0, tShow + chips.length * 0.2, 0.3); sfx("pop", tShow, 0.6);
    chips.forEach((c, i) => {
      const nx = p1[order.indexOf(i)].x;
      if (nx === p0[i].x) return;
      const isHelper = c.classList.contains("c-aux");
      A(c, tFlip, 0.9, { x: p0[i].x }, { x: nx }, "power3.inOut");
      if (isHelper) tl.fromTo(c, { y }, { keyframes: { y: [y, y - 130, y] }, duration: 0.9, ease: "power2.inOut", immediateRender: false }, tFlip);
    });
    A(pu0, tFlip, 0.3, { opacity: 1 }, { opacity: 0 }); A(pu1, tFlip + 0.5, 0.4, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, "back.out(2)");
    sfx("whoosh", tFlip, 0.7); sfx("ding", tFlip + 0.95, 0.6);
    return { chips, p0, p1, pu1 };
  };
  const Q0 = sub(J[2] - 0.05, t0("j8") - 0.05);
  jhead(Q0, 1, J[2] + 0.2);
  const s0 = chip(Q0, "Subject", "subj", 80), h0 = chip(Q0, "Helper", "aux", 80), lp = layoutRow([s0, h0], 960, 350, 40);
  place([s0, h0], lp); pop(s0, t0("j7") + 0.1, 0.5); pop(h0, atw("j7", "The helper") - 0.1, 0.5);
  const tj = atw("j7", "jumps");
  A(s0, tj, 0.9, { x: lp[0].x }, { x: lp[1].x }, "power3.inOut"); A(h0, tj, 0.9, { x: lp[1].x }, { x: lp[0].x }, "power3.inOut");
  tl.fromTo(h0, { y: 350 }, { keyframes: { y: [350, 200, 350] }, duration: 0.9, ease: "power2.inOut", immediateRender: false }, tj); sfx("whoosh", tj, 0.8);
  const rule = h("div", "mean", "Helper, subject के आगे कूद जाता है  ↷", Q0, { fontSize: "46px" }); centerX(rule, 600); rise(rule, tj + 0.9, 0.5, 20);
  const Q1 = sub(t0("j8") - 0.05, t0("j9") - 0.05);
  flipDemo(Q1, [["You", "subj"], ["are", "aux"], ["ready", "main"]], [1, 0, 2], ".", "?", 330, 92, atw("j8", "becomes"), t0("j8") + 0.1);
  jhead(Q1, 1, t0("j8"));
  const Q2 = sub(t0("j9") - 0.05, t0("j10") - 0.05);
  flipDemo(Q2, [["They", "subj"], ["have", "aux"], ["finished", "main"]], [1, 0, 2], ".", "?", 330, 92, atw("j9", "becomes"), t0("j9") + 0.1);
  jhead(Q2, 1, t0("j9"));
  const Q3 = sub(t0("j10") - 0.05, J[3] - 0.05);
  jhead(Q3, 1, t0("j10"));
  { /* She likes tea -> Does she like tea ? */
    const y = 330, fs = 92;
    const cShe = chip(Q3, "She", "subj", fs), cLikes = chip(Q3, '<span class="lk">likes</span>', "main", fs), cTea = chip(Q3, "tea", "obj", fs), cDoes = chip(Q3, "Does", "aux", fs);
    const pA = layoutRow([cShe, cLikes, cTea], 960, y, 22);
    const likeW = (() => { cLikes.innerHTML = "like"; const w = cLikes.offsetWidth; cLikes.innerHTML = '<span class="lk">likes</span>'; return w; })();
    const pB = layoutRow([cDoes, cShe, cLikes, cTea], 960, y, 22);
    [cShe, cLikes, cTea].forEach((c, i) => { hide(c); gsap.set(c, { x: pA[i].x, y }); }); hide(cDoes); gsap.set(cDoes, { x: pB[0].x, y: y - 150 });
    const ts = atw("j10", "She likes") - 0.1, tf = atw("j10", "becomes, Does") - 0.2 + 0.0;
    [cShe, cLikes, cTea].forEach((c, i) => pop(c, ts + i * 0.22, 0.45));
    const tDo = atw("j10", "Then we bring") - 0.1;
    A(cDoes, tDo, 0.7, { opacity: 0, y: y - 150, scale: 1.4 }, { opacity: 1, y: y - 150, scale: 1 }, "power2.out"); sfx("pop", tDo + 0.3, 0.7);
    const tM = atw("j10", "Does she like");
    A(cDoes, tM, 0.9, { y: y - 150 }, { y }, "back.out(1.4)");
    A(cShe, tM, 0.9, { x: pA[0].x }, { x: pB[1].x }, "power3.inOut"); A(cLikes, tM, 0.9, { x: pA[1].x }, { x: pB[2].x }, "power3.inOut"); A(cTea, tM, 0.9, { x: pA[2].x }, { x: pB[3].x }, "power3.inOut");
    sfx("whoosh", tM, 0.7);
    const qm = h("div", null, "?", Q3, { position: "absolute", fontWeight: 800, fontSize: fs + "px", color: "#FFB020" }); gsap.set(qm, { x: pB[3].x + pB[3].w + 10, y: y + fs * 0.35 }); pop(qm, tM + 1.0, 0.4);
    /* s drops: likes -> like */
    const tS = t0("j11") + 0.8;
    const sNote = h("div", null, `<span class="badc" style="font-weight:800;text-decoration:line-through;text-decoration-thickness:6px">likes</span> &nbsp;→&nbsp; <span class="goodc" style="font-weight:800">like</span> &nbsp;<span class="dv" style="font-size:36px">(does के बाद s हट जाता है)</span>`, Q3, { fontSize: "62px", fontWeight: 600 });
    centerX(sNote, 600); pop(sNote, tS, 0.6);
    A(cLikes, tS, 0.35, { scale: 1 }, { scale: 1.2 }, "back.out(2)"); A(cLikes, tS + 0.4, 0.3, { scale: 1.2 }, { scale: 1 });
    tl.fromTo(cLikes, { x: pB[2].x }, { x: pB[2].x, duration: 0.01, immediateRender: false, onStart() {}, }, tS);
    const lk = cLikes.querySelector(".lk");
    tl.set(lk, { innerHTML: "likes" }, 0); tl.set(lk, { innerHTML: "like" }, tS + 0.2);
  }

  /* ---------- JOB 3: negatives ---------- */
  const N0 = sub(J[3] - 0.05, t0("j13") - 0.05);
  jhead(N0, 2, J[3] + 0.2);
  { const a = chip(N0, "Helper", "aux", 90), n = chip(N0, "not", "not", 90), p = layoutRow([a, n], 960, 340, 18);
    place([a], [p[0]]); gsap.set(n, { x: p[1].x, y: 340 }); pop(a, t0("j12") + 0.5, 0.5);
    const tn = atw("j12", "add, not") - 0.2;
    A(n, tn, 0.8, { opacity: 0, y: 40 - 300, scale: 1.6 }, { opacity: 1, y: 340 - 0, scale: 1 }, "bounce.out"); hide(n); sfx("pop", tn + 0.6, 0.8);
    const r = h("div", "mean", "Helper के बाद not लगाइए", N0, { fontSize: "50px" }); centerX(r, 580); rise(r, tn + 0.9, 0.5, 20); }
  const N1 = sub(t0("j13") - 0.05, t0("j14") - 0.05);
  jhead(N1, 2, t0("j13"));
  [["She:subj is:aux not:not here:obj", "She is not", "क्या"], ["We:subj have:aux not:not eaten:main", "We have", ""], ["I:subj do:aux not:not know:main", "I do", ""]].forEach(([sp, key], i) => {
    const y = 270 + i * 175, s = sentence(N1, sp, { y, fs: 76, gap: 20 });
    const ts = atw("j13", key) - 0.2;
    s.chips.forEach((c, j) => { if (j !== 2) pop(c, ts + j * 0.12, 0.4); });
    const nt = s.chips[2], ps = s.pos[2]; hide(nt);
    A(nt, ts + 0.55, 0.7, { opacity: 0, y: y - 120, scale: 1.5 }, { opacity: 1, y, scale: 1 }, "bounce.out"); sfx("pop", ts + 0.95, 0.7);
  });
  const N2 = sub(t0("j14") - 0.05, J[4] - 0.05);
  jhead(N2, 2, t0("j14"));
  [["is", "not", "isn't", "is not"], ["do", "not", "don't", "Do not"], ["have", "not", "haven't", "Have not"]].forEach(([a, b, c, key], i) => {
    const cd = card(N2, { left: 150 + i * 590, top: 290, width: 540, height: 430 });
    const ca = chip(cd, a, "aux", 66), cb = chip(cd, b, "not", 66), cc = chip(cd, c, "good", 66);
    const wa = ca.offsetWidth, wb = cb.offsetWidth, g = 14, tot = wa + wb + g, x0 = (540 - tot) / 2;
    gsap.set(ca, { x: x0, y: 50 }); gsap.set(cb, { x: x0 + wa + g, y: 50 }); gsap.set(cc, { x: (540 - cc.offsetWidth) / 2, y: 270 });
    const ar = h("div", "ico", icon("arrow-down", 70, "#FFB020", 3), cd, { position: "absolute", left: 540 / 2 - 35, top: 170 });
    const ts = [atw("j14", "Is not"), atw("j14", "Do not"), atw("j14", "Have not")][i] - 0.1;
    pop(cd, ts, 0.5); sfx("pop", ts, 0.5); hide(cc); hide(ar);
    A(cb, ts + 0.7, 0.5, { x: x0 + wa + g }, { x: x0 + wa - 8 }, "power2.inOut");
    fadeIn(ar, ts + 0.9, 0.3);
    A(cc, ts + 1.25, 0.6, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, "back.out(2)"); sfx("sparkle", ts + 1.25, 0.6);
    burst(cd, 270, 330, ts + 1.3, "#34D399", 10, 90);
  });

  /* ---------- JOB 4: short answers ---------- */
  const bub = (g, who, en, hi, y, side, t, hlWord) => {
    const textHTML = hlWord ? en.replace(hlWord, `<span class="hl">${hlWord}</span>`) : en;
    const b = h("div", "bubble " + (side === "l" ? "bl" : "br"), `<div class="en">${textHTML}</div><div class="hm">${hi}</div>`, g, side === "l" ? { left: 230, top: y } : { right: 230, top: y });
    const av = h("div", "avatar", who, g, side === "l" ? { left: 120, top: y + 10, background: "#7C9CFF" } : { right: 120, top: y + 10, background: "#2DD4BF" });
    hide(b); hide(av);
    A(b, t, 0.5, { opacity: 0, y: 30, scale: 0.9, transformOrigin: side === "l" ? "0% 100%" : "100% 100%" }, { opacity: 1, y: 0, scale: 1 }, "back.out(1.6)");
    A(av, t, 0.4, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }, "back.out(2)"); sfx("pop", t, 0.5);
    return b;
  };
  const C0 = sub(J[4] - 0.05, t0("j17") - 0.05);
  jhead(C0, 3, J[4] + 0.2);
  { const c = chip(C0, "Yes, I do.", "good", 110); gsap.set(c, { x: 960 - c.offsetWidth / 2, y: 330 }); pop(c, J[4] + 0.8, 0.6); sfx("pop", J[4] + 0.8, 0.7);
    const sh = h("div", "mean", "पूरा वाक्य दोहराने की ज़रूरत नहीं", C0, { fontSize: "46px" }); centerX(sh, 560); rise(sh, J[4] + 1.8, 0.6, 20); }
  const C1 = sub(t0("j17") - 0.05, t0("j18") - 0.05);
  jhead(C1, 3, t0("j17"));
  bub(C1, "🧑", "Do you like cricket?", "क्या तुम्हें क्रिकेट पसंद है?", 270, "l", atw("j17", "Do you") - 0.1, "Do");
  bub(C1, "👩", "Yes, I do.", "हाँ, पसंद है।", 450, "r", atw("j17", "Yes, I") - 0.1, "do");
  const strike = h("div", null, `<span class="badc" style="text-decoration:line-through;text-decoration-thickness:5px">Yes, I like cricket.</span> <span class="dv" style="font-size:32px;color:#FFD98A">— ज़रूरी नहीं</span>`, C1, { fontSize: "40px", fontWeight: 600 });
  centerX(strike, 680); rise(strike, atw("j17", "Notice") - 0.1, 0.5, 16);
  const C2 = sub(t0("j18") - 0.05, t0("j19") - 0.05);
  jhead(C2, 3, t0("j18"));
  bub(C2, "🧑", "Are you coming?", "क्या तुम आ रहे हो?", 250, "l", atw("j18", "Are you") - 0.1, "Are");
  bub(C2, "👩", "No, I am not.", "नहीं।", 410, "r", atw("j18", "No, I") - 0.1, "am");
  bub(C2, "🧑", "Have you eaten?", "क्या तुमने खाया?", 570, "l", atw("j18", "Have you") - 0.1, "Have");
  bub(C2, "👩", "Yes, I have.", "हाँ।", 730, "r", atw("j18", "Yes, I") - 0.1, "have");
  const C3 = sub(t0("j19") - 0.05, t0("j20") - 0.05);
  jhead(C3, 3, t0("j19"));
  { const s = sentence(C3, "I:subj DO:aux love:main this_song:obj", { y: 330, fs: 96, gap: 24 });
    s.chips.forEach((c, i) => pop(c, atw("j19", "I do love") + i * 0.22, 0.5));
    const d = s.chips[1]; tl.fromTo(d, { scale: 1 }, { scale: 1.2, duration: 0.45, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, atw("j19", "The helper") - 0.2);
    for (let i = 0; i < 9; i++) { const bar = h("div", null, null, C3, { position: "absolute", left: s.pos[1].x + s.pos[1].w / 2 - 160 + i * 36, top: 640, width: 18, height: 80, borderRadius: 9, background: "#FFB020", transformOrigin: "50% 100%", opacity: 0.0 });
      tl.fromTo(bar, { opacity: 0, scaleY: 0.2 }, { keyframes: { scaleY: [0.2, 1, 0.3, 0.8, 0.2], opacity: [0.9, 0.9, 0.9, 0.9, 0.9] }, duration: 1.4, repeat: 3, ease: "sine.inOut", immediateRender: false }, atw("j19", "The helper") - 0.1 + i * 0.05); }
    const em = h("div", "mean", "Helper से भावना और गहरी हो जाती है ♥", C3, { fontSize: "46px" }); centerX(em, 560); rise(em, atw("j19", "The helper"), 0.5, 20); }
  const C4 = S.stage(t0("j20") - 0.05, null);
  jobs.forEach(([n, en, hi, ic], i) => {
    const c = card(C4, { left: 130 + i * 410, top: 260, width: 370, height: 400 });
    h("div", "ico", icon(ic, 100, "#FFB020", 1.8), c, { position: "absolute", left: 0, width: 370, top: 50, display: "flex", justifyContent: "center" });
    h("div", null, en, c, { position: "absolute", left: 0, width: 370, top: 190, textAlign: "center", fontWeight: 800, fontSize: "32px", padding: "0 18px" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 370, top: 275, textAlign: "center", fontSize: "34px" });
    h("div", "ico", icon("circle-check", 56, "#34D399"), c, { position: "absolute", left: 0, width: 370, top: 325, display: "flex", justifyContent: "center" });
    const ts = atw("j20", ["समय", "सवाल", "negative", "जवाब"][i]) - 0.1; pop(c, ts, 0.55); sfx("ding", ts + 0.15, 0.55);
  });
});
