/* Scenes 6-10: Real life, Mistakes, Practice, Recap, Outro */

/* shared chat bubble builder (supports several highlighted words) */
function bubbleChat(g, who, en, hi, y, side, t, hls, bg) {
  let html = en;
  (hls || []).forEach((w) => { html = html.replace(new RegExp("\\b(" + w.replace("'", "'") + ")(?![^<]*>)", "i"), '<span class="hl">$1</span>'); });
  const b = h("div", "bubble " + (side === "l" ? "bl" : "br"), `<div class="en">${html}</div><div class="hm">${hi}</div>`, g, side === "l" ? { left: 250, top: y } : { right: 250, top: y });
  const av = h("div", "avatar", who, g, side === "l" ? { left: 130, top: y + 20, background: bg || "#7C9CFF" } : { right: 130, top: y + 20, background: bg || "#2DD4BF" });
  hide(b); hide(av);
  A(b, t, 0.5, { opacity: 0, y: 30, scale: 0.9, transformOrigin: side === "l" ? "0% 100%" : "100% 100%" }, { opacity: 1, y: 0, scale: 1 }, "back.out(1.6)");
  A(av, t, 0.4, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }, "back.out(2)");
  sfx("pop", t, 0.5);
  /* typing dots before the bubble */
  const dots = h("div", null, `<span class="d"></span><span class="d"></span><span class="d"></span>`, g, Object.assign({ position: "absolute", top: y + 40, display: "flex", gap: "10px", padding: "16px 22px", borderRadius: "26px", background: "rgba(255,255,255,.16)" }, side === "l" ? { left: 250 } : { right: 250 }));
  dots.querySelectorAll(".d").forEach((d, i) => { Object.assign(d.style, { width: "14px", height: "14px", borderRadius: "50%", background: "#fff", display: "block" }); tl.fromTo(d, { y: 0 }, { keyframes: { y: [0, -9, 0] }, duration: 0.45, repeat: 1, immediateRender: false }, t - 0.62 + i * 0.1); });
  hide(dots); A(dots, t - 0.7, 0.15, { opacity: 0 }, { opacity: 1 }); A(dots, t - 0.05, 0.1, { opacity: 1 }, { opacity: 0 });
  return b;
}


