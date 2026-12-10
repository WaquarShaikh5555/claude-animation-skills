---
name: zackdfilms
description: Research-first, end-to-end YouTube Shorts workflow for punchy 9:16 animated explainers on any topic. Always browse for current, reputable sources before writing factual claims; turn the researched idea into a sourced script, shot plan, narration, captions, finished vertical video, and source notes. Use for /zackdfilms or requests for a researched Zack D. Films-style explainer short.
---

# /zackdfilms — research-first YouTube Short

Create a complete, publication-ready vertical explainer—not just a script or storyboard. The visual language may be inspired by fast, high-clarity animated explainers, but do not copy a creator's exact characters, branding, watermark, or signature assets. Use original scenes and props. Target 25–45 seconds, 9:16, 1080×1920, H.264 MP4, 30 fps, with narration, burned-in captions, and a balanced original/cleared sound bed.

## Required behavior

1. **Always use the web for factual topics.** Search before scripting, even when the fact seems familiar. Prefer primary sources (research papers, official agencies, original datasets); corroborate central claims with a second reputable source when practical. Open the sources, record exact URLs, publication/update dates, and the specific claim each supports. For current or disputed subjects, seek the latest source and disclose uncertainty. Never invent citations, quote text you have not checked, or turn estimates into exact facts.
2. **Pick a clear angle.** Make one question or surprising fact the spine of the Short. If the user says “any topic,” choose a compelling, well-sourced one and tell them the topic before writing/rendering. Do not stall for topic confirmation unless the request implies a sensitive, personal, medical, legal, or otherwise high-stakes claim.
3. **Write to time.** Aim for 65–100 spoken words at a natural pace. Structure: visual hook (0–3s), context, mechanism or contrast, twist/payoff, concise ending. Every factual sentence must map to a source in `research.md`. Add source links in the handoff/description—not tiny unreadable credits in the frame.
4. **Build a shot list** with timings, visual action, camera, and exact on-screen copy. Start on motion; change the visual at least every 2–4 seconds; reserve the safe middle of the frame for essential text; keep captions short, legible, and synchronized to narration. Avoid unsupported visual metaphors that could be mistaken for documentary evidence.
5. **Narration and audio.** Use a voice the user has selected, a user-provided take, or a configured local TTS. Do not silently make a paid API call or use a voice clone. Align/edit captions to the actual voice timing. Mix speech clearly above music/effects; use only audio with appropriate rights.
6. **Render and inspect.** Prefer the repository's `skills/zach-d-films/engine` as the established Three.js renderer when its dependencies are available. Follow that skill's setup, project-copy, narration, caption, still-review, and final-encode steps. Do not modify the example engine in place. If its renderer is unavailable, report the blocker; a clearly labeled fallback render is acceptable only if it still produces a real video with the promised dimensions, narration, captions, and sound.
7. **Check the deliverable.** Verify MP4 exists; use ffprobe/ffmpeg to check duration, 1080×1920 dimensions, 30 fps, H.264, and audio stream; decode the full file; inspect a contact sheet and listen/check the narration-to-caption alignment. Fix obvious clipping, unreadable text, black frames, missing audio, and factual mismatch before handoff. Do not say “complete” if checks were skipped.
8. **Package sources.** Save `research.md` (claim-to-source notes), `script.md` (voiceover and caption/shot timing), and the final MP4 together under `samples/` for an approved reusable example or a task-specific ignored folder for ordinary work. Include concise source links in the YouTube description draft. Treat generated media as a deliverable and keep it in the current repo branch when the user asks to store it there; never claim a GitHub upload until the change is pushed.

## Production using the established 3D engine

Set `REPO_ROOT` to the repository containing `AGENTS.md`, then:

```bash
SKILL_DIR="$REPO_ROOT/skills/zach-d-films"
KIT="$REPO_ROOT/kit"
```

Read `skills/zach-d-films/SKILL.md` completely. It documents the 3D scene API, render commands, captions, sound, and quality checks. Use a fresh task project copied from `skills/zach-d-films/engine`; do not overwrite the source example. The new `/zackdfilms` workflow adds required topic research and claim tracking to that renderer's full workflow. If dependencies or a usable browser/GPU are absent, do not imply the normal engine rendered successfully.

## Research-pipeline demo (not an engine demo)

`samples/venus-day-short.md` is the researched script; `samples/venus-day-research.md` is the source trail; `samples/venus-day-short.mp4` is a voiceover-and-captioned vector fallback. It was created because this Agent Mode sandbox could not start the repository's Chromium/Three.js renderer. **It does not demonstrate the visual capability of `skills/zach-d-films/engine` and must not be presented as a render from that engine.** For an actual Zack-style output, run the copied Three.js project using the established engine steps above in an environment with its dependencies.

The topic is Venus's sidereal rotation period (about 243 Earth days), which exceeds its orbital period (about 225 Earth days), while a solar day is about 117 Earth days and the Sun rises in the west. Keep these definitions precise.
