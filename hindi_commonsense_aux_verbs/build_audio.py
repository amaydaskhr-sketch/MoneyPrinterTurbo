# -*- coding: utf-8 -*-
"""Step 3 — compose background music, synthesize SFX, duck music under narration, mix to build/final_audio.wav."""
import json, os, subprocess, numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.abspath(__file__)); B = ROOT + "/build"; AU = ROOT + "/audio"
os.makedirs(AU + "/music", exist_ok=True); os.makedirs(AU + "/sfx", exist_ok=True); os.makedirs(AU + "/voice", exist_ok=True)
SR = 48000
tl = json.load(open(B + "/timeline.json")); D = tl["duration"] + 1.0
N = int(D * SR)
rng = np.random.default_rng(7)

# ---------- narration: resample + gentle polish ----------
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", B + "/voice.wav", "-ar", str(SR), "-af",
    "highpass=f=70,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2.5,alimiter=limit=0.95",
    AU + "/voice/narration_48k.wav"], check=True)
voice, _ = sf.read(AU + "/voice/narration_48k.wav", dtype="float32")
if voice.ndim > 1: voice = voice[:, 0]
v = np.zeros(N, np.float32); v[:min(N, len(voice))] = voice[:N]

# ---------- music (procedural lo-fi / warm pad bed) ----------
BPM = 88; beat = 60 / BPM; bar = beat * 4
def midi(n): return 440 * 2 ** ((n - 69) / 12)
CH_A = [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 52]]   # Cmaj7 Am7 Fmaj7 G6
CH_B = [[41, 45, 48, 52], [43, 47, 50, 53], [40, 43, 47, 50], [45, 48, 52, 55]]   # Fmaj7 G7 Em7 Am7
def env_ad(n, a, d, sr=SR):
    t = np.arange(n) / sr; e = np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / d); return e
def note_pad(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    s = sum((1 / k ** 1.6) * np.sin(2 * np.pi * f * k * t) for k in (1, 2, 3, 4))
    e = np.minimum(t / 0.7, 1) * np.minimum((dur - t) / 0.9, 1).clip(0, 1)
    return (s * e).astype(np.float32)
def pluck(f, dur=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t + 1.2 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 7)) + 0.25 * np.sin(2 * np.pi * f * 3 * t)
    return (s * env_ad(n, 0.004, 0.22)).astype(np.float32)
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 48 + 90 * np.exp(-t * 30)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)).astype(np.float32)
def noise_hit(d, hp):
    n = int(d * SR); x = rng.standard_normal(n).astype(np.float32); x = np.diff(x, prepend=0) if hp else x
    return x * np.exp(-np.arange(n) / SR / (d / 4))
def loop(prog, variant):
    L = int(4 * bar * SR); pad = np.zeros((L, 2), np.float32); pl = np.zeros((L, 2), np.float32); bs = np.zeros(L, np.float32); dr = np.zeros(L, np.float32)
    for bi, ch in enumerate(prog):
        o = int(bi * bar * SR)
        for k, m in enumerate(ch):
            for side, det in ((0, 0.997), (1, 1.003)):
                p = note_pad(midi(m) * det, bar * 1.05)
                seg = p[: max(0, min(len(p), L - o))]; pad[o:o + len(seg), side] += seg * 0.16
        b = note_pad(midi(ch[0] - 12), bar); bs[o:o + min(len(b), L - o)] += b[: L - o] * 0.35
        pat = [0, 2, 1, 3, 2, 1, 3, 2] if variant == 0 else [0, 1, 2, 3, 2, 3, 1, 2]
        for i, pi in enumerate(pat):
            tt = o + int(i * beat / 2 * SR); pn = pluck(midi(ch[pi] + 12), 0.8) * (0.55 if i % 2 else 0.8)
            e = min(len(pn), L - tt)
            if e > 0: pl[tt:tt + e, i % 2] += pn[:e] * 0.45; pl[tt:tt + e, (i + 1) % 2] += pn[:e] * 0.2
        for bt in range(4):
            tt = o + int(bt * beat * SR)
            if bt in (0, 2): k_ = kick(); e = min(len(k_), L - tt); dr[tt:tt + e] += k_[:e] * 0.9
            if bt in (1, 3): s_ = noise_hit(0.16, False) * 0.12; e = min(len(s_), L - tt); dr[tt:tt + e] += s_[:e]
            for h8 in (0, 1):
                tt2 = tt + int(h8 * beat / 2 * SR); h_ = noise_hit(0.05, True) * (0.10 if h8 else 0.06); e = min(len(h_), L - tt2); dr[tt2:tt2 + e] += h_[:e]
    return pad, pl, bs, dr
loopsA, loopsB = loop(CH_A, 0), loop(CH_B, 1)
def tile(idx):
    parts = []; i = 0; tot = 0
    while tot < N:
        l = (loopsA if i % 2 == 0 else loopsB)[idx]; parts.append(l); tot += len(l); i += 1
    return np.concatenate(parts, axis=0)[:N]
pad, pl, bs, dr = tile(0), tile(1), tile(2), tile(3)
tt = np.arange(N) / SR
def ramp(t0_, t1_, lo=0.0, hi=1.0):
    return np.clip((tt - t0_) / max(t1_ - t0_, 1e-3), 0, 1) * (hi - lo) + lo
