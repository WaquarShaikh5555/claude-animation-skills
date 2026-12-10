# Using these skills in Arena Agent Mode

This checkout is usable as a project-local skill library: ask the agent for an animation and it should consult the repository's `AGENTS.md`, select the matching `skills/<name>/SKILL.md`, and build in a task-specific workspace. No Claude Code plugin installation or `~/.claude/skills` symlinks are required for that workflow.

## Requirements

For the quick skills, rendering requires ffmpeg/ffprobe, Python 3.9+, Node.js/npm, HyperFrames (fetched by `npx`), GSAP, and three.js for the 3D skills. The first setup uses `bash kit/setup.sh`; it installs npm dependencies, a Playwright Chromium browser, and GSAP. It can download substantial assets and may need external network access. Review/approve that setup before running it in a constrained or shared environment.

The `stick-figure` and `zach-d-films` engines have additional Playwright/Chromium and project-specific requirements. Voice generation/alignment is optional and requires a separate Python 3.10–3.13 environment plus large models; do not install those unless requested. Their skill pages describe manual voiceover alternatives.

## Output and validation

Keep specs and generated work under an ignored task folder such as `.work/<task-name>/`. Quick builders produce an MP4 and a `.sheet.jpg` contact sheet; inspect the sheet and confirm output files exist before reporting completion. If setup or rendering is unavailable, report the missing dependency and deliver any completed source/spec without claiming a video was rendered.

`zach-3d-films` is an alternate name for `zach-d-films`, not a separate engine. `/zackdfilms` is the research-first YouTube Short workflow; it must browse and record primary sources before scripting, then produce a voiced, captioned vertical MP4. The researched Venus example is in `samples/venus-day-short.mp4`. The traditional `./install.sh` and Claude Code plugin instructions remain available for Claude Code users; they are not needed in Arena Agent Mode.