/* ============================== TWIST: helper or main verb ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("twist", { theme: "plum", enter: "circle" }), R = S.inner;
  const hd = h("div", "h2", `Be · Do · Have  =  <span class="aux">helper</span> <span style="font-weight:600">or</span> <span class="mainc">main verb</span>`, R, { fontSize: "52px" }); centerX(hd, 120); pop(hd, t0("t1") + 0.2, 0.7);
  A(hd, t0("t4") - 0.4, 0.4, { opacity: 1 }, { opacity: 0 }, "power1.in"); A(hd, t0("t5") - 0.1, 0.4, { opacity: 0 }, { opacity: 1 }, "power1.out"); A(hd, t0("t6") - 0.4, 0.4, { opacity: 1 }, { opacity: 0 }, "power1.in");
  const G0 = S.stage(S.t0 + 0.1, t0("t2") - 0.05);
  ["be", "do", "have"].forEach((w, i) => {
    const c = chip(G0, w, "glass", 96); c.style.background = "linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.08))";
    gsap.set(c, { x: 330 + i * 470 + (300 - c.offsetWidth) / 2, y: 230 }); pop(c, t0("t1") + 1.0 + i * 0.4, 0.5); sfx("pop", t0("t1") + 1.0 + i * 0.4, 0.6);
  });
  [["HELPER", "#FFB020", "She is reading.", "दूसरी क्रिया के साथ", 330], ["MAIN VERB", "#2DD4BF", "She has a car.", "अकेले आए तो", 1010]].forEach(([r, col, ex, hi, x], i) => {
    const c = card(G0, { left: x, top: 470, width: 580, height: 240 }); c.style.borderColor = col;
    h("div", null, `<span class="tagp" style="background:${col};font-size:26px">${r}</span>`, c, { position: "absolute", left: 0, width: 580, top: 26, textAlign: "center" });
    h("div", null, ex, c, { position: "absolute", left: 0, width: 580, top: 96, textAlign: "center", fontWeight: 800, fontSize: "48px" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 580, top: 170, textAlign: "center", fontSize: "32px" });
    pop(c, atw("t1", "can also") - 0.1 + i * 0.7, 0.6);
  });
  const G1 = S.stage(t0("t2") - 0.05, t0("t4") - 0.05);
  const pair = (g, x, role, spec, hiMeaning, ts, noteHtml, arrow) => {
    const c = card(g, { left: x, top: 240, width: 780, height: 470 });
    const col = role === "HELPER" ? "#FFB020" : "#2DD4BF";
    c.style.borderColor = col; c.style.boxShadow = `0 0 50px ${col}44,0 34px 90px rgba(0,0,0,.4)`;
    h("div", null, `<span class="tagp" style="background:${col};font-size:28px">${role === "HELPER" ? "HELPER · सहायक" : "MAIN VERB · मुख्य"}</span>`, c, { position: "absolute", left: 0, width: 780, top: 34, textAlign: "center" });
    const s = sentence(c, spec, { cx: 390, y: 140, fs: 60, gap: 16 });
    h("div", "mean", hiMeaning, c, { position: "absolute", left: 0, width: 780, top: 270, textAlign: "center", fontSize: "34px" });
    h("div", null, noteHtml, c, { position: "absolute", left: 0, width: 780, top: 350, textAlign: "center", fontSize: "32px", fontWeight: 600, color: "#DCE6FF" });
    pop(c, ts, 0.6, { s0: 0.85, y: 50 }); s.chips.forEach((ch, i) => pop(ch, ts + 0.4 + i * 0.2, 0.45)); sfx("pop", ts, 0.7);
    return { c, s };
  };
  const a = pair(G1, 140, "MAIN", "She:subj has:main a_car:obj", "उसके पास कार है।", atw("t2", "Look") - 0.1, "no other verb after <b style='color:#2DD4BF'>has</b>");
  const b = pair(G1, 1000, "HELPER", "She:subj has:aux eaten:main", "उसने खा लिया है।", atw("t3", "Now look") - 0.1, "<b style='color:#2DD4BF'>eaten</b> follows <b style='color:#FFB020'>has</b>");
  /* rule flow */
  const G2 = S.stage(t0("t4") - 0.05, t0("t5") - 0.05);
  const qd = card(G2, { left: 560, top: 190, width: 800, height: 150, borderRadius: "40px" });
  h("div", null, `<div>Another <span class="mainc">verb</span> after it?</div>`, qd, { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "54px" });
  pop(qd, t0("t4") + 0.2, 0.6);
  [["YES", "HELPER", "#FFB020", "दूसरी क्रिया आई", 200, "वह helper है", atw("t4", "अगर उसके") - 0.1], ["NO", "MAIN VERB", "#2DD4BF", "कोई दूसरी क्रिया नहीं", 1000, "वही main verb है", atw("t4", "अगर कोई") - 0.1]].forEach(([yn, res, col, hi, x, hi2, ts]) => {
    const ar2 = h("div", "ico", icon("arrow-down", 70, col, 3), G2, { position: "absolute", left: x === 200 ? 600 : 1250, top: 360 });
    const r = card(G2, { left: x, top: 470, width: 720, height: 250 }); r.style.borderColor = col;
    h("div", null, `<span class="tagp" style="background:${col};font-size:30px">${yn}</span>`, r, { position: "absolute", left: 0, width: 720, top: 26, textAlign: "center" });
    h("div", null, res, r, { position: "absolute", left: 0, width: 720, top: 90, textAlign: "center", fontWeight: 800, fontSize: "64px", color: col });
    h("div", "mean", hi2, r, { position: "absolute", left: 0, width: 720, top: 180, textAlign: "center", fontSize: "34px" });
    pop(ar2, ts, 0.4); pop(r, ts + 0.15, 0.6); sfx("pop", ts + 0.2, 0.6);
  });
  const G3 = S.stage(t0("t5") - 0.05, t0("t6") - 0.05);
  pair(G3, 140, "MAIN", "I:subj do:main my_homework:obj", "मैं होमवर्क करता हूँ।", atw("t5", "I do my") - 0.1, "do = <b style='color:#2DD4BF'>करना</b>");
  pair(G3, 1000, "HELPER", "I:subj do:aux not:not like:main homework:obj", "मुझे होमवर्क पसंद नहीं।", atw("t5", "But") - 0.1, "<b style='color:#2DD4BF'>like</b> follows <b style='color:#FFB020'>do</b>");
  const G4 = S.stage(t0("t6") - 0.05, null);
  const tr = card(G4, { left: 260, top: 260, width: 1400, height: 340, borderRadius: "44px" });
  h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:16px">${icon("lightbulb", 64, "#FFB020")}</span><span style="font-weight:800;font-size:56px;vertical-align:middle">The Trick</span>`, tr, { position: "absolute", left: 0, width: 1400, top: 28, textAlign: "center" });
  h("div", null, `Another verb after it?  <span class="aux" style="font-weight:800">HELPER</span>`, tr, { position: "absolute", left: 0, width: 1400, top: 130, textAlign: "center", fontSize: "52px", fontWeight: 600 });
  h("div", null, `No other verb?  <span class="mainc" style="font-weight:800">MAIN VERB</span>`, tr, { position: "absolute", left: 0, width: 1400, top: 220, textAlign: "center", fontSize: "52px", fontWeight: 600 });
  pop(tr, t0("t6") + 0.1, 0.7); sfx("sparkle", t0("t6") + 0.3, 0.7);
});

