# -*- coding: utf-8 -*-
"""Step 1 — synthesize narration (Kokoro-82M, offline) and build the master timeline.

Usage: python3 build_voice.py [--narrator hf_alpha] [--speed 0.9]
Outputs: build/voice/<key>.wav, build/voice.wav (full narration track), build/timeline.json
"""
import sys, os, re, json, hashlib, argparse
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "script"))
import lesson_script as L
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.abspath(__file__))
M = os.path.join(ROOT, "tts_models")
SR = 24000
ap = argparse.ArgumentParser()
ap.add_argument("--narrator", default=L.NARRATOR)
ap.add_argument("--speed", type=float, default=0.90)
args = ap.parse_args()

# voices -> npz for kokoro-onnx
voices = {}
for f in os.listdir(os.path.join(M, "voices")):
    voices[f[:-4]] = np.fromfile(os.path.join(M, "voices", f), dtype=np.float32).reshape(-1, 1, 256)
np.savez(os.path.join(M, "voices_all.npz"), **voices)
k = Kokoro(os.path.join(M, "kokoro-quantized.onnx"), os.path.join(M, "voices_all.npz"))

DEV = re.compile(r"[ऀ-ॿ]")
def runs(text):
    """Split into ('hi'|'en', chunk) runs; neutral chars stick to the current run."""
    out, cur, cl = [], "", None
    for ch in text:
        l = "hi" if DEV.match(ch) else ("en" if ch.isalpha() else None)
        if l is None: cur += ch; continue
        if cl is None: cl = l
        if l != cl:
            out.append((cl, cur)); cur, cl = "", l
        cur += ch
    if cur.strip(): out.append((cl or "en", cur))
    return out

def phon(text):
    ps = []
    for lang, chunk in runs(text):
        if not chunk.strip(): continue
        p = k.tokenizer.phonemize(chunk, "hi" if lang == "hi" else "en-us")
        if p: ps.append(p)
    return " ".join(ps)

def synth(text, voice, speed):
    ph = phon(text)
    a, sr = k.create(ph, voice=voice, speed=speed, is_phonemes=True)
    assert sr == SR
    a = a.astype(np.float32)
    rms = np.sqrt(np.mean(a ** 2)) + 1e-9
    a = a * (0.085 / rms)                 # consistent loudness across voices/segments
    a = np.clip(a, -0.95, 0.95)
    return a

os.makedirs(os.path.join(ROOT, "build", "voice"), exist_ok=True)
t = 0.0
timeline = {"scenes": [], "segs": {}, "narrator": args.narrator, "speed": args.speed}
chunks = []
def add(a):
    global t
    chunks.append(a); t += len(a) / SR

for sc in L.SCENES:
    s0 = t
    add(np.zeros(int(sc["lead"] * SR), np.float32))
    for sg in sc["segs"]:
        if "gap" in sg:
            g0 = t; add(np.zeros(int(sg["gap"] * SR), np.float32))
            timeline["segs"][sg["k"]] = dict(t0=g0, t1=t, gap=True, scene=sc["id"])
            continue
        voice = sg["v"] or args.narrator
        key = hashlib.md5(f'{sg["say"]}|{voice}|{args.speed}'.encode()).hexdigest()[:10]
        fp = os.path.join(ROOT, "build", "voice", f'{sg["k"]}_{key}.wav')
        if os.path.exists(fp):
            a, _ = sf.read(fp, dtype="float32")
        else:
            a = synth(sg["say"], voice, args.speed); sf.write(fp, a, SR)
        g0 = t; add(a)
        timeline["segs"][sg["k"]] = dict(t0=g0, t1=t, scene=sc["id"], sub=sg["sub"], m=sg["m"],
                                         say=sg["say"], voice=voice)
        add(np.zeros(int(sg["pause"] * SR), np.float32))
    add(np.zeros(int(sc["tail"] * SR), np.float32))
    timeline["scenes"].append(dict(id=sc["id"], title=sc["title"], chapter=sc["chapter"], t0=s0, t1=t,
                                   segs=[s["k"] for s in sc["segs"]]))
    print(f'{sc["id"]:6s} {s0:7.1f} -> {t:7.1f}  ({t-s0:5.1f}s)')

timeline["duration"] = t
voice = np.concatenate(chunks)
sf.write(os.path.join(ROOT, "build", "voice.wav"), voice, SR)
json.dump(timeline, open(os.path.join(ROOT, "build", "timeline.json"), "w"), ensure_ascii=False, indent=1)
print(f"TOTAL {t:.1f}s = {int(t//60)}:{int(t%60):02d}")
