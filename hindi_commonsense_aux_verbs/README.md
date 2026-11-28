# Hindi Commonsense — "Auxiliary Verbs: Why They Matter" (production project)

**Final video:** `output/Auxiliary_Verbs_Importance_Hindi_Commonsense_1080p.mp4` — 11:10, 1920×1080, 30 fps, H.264 + AAC 48 kHz (−15 LUFS, −2 dBTP).

## What is in this folder
| Path | Contents |
|---|---|
| `script/lesson_script.py` | **Master script** (narration, subtitles, Hindi meanings) — edit this to change the lesson |
| `script/lesson_script_scene_by_scene.md` | Readable scene-by-scene script with timings + visual direction |
| `script/timeline_with_timings.json` | Every narration segment with start/end seconds |
| `subtitles/*.srt` | English subtitles (+ Hindi-meaning version) for YouTube upload |
| `youtube/…metadata….md`, `youtube/chapters.txt` | Title, SEO description, tags, chapters, pinned comment, thumbnail concept |
| `thumbnail/thumbnail.png` (+ `.html`) | 1280×720 thumbnail draft |
| `audio/` | Narration, music bed, final mix (m4a), SFX wavs, voice samples of all narrators |
| `web/` | The animation engine + scenes (HTML/CSS/GSAP) — every frame is rendered from here |
| `fonts/` | Poppins, Noto Sans Devanagari, Caveat (OFL licensed) |
| `tools/`, `build_*.py` | Pipeline scripts |
| `tts_models/` | Offline Kokoro-82M (Apache-2.0) + voice styles (local only, not in git) |

## Rebuild pipeline
```bash
pip install kokoro-onnx espeakng-loader soundfile numpy   # + npm i -g playwright (Chromium), ffmpeg on PATH
python3 build_voice.py [--narrator hf_alpha|hf_beta|hm_omega|hm_psi] [--speed 0.9]   # 1 narration + timeline
python3 tools/make_timeline_js.py                                                     # 2 timeline -> web
node tools/export_sfx.js && python3 build_audio.py                                    # 3 music, SFX, ducking, mix
node tools/render_frames.js 4 30                                                      # 4 frames -> build/chunks (parallel)
ffmpeg -f concat -safe 0 -i build/chunks/list.txt -i build/final_audio.wav -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 192k -af "loudnorm=I=-15:TP=-3:LRA=7" output/video.mp4          # 5 mux
python3 build_docs.py                                                                 # 6 SRT, script md, YouTube pack
```
Quick preview stills at any time: `node tools/qa_shots.js build/qa 12 95 310` .

## Notes / limitations (please read)
* **Narration is synthetic** (Kokoro-82M running offline). English is spoken with the Hindi-female voice style `hf_alpha` intended to give an Indian-accented delivery; Hindi lines use the same voice. I could not audition the audio in the build environment — **listen to `audio/voice_samples/*.wav`** and, if you prefer another voice (or your own recording), change `--narrator` and re-run steps 1–6 (only changed segments are re-synthesised). Hindi pronunciation of rare words may need a re-spelling in `lesson_script.py`.
* Music is a procedurally generated lo-fi bed (royalty-free, no third-party samples). Sound effects are synthesised.
* Fonts and icon set (Lucide, ISC) are open-licensed; emoji are Noto Color Emoji (Apache-2.0).