/* ============================== REAL LIFE ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("real", { theme: "forest", enter: "circle" });
  const places = [["MORNING · AT HOME", "सुबह, घर पर", "house"], ["AT THE OFFICE", "दफ़्तर में", "briefcase"], ["IN THE SHOP", "दुकान में", "shopping-bag"]];
  const I = S.stage(S.t0 + 0.1, t0("e2") - 0.05);
  const h1_ = h("div", "h2", "3 Real-Life Conversations", I); centerX(h1_, 140); pop(h1_, t0("e1") + 0.1, 0.6);
  places.forEach(([en, hi, ic], i) => {
    const c = card(I, { left: 190 + i * 520, top: 290, width: 470, height: 360 });
    h("div", "ico", icon(ic, 110, "#34D399", 1.6), c, { position: "absolute", left: 0, width: 470, top: 50, display: "flex", justifyContent: "center" });
    h("div", null, en, c, { position: "absolute", left: 0, width: 470, top: 200, textAlign: "center", fontWeight: 800, fontSize: "34px", letterSpacing: ".04em" });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 470, top: 262, textAlign: "center", fontSize: "38px" });
    const ts = atw("e1", ["Three", "conversations", "Spot"][i] === "Three" ? "Three small" : i === 1 ? "Spot the helper" : "Spot the helper") + (i === 0 ? 0 : i === 1 ? 0.3 : 1.2); pop(c, t0("e1") + 1.2 + i * 1.1, 0.55, { s0: 0.8, y: 60 }); sfx("pop", t0("e1") + 1.3 + i * 1.1, 0.7);
  });
  const head = (g, i, t) => { const e = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:14px">${icon(places[i][2], 44, "#34D399")}</span><span style="font-weight:800;font-size:34px;letter-spacing:.1em;vertical-align:middle">${places[i][0]}</span> <span class="mean" style="font-size:34px;margin-left:14px;vertical-align:middle">${places[i][1]}</span>`, g); centerX(e, 130); pop(e, t, 0.5); };
  const D1 = S.stage(t0("e2") - 0.05, t0("e5") - 0.05); head(D1, 0, t0("e2") - 0.05);
  bubbleChat(D1, "👩", "Have you eaten breakfast?", "क्या तुमने नाश्ता कर लिया?", 230, "l", t0("e2"), ["Have"], "#F472B6");
  bubbleChat(D1, "🧒", "No, I haven't. I am getting ready.", "नहीं, अभी नहीं। मैं तैयार हो रहा हूँ।", 420, "r", t0("e3"), ["haven't", "am"], "#2DD4BF");
  bubbleChat(D1, "👩", "Hurry up! The bus is coming.", "जल्दी करो! बस आ रही है।", 610, "l", t0("e4"), ["is"], "#F472B6");
  const D2 = S.stage(t0("e5") - 0.05, t0("e8") - 0.05); head(D2, 1, t0("e5") - 0.05);
  bubbleChat(D2, "👩‍💼", "Are you joining the meeting?", "क्या तुम मीटिंग में आ रहे हो?", 230, "l", t0("e5"), ["Are"], "#A78BFA");
  bubbleChat(D2, "👨‍💼", "Yes, I am. Does it start at ten?", "हाँ। क्या यह दस बजे शुरू होती है?", 420, "r", t0("e6"), ["am", "Does"], "#38BDF8");
  bubbleChat(D2, "👩‍💼", "No, it doesn't. It starts at eleven.", "नहीं। यह ग्यारह बजे शुरू होती है।", 610, "l", t0("e7"), ["doesn't"], "#A78BFA");
  const D3 = S.stage(t0("e8") - 0.05, t0("e12") - 0.05); head(D3, 2, t0("e8") - 0.05);
  bubbleChat(D3, "🧑", "Do you have this shirt in blue?", "क्या आपके पास यह शर्ट नीले रंग में है?", 215, "l", t0("e8"), ["Do"], "#38BDF8");
  bubbleChat(D3, "🧑‍🍳", "Yes, we do. What size do you wear?", "हाँ, है। आप कौन सा साइज़ पहनते हैं?", 365, "r", t0("e9"), ["do", "do"], "#FB923C");
  bubbleChat(D3, "🧑", "Medium. Has the price changed?", "मीडियम। क्या कीमत बदल गई है?", 515, "l", t0("e10"), ["Has"], "#38BDF8");
  bubbleChat(D3, "🧑‍🍳", "No, it hasn't.", "नहीं, नहीं बदली।", 665, "r", t0("e11"), ["hasn't"], "#FB923C");
  const F = S.stage(t0("e12") - 0.05, null);
  const words = ["have", "am", "is", "does", "do", "has", "haven't", "doesn't", "are", "did"];
  words.forEach((w, i) => {
    const c = chip(F, w, "aux", 56 + (i % 3) * 8), a = (i / words.length) * Math.PI * 2, rx = 640, ry = 250;
    gsap.set(c, { x: 960 + Math.cos(a) * rx - c.offsetWidth / 2, y: 410 + Math.sin(a) * ry - 40 });
    const ts = t0("e12") + 0.3 + i * 0.18; pop(c, ts, 0.5); sfx("pop", ts, 0.35);
    tl.fromTo(c, { rotation: -3 }, { rotation: 3, duration: 2, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, ts + 0.5);
  });
  const mid = h("div", null, `<div class="h2">Helpers are <span class="aux">everywhere!</span></div><div class="mean" style="font-size:40px;margin-top:10px">रोज़ की बातचीत में हर जगह</div>`, F, { textAlign: "center" });
  centerX(mid, 330); pop(mid, t0("e12") + 0.6, 0.7);
});

/* ============================== MISTAKES ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("mist", { theme: "slate", enter: "up" });
  const intro = S.stage(S.t0 + 0.1, t0("m2") - 0.05);
  const big = h("div", "h1", `5 Common <span class="badc">Mistakes</span>`, intro); centerX(big, 280); pop(big, t0("m1") + 0.1, 0.7, { y: 40 });
  const bsub = h("div", "mean", "आम गलतियाँ — और उनके सही रूप", intro, { fontSize: "46px" }); centerX(bsub, 430); rise(bsub, t0("m1") + 0.8, 0.6, 20);
  const M = [
    { k: "m2", w: "She:bad don't:bad like:bad tea:bad", c: ["She:good doesn't:good like:good tea:good"], wk: "She don't", mk: "Wrong", rk: "With he", ck: ["She doesn't like"], why: "he / she / it  के साथ  doesn't  (don't नहीं)", hl: [1] },
    { k: "m3", w: "Does:bad she:bad likes:bad tea:bad", c: ["Does:good she:good like:good tea:good"], wk: "Does she likes", mk: "Wrong", rk: "After does", ck: ["Does she like"], ckn: 1, why: "does के बाद main verb simple रहता है", hl: [2] },
    { k: "m4", w: "He:bad have:bad a_car:bad", c: ["He:good has:good a_car:good"], wk: "He have", mk: "Wrong", rk: null, ck: ["He has a car"], why: "he / she / it  के साथ  has  (have नहीं)", hl: [1] },
    { k: "m5", w: "They:bad was:bad late:bad", c: ["They:good were:good late:good"], wk: "They was", mk: "Wrong", rk: null, ck: ["They were"], why: "they / we / you  के साथ  were  (was नहीं)", hl: [1] },
    { k: "m6", w: "I:bad am:bad go:bad to_school:bad", c: ["I:good go:good to_school:good", "I:good am:good going:good to_school:good"], wk: "I am go", mk: "Wrong", rk: null, ck: ["I go to school", "I am going"], why: "am के साथ verb-ing (going), या सीधा simple verb (go)", hl: [2] },
  ];
  /* progress dots */
  M.forEach((m, mi) => {
    const a = t0(m.k) - 0.05, b = mi < 4 ? t0(M[mi + 1].k) - 0.05 : t0("m7") - 0.05, G = S.stage(a, b);
    const dots = h("div", null, null, G, { position: "absolute", left: 0, width: W, top: 135, textAlign: "center" });
    M.forEach((_, di) => h("span", null, String(di + 1), dots, { display: "inline-flex", width: "50px", height: "50px", borderRadius: "50%", alignItems: "center", justifyContent: "center", margin: "0 10px", fontWeight: 800, fontSize: "24px", background: di === mi ? "linear-gradient(160deg,#FFC247,#F59A0B)" : "rgba(255,255,255,.1)", color: di === mi ? "#2A1500" : "#AEBBDD" }));
    const fs = 76;
    const wr = sentence(G, m.w, { y: 270, fs, gap: 22 });
    const tW = atw(m.k, m.wk) - 0.1;
    wr.chips.forEach((c, i) => pop(c, tW + i * 0.15, 0.45));
    const tM = atw(m.k, m.mk);
    wr.chips.forEach((c, i) => tl.fromTo(c, { rotation: 0 }, { keyframes: { rotation: [0, -2.5, 2.5, -2, 1.5, 0] }, duration: 0.6, immediateRender: false }, tM + i * 0.04));
    const strike = h("div", null, null, G, { position: "absolute", left: wr.pos[0].x - 10, top: 270 + fs * 0.82, width: wr.pos[wr.pos.length - 1].x + wr.pos[wr.pos.length - 1].w - wr.pos[0].x + 20, height: 9, borderRadius: 5, background: "#FB7185", transformOrigin: "0 50%", boxShadow: "0 0 18px rgba(251,113,133,.8)", opacity: 0 });
    A(strike, tM + 0.1, 0.5, { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1 });
    const wt_ = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:10px">${icon("circle-x", 52, "#FB7185")}</span><span class="tagp" style="background:#FB7185;font-size:30px">WRONG</span>`, G, { position: "absolute", left: 0, width: W, top: 270 - 76, textAlign: "center" });
    pop(wt_, tM, 0.45); sfx("buzz", tM, 0.5);
    wr.chips.forEach((c) => A(c, atw(m.k, m.ck[0], m.ckn || 0) - 0.1, 0.5, { opacity: 1 }, { opacity: 0.35 }));
    A(strike, atw(m.k, m.ck[0], m.ckn || 0) - 0.1, 0.5, { opacity: 1 }, { opacity: 0.3 });
    m.c.forEach((cs, ci) => {
      const two = m.c.length > 1, yy = (two ? 495 : 505) + ci * 125, fsC = two ? 60 : fs, s = sentence(G, cs, { y: yy, fs: fsC, gap: 22 }), tC = atw(m.k, m.ck[ci], ci === 0 ? (m.ckn || 0) : 0) - 0.1 + (ci ? 0.0 : 0);
      s.chips.forEach((c, i) => pop(c, tC + i * 0.15, 0.45)); sfx("ding", tC + 0.2, 0.6);
      const h_ = s.chips[m.hl[0]]; tl.fromTo(h_, { scale: 1 }, { scale: 1.16, duration: 0.4, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, tC + 0.5);
      if (ci === 0) { const ct = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:10px">${icon("circle-check", 52, "#34D399")}</span><span class="tagp" style="background:#34D399;font-size:30px">CORRECT</span>`, G, { position: "absolute", left: 0, width: W, top: yy - 72, textAlign: "center" }); pop(ct, tC, 0.45); }
    });
    const why = h("div", "card", `<span class="ico" style="vertical-align:middle;margin-right:14px">${icon("lightbulb", 40, "#FFB020")}</span><span class="dv" style="font-size:36px;vertical-align:middle">${m.why}</span>`, G, { position: "absolute", left: 260, width: 1400, top: m.c.length > 1 ? 735 : 690, padding: "16px 30px", textAlign: "center", borderRadius: "50px" });
    pop(why, m.rk ? atw(m.k, m.rk) : atw(m.k, m.ck[0], m.ckn || 0) + 0.9, 0.55);
  });
  const E = S.stage(t0("m7") - 0.05, null);
  const eh = h("div", "h1", `Fix these <span class="goodc">5</span>, speak better!`, E); centerX(eh, 300); pop(eh, t0("m7") + 0.1, 0.7);
  const ehi = h("div", "mean", "तुरंत बेहतर इंग्लिश", E, { fontSize: "50px" }); centerX(ehi, 450); rise(ehi, t0("m7") + 0.8, 0.5, 20);
});