sc = {s["id"]: s for s in tl["scenes"]}
drum_on = ramp(sc["intro"]["t0"] - 1, sc["intro"]["t0"] + 3) * (1 - ramp(sc["outro"]["t1"] - 8, sc["outro"]["t1"] + 0.5))
pluck_g = 0.6 + 0.4 * ramp(sc["intro"]["t0"], sc["intro"]["t0"] + 4)
hook_boost = 1 + 0.5 * (1 - ramp(sc["hook"]["t1"] - 2, sc["hook"]["t1"] + 2)) + 0.4 * ramp(sc["outro"]["t0"] - 1, sc["outro"]["t0"] + 2)
music = np.zeros((N, 2), np.float32)
music += pad * 1.0 + pl * pluck_g[:, None] + (bs * 0.9)[:, None] + (dr * drum_on * 0.55)[:, None]
music *= hook_boost[:, None]
music *= (ramp(0, 2.0) * (1 - ramp(D - 3.0, D)))[:, None]
music *= 0.55 / (np.sqrt(np.mean(music ** 2)) + 1e-9) * 0.05 / 0.05   # normalise to a consistent RMS
sf.write(AU + "/music/background_music_raw.wav", music, SR)

# ---------- ducking under narration ----------
env = np.abs(v); k = int(0.25 * SR)
env = np.convolve(env, np.ones(k) / k, mode="same"); env = np.clip(env / 0.035, 0, 1)
duck = 1 - 0.62 * env
a_att, a_rel = np.exp(-1 / (0.08 * SR)), np.exp(-1 / (0.5 * SR)); sm = np.empty(N, np.float32); cur = 1.0
for i in range(0, N, 1):
    pass
# vectorised one-pole in blocks for speed
blk = 480; ds = duck[::blk]; out = np.empty_like(ds); cur = 1.0
for i, x in enumerate(ds):
    a = a_att ** blk if x < cur else a_rel ** blk; cur = a * cur + (1 - a) * x; out[i] = cur
duck_s = np.interp(np.arange(N), np.arange(len(out)) * blk, out).astype(np.float32)
music_d = music * duck_s[:, None] * 0.15

# ---------- SFX synthesis ----------
def S_(name):
    t = lambda d: np.arange(int(d * SR)) / SR
    if name == "pop":    x = t(0.14); return np.sin(2 * np.pi * np.cumsum(520 - 2600 * x.clip(0, .08)) / SR) * np.exp(-x * 28) * 0.8
    if name == "ding":   x = t(0.9); return (np.sin(2 * np.pi * 1318 * x) + 0.5 * np.sin(2 * np.pi * 1976 * x) + 0.25 * np.sin(2 * np.pi * 2637 * x)) * np.exp(-x * 5.5) * 0.45
    if name == "bell":   x = t(1.4); return (np.sin(2 * np.pi * 880 * x) + 0.6 * np.sin(2 * np.pi * 1760 * x) + 0.3 * np.sin(2 * np.pi * 2349 * x)) * np.exp(-x * 3.2) * 0.4
    if name == "buzz":   x = t(0.3); return np.sign(np.sin(2 * np.pi * 150 * x)) * 0.25 * np.exp(-x * 7) * (1 + 0.3 * np.sin(2 * np.pi * 30 * x))
    if name == "tick":   x = t(0.06); return np.sin(2 * np.pi * 1700 * x) * np.exp(-x * 90) * 0.7
    if name == "click":  x = t(0.1);  return (rng.standard_normal(len(x)) * 0.5 + np.sin(2 * np.pi * 900 * x)) * np.exp(-x * 60) * 0.6
    if name == "sparkle":
        x = t(0.9); y = np.zeros_like(x)
        for i in range(9):
            st = rng.uniform(0, 0.5); f = rng.choice([2093, 2637, 3136, 3951, 4699]); m = np.clip(x - st, 0, None)
            y += np.sin(2 * np.pi * f * x) * np.exp(-m * 14) * (x >= st) * 0.18
        return y
    if name == "whoosh":
        x = t(0.7); n = rng.standard_normal(len(x)); n = np.convolve(n, np.ones(40) / 40, mode="same") * 0.0 + n
        f = 300 + 3500 * np.sin(np.pi * np.clip(x / 0.7, 0, 1)) ** 1.5
        lp = np.zeros_like(n); a = np.exp(-2 * np.pi * f / SR); y = 0.0
        for i in range(len(n)): y = a[i] * y + (1 - a[i]) * n[i]; lp[i] = y
        return lp * np.sin(np.pi * np.clip(x / 0.7, 0, 1)) ** 2 * 2.2
    raise KeyError(name)
cache = {}
sfx_bus = np.zeros((N, 2), np.float32)
for c in json.load(open(B + "/sfx.json")):
    n = c["n"]
    if n not in cache:
        cache[n] = S_(n).astype(np.float32); sf.write(f"{AU}/sfx/{n}.wav", cache[n], SR)
    w = cache[n] * c["v"] * 0.5; i0 = int(c["t"] * SR); e = min(len(w), N - i0)
    if e > 0 and i0 >= 0:
        pan = 0.5 + 0.18 * np.sin(c["t"] * 3.1)
        sfx_bus[i0:i0 + e, 0] += w[:e] * (1 - pan) * 1.4; sfx_bus[i0:i0 + e, 1] += w[:e] * pan * 1.4

# ---------- final mix ----------
mix = np.zeros((N, 2), np.float32)
mix += v[:, None] * 1.0 + music_d + sfx_bus
peak = np.max(np.abs(mix)); print("pre-norm peak", round(float(peak), 3))
sf.write(B + "/mix_pre.wav", mix, SR)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", B + "/mix_pre.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,alimiter=limit=0.97", "-ar", str(SR), B + "/final_audio.wav"], check=True)
sf.write(AU + "/music/background_music_ducked_preview.wav", music_d, SR)
print("audio done:", B + "/final_audio.wav", f"{D:.1f}s")
