# -*- coding: utf-8 -*-
"""Step 5 — human-readable script, SRT subtitles, YouTube chapters/metadata from the master script + timeline."""
import json, os, sys
sys.path.insert(0, "script"); import lesson_script as L
ROOT = os.path.dirname(os.path.abspath(__file__)); tl = json.load(open(ROOT + "/build/timeline.json"))
def ts(t, srt=False):
    t = max(t, 0); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}" if srt else (f"{h}:{m:02d}:{int(s):02d}" if h else f"{m}:{int(s):02d}")
# ---------------- SRT ----------------
def srt(path, with_hi):
    out, n = [], 1
    segs = sorted(((k, v) for k, v in tl["segs"].items() if not v.get("gap")), key=lambda kv: kv[1]["t0"])
    for k, s in segs:
        txt = s["sub"] + (("\n" + s["m"]) if (with_hi and s.get("m")) else "")
        out.append(f"{n}\n{ts(s['t0'], True)} --> {ts(s['t1'] + 0.1, True)}\n{txt}\n"); n += 1
    open(path, "w", encoding="utf-8").write("\n".join(out))
srt(ROOT + "/subtitles/auxiliary_verbs_EN_with_Hindi_meaning.srt", True)
srt(ROOT + "/subtitles/auxiliary_verbs_EN_only.srt", False)
# ---------------- readable script ----------------
VIS = {
 "hook": "Kinetic typography: the broken sentence 'She reading a book' shakes, a gap opens, the word 'is' spins in and snaps into place with a particle burst; 'AUXILIARY VERB / सहायक क्रिया' tag; title reveal; practice-test teaser.",
 "intro": "Logo + wordmark letter-by-letter reveal, then the 5-item animated agenda cards.",
 "what": "Action-word cards (Eat/Read/Play/Write) -> 'Auxiliary = Helper' -> colour-coded sentence builder with labels -> two more sentences -> cricket batter vs umpire analogy -> 'Meaning vs Structure' equation.",
 "hindi": "Hindi helper phrases (रहा हूँ, चुका है, क्या, नहीं) mapped to English helpers with animated rows.",
 "fam": "Three family cards (BE/DO/HAVE) -> BE chips -> animated pronoun table with row highlights -> example sentences -> DO and HAVE columns -> modal-verb teaser.",
 "jobs": "Four-step stepper. Job 1 timeline slider (was/am/will) + formula builder; Job 2 word-flip questions; Job 3 'not' drop-in + contraction morphs; Job 4 chat bubbles + emphasis waveform; four-job summary.",
 "twist": "Side-by-side cards 'She has a car' (main verb) vs 'She has eaten' (helper), decision flow, 'do' pair, The Trick card.",
 "real": "Three chat-style conversations (home, office, shop) with typing dots, highlighted helpers and Hindi meanings; 'Helpers are everywhere' word cloud.",
 "mist": "Five mistake cards: wrong sentence shakes and is struck through, correct sentence pops with a glowing fix, Hindi rule card.",
 "prac": "Quiz UI: sentence with blank, A/B/C options, 5-second countdown ring with tick sounds, animated answer reveal; Q6 is an error-correction question.",
 "recap": "Five animated checklist rows with ticks and the 'Small words. Big power.' closer.",
 "outro": "End screen: subscribe button click + bell ring, homework card, next-video card.",
}
md = ["# Auxiliary Verbs — Why They Matter | Hindi Commonsense", "", f"Runtime: **{ts(tl['duration'])}** · 1920×1080 · 30 fps · Narrator voice: `{tl['narrator']}` (Kokoro-82M, offline)", ""]
for i, sc in enumerate(tl["scenes"]):
    md += [f"## Scene {i+1}: {sc['chapter']}  ·  {ts(sc['t0'])} – {ts(sc['t1'])}", "", f"**Visuals:** {VIS[sc['id']]}", "", "| Time | Narration (EN / हिंदी) | Hindi meaning on screen |", "|---|---|---|"]
    for k in sc["segs"]:
        s = tl["segs"][k]
        if s.get("gap"): md.append(f"| {ts(s['t0'])} | *(silent thinking gap — {s['t1']-s['t0']:.0f}s countdown)* | |"); continue
        md.append(f"| {ts(s['t0'])} | {s['say']} | {s['m'] or ''} |")
    md.append("")
open(ROOT + "/script/lesson_script_scene_by_scene.md", "w", encoding="utf-8").write("\n".join(md))
# ---------------- YouTube metadata ----------------
S = {s["id"]: s for s in tl["scenes"]}; G = tl["segs"]
chapters = [("0:00", "The Missing Word (Hook)"), (ts(S["intro"]["t0"]), "Welcome & Today's Plan"), (ts(S["what"]["t0"]), "What Is an Auxiliary Verb?"),
  (ts(S["hindi"]["t0"]), "Helping Verbs in Hindi vs English"), (ts(S["fam"]["t0"]), "3 Families: Be, Do, Have"), (ts(G["j0"]["t0"]), "4 Powerful Jobs · Job 1: Show Time (Tenses)"), (ts(G["j6"]["t0"]), "Job 2: Make Questions"), (ts(G["j12"]["t0"]), "Job 3: Make Negatives"), (ts(G["j16"]["t0"]), "Job 4: Short Answers & Emphasis"),
  (ts(S["twist"]["t0"]), "Helper or Main Verb? The Trick"), (ts(S["real"]["t0"]), "Real-Life Conversations"), (ts(S["mist"]["t0"]), "5 Common Mistakes"),
  (ts(S["prac"]["t0"]), "Practice Test (6 Questions)"), (ts(S["recap"]["t0"]), "Quick Recap"), (ts(S["outro"]["t0"]), "Homework & Next Video")]
