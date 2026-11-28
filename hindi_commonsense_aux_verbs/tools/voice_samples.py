# Renders a short sample of every available narrator voice so you can choose one (then: python3 build_voice.py --narrator <name>)
import sys, os, re, numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = ROOT + "/tts_models/"
from kokoro_onnx import Kokoro
v = {f[:-4]: np.fromfile(M + "voices/" + f, dtype=np.float32).reshape(-1, 1, 256) for f in os.listdir(M + "voices")}
np.savez(M + "voices_all.npz", **v); k = Kokoro(M + "kokoro-quantized.onnx", M + "voices_all.npz")
DEV = re.compile(r"[ऀ-ॿ]")
def runs(t):
    out, cur, cl = [], "", None
    for ch in t:
        l = "hi" if DEV.match(ch) else ("en" if ch.isalpha() else None)
        if l is None: cur += ch; continue
        cl = cl or l
        if l != cl: out.append((cl, cur)); cur, cl = "", l
        cur += ch
    if cur.strip(): out.append((cl or "en", cur))
    return out
TXT = "Hello friends, welcome to Hindi Commonsense. Today we learn auxiliary verbs. She is reading a book. इस वाक्य में, is, एक helping verb है।"
os.makedirs(ROOT + "/audio/voice_samples", exist_ok=True)
for name in v:
    ph = " ".join(k.tokenizer.phonemize(c, "hi" if l == "hi" else "en-us") for l, c in runs(TXT))
    a, sr = k.create(ph, voice=name, speed=0.9, is_phonemes=True); sf.write(f"{ROOT}/audio/voice_samples/{name}.wav", a, sr); print(name)
