# Venus Short — actual Zach Three.js engine project

This is the real `skills/zach-d-films/engine` renderer with its `src/shots.js` replaced by seven original Venus explainer shots, source-checked narration in `audio/vo.wav`, and timed on-screen captions. It is not the vector fallback in `../venus-day-short.mp4`; that file is only a research/packaging demo. A manual GitHub Actions render is available via `.github/workflows/render-venus-zach.yml`; dispatch it on this branch and download the `venus-day-zach-threejs-short` artifact. Or render locally in the configured Codespace using the steps below.

## Render in the configured Codespace

From the repository root (`/workspaces/claude-animation-skills`), after the engine setup and Playwright Linux dependencies have completed:

```bash
ln -sfn "$PWD/kit/node_modules" "$PWD/samples/venus-zach-engine/node_modules"
cd samples/venus-zach-engine
GL=swiftshader node render.mjs stills 1.5,5.5,9.5,13.5,17.5,21,26 stills
```

Inspect the seven stills first. If they render cleanly, render the silent Three.js animation (CPU SwiftShader may take several minutes):

```bash
GL=swiftshader node render.mjs video silent.mp4 30
```

Mux the supplied narration and a quiet synthesized tone bed, then encode a vertical 1080×1920 H.264/AAC Short:

```bash
ffmpeg -y -i silent.mp4 -i audio/vo.wav \
  -f lavfi -i 'sine=frequency=110:sample_rate=44100:duration=28.4' \
  -filter_complex '[1:a]aformat=sample_rates=44100:channel_layouts=stereo[voice];[2:a]volume=0.035,afade=t=in:st=0:d=2,afade=t=out:st=25:d=3[bed];[voice][bed]amix=inputs=2:duration=first,loudnorm=I=-14:TP=-1.5[a]' \
  -map 0:v -map '[a]' -vf 'scale=1080:1920:flags=lanczos' \
  -c:v libx264 -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k \
  -shortest venus-day-zach.mp4
```

Check the finished output using `ffmpeg -i venus-day-zach.mp4` and decode it with `ffmpeg -v error -i venus-day-zach.mp4 -f null -`. Verify captions and voiceover timings against the actual audio; adjust the `CAPTIONS` cues in `src/shots.js` if needed. Output and stills remain in this sample project folder; do not overwrite the source engine.

## Research

The science claims and citations are in `../venus-day-research.md`; the story/script is in `../venus-day-short.md`. The narration distinguishes Venus's 243-day rotation period, 225-day orbital period, and approximately 117-day sunrise-to-sunrise solar day.