chap_txt = "\n".join(f"{a} {b}" for a, b in chapters)
open(ROOT + "/youtube/chapters.txt", "w", encoding="utf-8").write(chap_txt + "\n")
tags = ["auxiliary verbs", "auxiliary verbs in hindi", "helping verbs", "helping verbs in english grammar", "helping verbs in hindi", "auxiliary verb examples",
  "is am are", "is am are was were", "do does did", "have has had", "be do have", "english grammar in hindi", "english grammar for beginners", "spoken english for beginners",
  "learn english in hindi", "english speaking practice", "basic english grammar", "english grammar basics", "main verb vs helping verb", "english questions and negatives",
  "does did do difference", "common english mistakes", "english for hindi speakers", "hindi commonsense", "english learning hindi medium", "tenses in english", "english grammar course", "english sentences for daily use"]
tag_line = ", ".join(tags)
title = "Auxiliary Verbs Explained in Hindi | Is, Am, Are, Do, Does, Have, Has – Basic English Grammar"
md = f"""# YouTube Package — Hindi Commonsense · Auxiliary Verbs

## Title (primary, ≤ 100 chars: {len(title)})
**{title}**

### Alternate titles (A/B test)
1. The Tiny Words That Fix Your English! Auxiliary Verbs in Hindi (Be • Do • Have)
2. Why Is "She Reading" Wrong? Auxiliary Verbs Made Easy | Hindi Commonsense
3. Helping Verbs in English Grammar – Full Lesson with Practice Test (Hindi + English)

## Description (paste as-is)
Auxiliary verbs (helping verbs) — am, is, are, was, were, do, does, did, have, has, had — are the smallest words in English grammar and the most powerful. In this complete beginner lesson from Hindi Commonsense, you will learn what an auxiliary verb is, the 3 families (Be, Do, Have), the 4 powerful jobs they do (time, questions, negatives, short answers), how to tell a helping verb from a main verb, 5 common mistakes Indian learners make, and a 6-question practice test. Everything is explained in simple English with Hindi meanings.

अगर आप इंग्लिश बोलते समय "is, am, are, do, does, have, has" में कन्फ्यूज़ हो जाते हैं, तो यह वीडियो आपके लिए है। यहाँ आसान हिंदी + सरल इंग्लिश में auxiliary verbs (सहायक क्रिया) की पूरी समझ मिलेगी — उदाहरण, गलतियाँ और प्रैक्टिस के साथ।

⏱ CHAPTERS
{chap_txt}

📝 WHAT YOU WILL LEARN
• What is an auxiliary verb? (सहायक क्रिया क्या है?)
• Be, Do, Have — the 3 families, with subject rules (I am, he is, they are, she does, he has)
• 4 jobs: show time · make questions · make negatives · give short answers
• Helper or main verb? (She has a car vs She has eaten)
• 5 common mistakes: "She don't", "Does she likes", "He have", "They was", "I am go"
• Practice test + homework

💬 HOMEWORK: Write 3 sentences in the comments — one with IS, one with DO, one with HAVE. I will reply to the best ones!

▶ NEXT VIDEO: Modal Verbs — can, could, will, would.

👍 If this lesson helped you, please LIKE, SHARE and SUBSCRIBE to Hindi Commonsense, and press the bell 🔔 so you never miss a lesson.

#AuxiliaryVerbs #HelpingVerbs #EnglishGrammar #SpokenEnglish #LearnEnglishInHindi #HindiCommonsense

## Tags (copy into YouTube Studio — {len(tag_line)} chars, limit 500)
{tag_line}

## Hashtags (first three show above the title)
#AuxiliaryVerbs #EnglishGrammar #HindiCommonsense

## Pinned comment
📌 Homework time! Write 3 sentences: one with IS, one with DO, one with HAVE. Example: "She is reading." · "Do you like tea?" · "He has finished." Best answers get a reply! / होमवर्क: कमेंट में तीन वाक्य लिखिए 👇

## Settings checklist
Category: Education · Audience: Not made for kids · Language: English (Hindi) · Captions: upload `subtitles/auxiliary_verbs_EN_with_Hindi_meaning.srt` · End screen: last 20 s (subscribe + next video) · Playlist: "English Grammar for Beginners" · Cards at {ts(G['q1']['t0'])} (practice test) and {ts(G['j6']['t0'])} (questions).

## Thumbnail concept (1280×720)
**Concept — "The Missing Word".** Left 60%: the broken sentence in huge chunky chips — [She] [ ? ] [reading] — with a glowing amber dashed gap and a red ✗. Right 40%: the amber chip **"is"** lifting off with sparkles and a green ✓.
**Text overlay (max 4 words):** `ONE TINY WORD!` (white, 800 weight) with `Auxiliary Verbs` in amber below; Hindi tag in a yellow pill: `सहायक क्रिया`.
**Colours:** deep indigo gradient background (same as the video's opening frame), amber #FFB020 hero chip, teal #2DD4BF main-verb chip, coral #FF6B8A for the error.
**Branding:** HC logo bottom-left, channel name small bottom-right. **Why it works:** a visible 'mistake + fix' curiosity gap, high contrast, readable at 168 px wide, consistent with the video look. A rendered draft is in `thumbnail/thumbnail.png`.
"""
open(ROOT + "/youtube/youtube_title_description_tags_chapters_thumbnail.md", "w", encoding="utf-8").write(md)
print("docs written; chapters:\n" + chap_txt)