/* ============================== PRACTICE ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("prac", { theme: "teal", enter: "zoom" });
  const I = S.stage(S.t0 + 0.1, t0("q1") - 0.05);
  const th = h("div", "h1", `Practice <span class="aux">Time!</span>`, I); centerX(th, 190); pop(th, t0("p1") + 0.1, 0.7, { y: 40 });
  [["timer", "5 seconds per question", "हर सवाल के लिए 5 सेकंड"], ["pause", "Pause if you need more time", "ज़रूरत हो तो वीडियो रोकिए"], ["target", "6 questions", "कुल 6 सवाल"]].forEach(([ic, en, hi], i) => {
    const c = card(I, { left: 170 + i * 530, top: 380, width: 480, height: 300 });
    h("div", "ico", icon(ic === "pause" ? "pen-line" : ic, 80, "#FFB020", 1.8), c, { position: "absolute", left: 0, width: 480, top: 40, display: "flex", justifyContent: "center" });
    h("div", null, en, c, { position: "absolute", left: 0, width: 480, top: 150, textAlign: "center", fontWeight: 700, fontSize: "32px", padding: "0 20px", lineHeight: 1.2 });
    h("div", "mean", hi, c, { position: "absolute", left: 0, width: 480, top: 235, textAlign: "center", fontSize: "30px" });
    pop(c, t0("p1") + 0.8 + i * 1.6, 0.55, { s0: 0.8, y: 50 }); sfx("pop", t0("p1") + 0.9 + i * 1.6, 0.6);
  });
  const Q = [
    { k: "q1", spec: "She:subj ___ playing:main cricket:obj now:obj", opts: ["is", "are", "do"], ans: "is" },
    { k: "q2", spec: "___ you:subj like:main coffee:obj ?:obj", opts: ["Do", "Are", "Have"], ans: "Do" },
    { k: "q3", spec: "They:subj ___ not:not at_home:obj yesterday:obj", opts: ["was", "were", "did"], ans: "were" },
    { k: "q4", spec: "He:subj ___ finished:main his_work:obj", opts: ["have", "has", "is"], ans: "has" },
    { k: "q5", spec: "I:subj ___ not:not know:main the_answer:obj", opts: ["do", "am", "have"], ans: "do" },
    { k: "q6", spec: "Does:aux she:subj goes:bad to_school:obj ?:obj", opts: null, ans: "go" },
  ];
  const CIRC = 2 * Math.PI * 62;
  Q.forEach((q, qi) => {
    const a = t0(q.k) - 0.05, b = qi < 5 ? t0(Q[qi + 1].k) - 0.05 : S.t1 - 0.0, G = S.stage(a, qi < 5 ? b : null);
    const ak = "a" + (qi + 1), gk = q.k + "g";
    const dots = h("div", null, null, G, { position: "absolute", left: 0, width: W, top: 130, textAlign: "center" });
    Q.forEach((_, di) => h("span", null, "Q" + (di + 1), dots, { display: "inline-block", padding: "6px 20px", margin: "0 7px", borderRadius: "30px", fontWeight: 700, fontSize: "22px", background: di === qi ? "linear-gradient(160deg,#FFC247,#F59A0B)" : (di < qi ? "rgba(52,211,153,.3)" : "rgba(255,255,255,.1)"), color: di === qi ? "#2A1500" : "#C9D4F0" }));
    /* sentence with blank */
    const fs = 72, y = 245, items = q.spec.split(" ").map((w) => { const [t, r] = w.split(":"); return [t.replace(/_/g, " ") === "" ? t : t.replace(/_/g, " "), r || "obj", t]; });
    const longest = q.opts ? q.opts.slice().sort((x, y2) => y2.length - x.length)[0] : "";
    const chips = items.map(([t, r, raw]) => raw === "___" || raw === "" ? chip(G, `<span style="opacity:0">${longest}</span>`, "ghost", fs) : chip(G, t, r, fs));
    chips.forEach((c, i) => { if (items[i][2] === "___") { c.dataset.blank = 1; const qm = h("span", null, "?", c, { position: "absolute", left: 0, width: "100%", textAlign: "center", color: "#FFB020", fontWeight: 800, top: "0.30em" }); } });
    const pos = layoutRow(chips, 960, y, 20); place(chips, pos);
    chips.forEach((c, i) => pop(c, t0(q.k) + 0.1 + i * 0.12, 0.45));
    const bi = chips.findIndex((c) => c.dataset.blank), bl = bi >= 0 ? chips[bi] : null;
    if (q.opts) {
      const oc = q.opts.map((o) => { const c = chip(G, o, "glass", 62); return c; });
      const op = layoutRow(oc, 960, 440, 60); place(oc, op);
      oc.forEach((c, i) => { pop(c, t0(q.k) + 1.4 + i * 0.3 + (qi === 0 ? 0 : 0), 0.45); sfx("pop", t0(q.k) + 1.45 + i * 0.3, 0.4); const lt = h("div", null, "ABC"[i], c, { position: "absolute", left: -18, top: -18, width: 40, height: 40, borderRadius: "50%", background: "#FFB020", color: "#2A1500", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: 800 }); });
      oc.forEach((c, i) => { if (q.opts[i] === q.ans) { A(c, t0(ak) - 0.05, 0.4, { scale: 1 }, { scale: 1.18 }, "back.out(2)"); tl.set(c, { className: "chip c-good" }, t0(ak) - 0.05); } else A(c, t0(ak) - 0.05, 0.4, { opacity: 1 }, { opacity: 0.25 }); });
    } else {
      const fx = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:12px">${icon("pen-line", 46, "#FFB020")}</span><span class="tagp" style="background:#FFB020;font-size:30px">FIND THE MISTAKE · गलती ढूँढ़िए</span>`, G); centerX(fx, 460); pop(fx, t0(q.k) + 1.4, 0.55);
      const bad = chips[2]; tl.fromTo(bad, { scale: 1 }, { scale: 1.12, duration: 0.5, yoyo: true, repeat: 3, immediateRender: false }, t0(q.k) + 2.2);
    }
    /* answer reveal */
    if (bl) { const ans = chip(G, q.ans, "good", fs); gsap.set(ans, { x: pos[bi].x + (pos[bi].w - ans.offsetWidth) / 2, y }); hide(ans); A(ans, t0(ak), 0.5, { opacity: 0, scale: 0.3, y: y - 40 }, { opacity: 1, scale: 1, y }, "back.out(2)"); A(bl, t0(ak) - 0.02, 0.2, { opacity: 1 }, { opacity: 0 }); burst(G, pos[bi].x + pos[bi].w / 2, y + fs * 0.82, t0(ak) + 0.1, "#34D399", 14, 120); }
    else { const bad = chips[2], fix = chip(G, q.ans, "good", fs); gsap.set(fix, { x: pos[2].x + (pos[2].w - fix.offsetWidth) / 2, y }); hide(fix); A(bad, t0(ak), 0.3, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.6 }); A(fix, t0(ak) + 0.1, 0.5, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }, "back.out(2)"); burst(G, pos[2].x + pos[2].w / 2, y + fs * 0.82, t0(ak) + 0.2, "#34D399", 14, 120); }
    sfx("ding", t0(ak), 0.9);
    const okc = h("div", "ico", icon("circle-check", 80, "#34D399"), G, { position: "absolute", left: 960 - 40, top: 640 }); pop(okc, t0(ak) + 0.25, 0.5);
    const al = h("div", null, `<span class="tagp" style="background:#34D399;font-size:30px">ANSWER · जवाब</span> <span style="font-weight:800;font-size:52px;margin-left:12px">${q.ans}</span>`, G); centerX(al, 740); rise(al, t0(ak) + 0.4, 0.5, 16);
    A(okc, t1(ak) + 0.3, 0.3, { opacity: 1 }, { opacity: 0 });
    /* countdown ring */
    const g0 = t0(gk), g1 = t1(gk), gd = g1 - g0, secs = Math.round(gd);
    const rg = h("div", null, `<svg width="170" height="170" viewBox="0 0 170 170"><circle cx="85" cy="85" r="62" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.2)" stroke-width="12"/><circle class="arc" cx="85" cy="85" r="62" fill="none" stroke="#FFB020" stroke-width="12" stroke-linecap="round" transform="rotate(-90 85 85)" stroke-dasharray="${CIRC}" stroke-dashoffset="0"/></svg>`, G, { position: "absolute", left: 960 - 85, top: 600 });
    hide(rg); A(rg, g0 - 0.15, 0.3, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, "back.out(1.7)");
    A(rg, g1 + 0.05, 0.3, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.8 }, "power1.in");
    const arc = rg.querySelector(".arc");
    tl.fromTo(arc, { strokeDashoffset: 0 }, { strokeDashoffset: CIRC, duration: gd, ease: "none", immediateRender: false }, g0);
    for (let s = 0; s < secs; s++) {
      const num = h("div", null, String(secs - s), rg, { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "70px", opacity: 0 });
      A(num, g0 + s, 0.25, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1 }, "back.out(2)");
      A(num, g0 + s + 0.78, 0.2, { opacity: 1 }, { opacity: 0 }, "power1.in");
      sfx("tick", g0 + s, 0.6);
    }
  });
});

