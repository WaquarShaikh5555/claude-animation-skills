# Animation skills in Arena Agent Mode

This repository contains animation workflows under `skills/`. These instructions are the repository's cross-agent contract: read them at the start of every task, regardless of which coding agent or interface opened the checkout. When a user asks for an animation, identify the closest matching skill from the catalog below, read that skill's complete `SKILL.md`, and follow its creative direction and build steps. These are repository instructions; do not rely on Claude Code slash-command discovery or `~/.claude/skills` symlinks.

## Cross-agent working contract

- Start by checking the current branch, working-tree changes, and relevant project instructions. Preserve user changes; do not switch branches. Never overwrite example/source projects to produce an output.
- For factual or time-sensitive creative work, research with the web tools available in the current agent, prefer primary sources, and keep a claim-to-source trail in the deliverable. The `/zackdfilms` skill specifically requires web research for every factual topic before scripting; if browsing is unavailable, say so and do not present unverified facts as researched.
- Before invoking setup or adding dependencies, inspect the setup steps, external downloads, disk/network effects, and ask the user when installation or large downloads need approval. Do not expose secrets or include user/private data in network requests.
- Run the most relevant available tests and inspect generated artifacts. State what was tested, what was blocked, and what remains unverified. Never claim a successful render, upload, deploy, or push without checking the resulting file/status.
- For generated media, create a real playable file in a stable repository path when requested; present that file directly, and use a GitHub link only after it is actually pushed to the current branch. Keep large outputs out of Git unless requested or covered by the repository's conventions.
- Summarize changed paths, test results, and exact artifact links at the end. Do not make a commit or push unless requested by the user.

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
- `skills/zackdfilms/SKILL.md` — research-first YouTube Shorts workflow; always browse, document sources, and deliver the complete vertical video. Reuses the `zach-d-films` renderer.
- `skills/zach-3d-films/SKILL.md` — alias; follow `skills/zach-d-films/SKILL.md` (same engine, not an additional renderer).

## Repository paths and execution

The repository root is the directory containing this file. Resolve skill and kit paths from that root, not from the caller's current directory. For a skill named `<skill>`, set `SKILL_DIR="$REPO_ROOT/skills/<skill>"`; the shared kit is `$REPO_ROOT/kit`. When the user's request names a specific skill, use that skill. Otherwise choose the closest fit and ask a concise clarifying question when the subject or data needed by the chosen skill is missing. Do not invent factual data for graphs or factual explainer scripts.

The eight quick skills build from a JSON spec and invoke `python3 "$SKILL_DIR/build.py" <spec.json>`. Follow the selected skill's spec and validation guidance. Keep task specs, temporary render work, and deliverables in a task-specific directory under the repository's ignored `.work/` directory (or another user-approved workspace path); do not overwrite source templates or example projects. The builder places its `.work` render folder beside the spec, so keeping the spec in the ignored task folder also contains temporary files. Give the output a descriptive name and report both the MP4 and contact-sheet paths when they exist. A `--snap` run produces preview frames rather than a finished video.

The `stick-figure` and `zach-d-films` skills are multi-step creative workflows, not one-shot spec builders. Read the full skill instructions, copy the example engine to a new task folder, and work there. The optional voice/model setup is large; do not start it without user consent. Never expose or put API keys in files or command output. A `zach-3d-films` request delegates to `zach-d-films`.

## Preflight and environment limits

Before rendering, check whether `ffmpeg`, `ffprobe`, `python3`, `node`, `npm`, and the skill's required local assets are available. For a quick skill, GSAP must exist at `kit/vendor/gsap.min.js`; 3D quick skills also need `kit/node_modules/three`. Engine skills need their documented Playwright/Chromium and three.js assets; the voice features additionally need the optional Python environment and models. The setup script is `kit/setup.sh` (Windows-specific instructions are in the relevant skill and `kit/setup.ps1`). It installs dependencies and downloads browser/assets; it is not a harmless per-render step. Explain missing prerequisites and ask before installing/downloading them.

This repository has no checked-in `node_modules`, GSAP vendor file, browser, voice models, or Python virtual environment. Setup fetches dependencies from external hosts, and may fail if network access or browser installation is restricted. Do not claim a render succeeded unless the output file exists and basic checks pass. If rendering is blocked, still provide the completed spec/project and state exactly which prerequisite prevented rendering. Do not use a local web server to imply a browser preview is available to the user's browser; provide the generated files through the workspace instead.
