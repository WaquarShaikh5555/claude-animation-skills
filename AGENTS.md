# Animation skills in Arena Agent Mode

This repository contains eleven animation workflows under `skills/`. When a user asks for an animation, identify the closest matching skill from the catalog below, read that skill's complete `SKILL.md`, and follow its creative direction and build steps. These are repository instructions; do not rely on Claude Code slash-command discovery or `~/.claude/skills` symlinks.

## Skill catalog

- `skills/graph/SKILL.md` — animated data and line graphs.
- `skills/map-route/SKILL.md` — 3D route/journey animation.
- `skills/breakdown/SKILL.md` — exploded-view product animation.
- `skills/minimalistic-graphics/SKILL.md` — minimalist step/dot line art.
- `skills/dan-koe/SKILL.md` — branching-tree line art.
- `skills/kurzgesagt/SKILL.md` — flat-vector space/science animation.
- `skills/low-poly/SKILL.md` — retro low-poly 3D animation.
- `skills/minecraft/SKILL.md` — voxel/block-by-block animation.
- `skills/stick-figure/SKILL.md` — long-form stick-figure explainer engine.
- `skills/zach-d-films/SKILL.md` — long-form 3D cartoon explainer engine.
- `skills/zach-3d-films/SKILL.md` — alias; follow `skills/zach-d-films/SKILL.md` (same engine, not an additional renderer).

## Repository paths and execution

The repository root is the directory containing this file. Resolve skill and kit paths from that root, not from the caller's current directory. For a skill named `<skill>`, set `SKILL_DIR="$REPO_ROOT/skills/<skill>"`; the shared kit is `$REPO_ROOT/kit`. When the user's request names a specific skill, use that skill. Otherwise choose the closest fit and ask a concise clarifying question when the subject or data needed by the chosen skill is missing. Do not invent factual data for graphs or factual explainer scripts.

The eight quick skills build from a JSON spec and invoke `python3 "$SKILL_DIR/build.py" <spec.json>`. Follow the selected skill's spec and validation guidance. Keep task specs, temporary render work, and deliverables in a task-specific directory under the repository's ignored `.work/` directory (or another user-approved workspace path); do not overwrite source templates or example projects. The builder places its `.work` render folder beside the spec, so keeping the spec in the ignored task folder also contains temporary files. Give the output a descriptive name and report both the MP4 and contact-sheet paths when they exist. A `--snap` run produces preview frames rather than a finished video.

The `stick-figure` and `zach-d-films` skills are multi-step creative workflows, not one-shot spec builders. Read the full skill instructions, copy the example engine to a new task folder, and work there. The optional voice/model setup is large; do not start it without user consent. Never expose or put API keys in files or command output. A `zach-3d-films` request delegates to `zach-d-films`.

## Preflight and environment limits

Before rendering, check whether `ffmpeg`, `ffprobe`, `python3`, `node`, `npm`, and the skill's required local assets are available. For a quick skill, GSAP must exist at `kit/vendor/gsap.min.js`; 3D quick skills also need `kit/node_modules/three`. Engine skills need their documented Playwright/Chromium and three.js assets; the voice features additionally need the optional Python environment and models. The setup script is `kit/setup.sh` (Windows-specific instructions are in the relevant skill and `kit/setup.ps1`). It installs dependencies and downloads browser/assets; it is not a harmless per-render step. Explain missing prerequisites and ask before installing/downloading them.

This repository has no checked-in `node_modules`, GSAP vendor file, browser, voice models, or Python virtual environment. Setup fetches dependencies from external hosts, and may fail if network access or browser installation is restricted. Do not claim a render succeeded unless the output file exists and basic checks pass. If rendering is blocked, still provide the completed spec/project and state exactly which prerequisite prevented rendering. Do not use a local web server to imply a browser preview is available to the user's browser; provide the generated files through the workspace instead.