/* ============================== RECAP ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("recap", { theme: "night", enter: "wipe" });
  const G = S.stage(S.t0 + 0.1, null);
  const th = h("div", "h2", `Quick <span class="aux">Recap</span>`, G); centerX(th, 125); pop(th, S.t0 + 0.2, 0.6);
  const rows = [
    ["Auxiliary verb = helping verb", "सहायक क्रिया — main verb की मदद करती है", "hand-helping", "r2", "One."],
    ["3 families:  Be · Do · Have", "तीन परिवार", "users", "r3", "Two."],
    ["4 jobs:  time · questions · negatives · answers", "चार काम: समय, सवाल, नकार, जवाब", "zap", "r4", "Three."],
    ["He / She / It  →  is · was · has · does", "he, she, it के साथ", "star", "r5", "Four."],
    ["After does / did  →  simple verb", "does / did के बाद verb सीधा (likes ✗  like ✓)", "pen-line", "r5", "And after"],
  ];
  rows.forEach(([en, hi, ic, k, key], i) => {
    const y = 190 + i * 112, c = card(G, { left: 200, top: y, width: 1520, height: 100, borderRadius: "28px" });
    h("div", "num-dot", String(i + 1), c, { position: "absolute", left: 18, top: 15, width: 62, height: 62 });
    h("div", null, en, c, { position: "absolute", left: 110, top: 7, fontWeight: 700, fontSize: "38px" });
    h("div", "mean", hi, c, { position: "absolute", left: 110, top: 58, fontSize: "29px" });
    const ck = h("div", "ico", icon("circle-check", 50, "#34D399"), c, { position: "absolute", right: 28, top: 20 });
    const ts = i === 4 ? atw("r5", "And after") - 0.1 : (i === 3 ? atw("r5", "He, she") - 0.1 : atw(k, key === "One." ? "One." : key) - 0.05);
    slideIn(c, ts, 140, 0.6); hide(ck); A(ck, ts + 0.5, 0.45, { opacity: 0, scale: 0.2, rotation: -90 }, { opacity: 1, scale: 1, rotation: 0 }, "back.out(2)");
    sfx("pop", ts + 0.1, 0.5); sfx("ding", ts + 0.55, 0.5);
  });
  const ban = h("div", null, `<span style="background:linear-gradient(90deg,#FFD166,#FF9F1C);-webkit-background-clip:text;color:transparent">Small words. Big power.</span>`, G, { fontWeight: 800, fontSize: "62px" });
  centerX(ban, 760); pop(ban, t0("r6") + 0.2, 0.7, { y: 40 }); sfx("sparkle", t0("r6") + 0.3, 0.8);
  burst(G, 960, 780, t0("r6") + 0.5, "#FFB020", 20, 300);
});

/* ============================== OUTRO ============================== */
SCENE_BUILDERS.push(() => {
  const S = scene("outro", { theme: "plum", enter: "circle", last: true, noBadge: true });
  const G = S.inner;
  const th = h("div", "h1", `Thank you for <span class="aux">watching!</span>`, G, { fontSize: "78px" }); centerX(th, 90); pop(th, S.t0 + 0.2, 0.7, { y: 40 });
  const thi = h("div", "mean", "देखने के लिए धन्यवाद", G, { fontSize: "40px" }); centerX(thi, 195); rise(thi, S.t0 + 0.8, 0.5, 16);
  /* subscribe */
  const sb = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:16px">${icon("play", 48, "#fff", 2.4)}</span><span class="sbt" style="vertical-align:middle">SUBSCRIBE</span>`, G, { position: "absolute", left: 160, top: 330, width: 560, height: 120, borderRadius: "28px", background: "linear-gradient(160deg,#FF4B4B,#D61F1F)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "44px", letterSpacing: ".06em", boxShadow: "0 20px 60px rgba(255,60,60,.5)" });
  pop(sb, t0("o1") + 0.8, 0.6);
  const tClick = atw("o2", "चैनल") - 0.1;
  tl.fromTo(sb, { scale: 1 }, { keyframes: { scale: [1, 0.92, 1.04, 1] }, duration: 0.5, immediateRender: false }, tClick); sfx("click", tClick + 0.15, 0.9);
  ring(G, 440, 390, tClick + 0.1, "#fff", 300);
  const sbt = sb.querySelector(".sbt"); tl.set(sbt, { innerHTML: "SUBSCRIBE" }, 0); tl.set(sbt, { innerHTML: "SUBSCRIBED ✓" }, tClick + 0.2);
  A(sb, tClick + 0.2, 0.3, { background: "linear-gradient(160deg,#FF4B4B,#D61F1F)" }, { background: "linear-gradient(160deg,#5B6384,#3A4266)" });
  const bell = h("div", "ico", icon("bell", 84, "#FFB020", 2), G, { position: "absolute", left: 160, top: 500, width: 110, height: 110, borderRadius: "50%", background: "rgba(255,255,255,.1)", border: "2px solid rgba(255,255,255,.2)" });
  pop(bell, t0("o2") + 0.4, 0.6);
  const tb = atw("o2", "घंटी"); tl.fromTo(bell, { rotation: 0 }, { keyframes: { rotation: [0, 22, -20, 16, -12, 6, 0] }, duration: 1.0, immediateRender: false }, tb); sfx("bell", tb, 0.8);
  const lk = h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:14px">${icon("thumbs-up", 50, "#fff", 2.2)}</span>LIKE`, G, { position: "absolute", left: 300, top: 510, width: 420, height: 92, borderRadius: "46px", background: "rgba(255,255,255,.12)", border: "2px solid rgba(255,255,255,.22)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "36px", letterSpacing: ".1em" });
  pop(lk, t0("o1") + 1.6, 0.6);
  const brandline = h("div", null, `<span class="logo" style="display:inline-flex;vertical-align:middle;margin-right:14px">HC</span><span style="font-weight:700;letter-spacing:.14em;font-size:28px;vertical-align:middle">HINDI COMMONSENSE</span>`, G, { position: "absolute", left: 160, top: 680 }); rise(brandline, t0("o2"), 0.6, 20);
  const bt2 = h("div", "mean", "English made simple • इंग्लिश अब आसान", G, { position: "absolute", left: 160, top: 760, fontSize: "30px" }); rise(bt2, t0("o2") + 0.3, 0.6, 20);
  /* homework */
  const hw = card(G, { left: 800, top: 290, width: 960, height: 270 });
  h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:14px">${icon("pen-line", 44, "#FFB020")}</span><span class="tagp" style="background:#FFB020;font-size:26px">HOMEWORK</span> <span class="mean" style="font-size:32px;margin-left:12px">होमवर्क</span>`, hw, { position: "absolute", left: 40, top: 28 });
  h("div", null, "Write 3 sentences in the comments", hw, { position: "absolute", left: 40, top: 100, fontWeight: 700, fontSize: "44px" });
  ["is", "do", "have"].forEach((w, i) => { const c = chip(hw, w, "aux", 44); gsap.set(c, { x: 40 + i * 190, y: 180 }); });
  pop(hw, atw("o3", "Your homework") - 0.1, 0.6); sfx("pop", atw("o3", "Your homework"), 0.7);
  /* next video */
  const nv = card(G, { left: 800, top: 600, width: 960, height: 270 });
  h("div", null, `<span class="ico" style="vertical-align:middle;margin-right:14px">${icon("rocket", 44, "#2DD4BF")}</span><span class="tagp" style="background:#2DD4BF;font-size:26px">NEXT VIDEO</span> <span class="mean" style="font-size:32px;margin-left:12px">अगला वीडियो</span>`, nv, { position: "absolute", left: 40, top: 28 });
  h("div", null, "Modal Verbs", nv, { position: "absolute", left: 40, top: 96, fontWeight: 800, fontSize: "62px" });
  h("div", null, "can  ·  could  ·  will  ·  would", nv, { position: "absolute", left: 40, top: 184, fontWeight: 600, fontSize: "40px", color: "#DCE6FF" });
  pop(nv, atw("o4", "In the next") - 0.1, 0.6); sfx("pop", atw("o4", "In the next"), 0.7);
});
