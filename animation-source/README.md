# JCVERSA profile animation — laptop edition

The GitHub profile banner `avatar_flow.gif` is a custom animated, front-facing modern laptop. The laptop is the only subject; its screen types the exact profile copy `JCVERSA` and `BUILDING USEFUL SOFTWARE. SHIPPING IN PUBLIC.`

## Reusable workflow and research

- Reusable skill: [`skills/github-profile-animation/SKILL.md`](../skills/github-profile-animation/SKILL.md) — workflow, validation checklist, and anti-patterns for future profile animations.
- bas3line/ascii research: [`docs/research/bas3line-ascii-template-research.md`](../docs/research/bas3line-ascii-template-research.md) — upstream template findings and what was applied to the JCVERSA banner.
- Layout postmortem: [`docs/research/profile-banner-layout-postmortem.md`](../docs/research/profile-banner-layout-postmortem.md) — why the first layout failed and how to prevent recurrence.

## What it is

A modern laptop seen directly from the front, centred and filling the banner. The keyboard is fully visible beneath the screen: individual letter keys, a space bar and modifier keys light up and depress in sync with the characters appearing on screen. The screen types `JCVERSA`, then `BUILDING USEFUL SOFTWARE. SHIPPING IN PUBLIC.` A restrained teal glow, metallic chassis, camera, trackpad and subtle screen texture complete the hardware.

## How it is built

- `anatomy/build-laptop.mjs` writes the standalone HTML/CSS/JavaScript scene.
- The typewriter loop progressively reveals the exact profile text while matching keyboard keys illuminate and press down, including the space bar and backspace during the reset.
- `anatomy/capture-laptop.mjs` captures the 900×308 scene in headless Chrome at 15 FPS.
- FFmpeg converts the frames to an optimized looping GIF.

## Rebuild

Requirements: Node.js, Chrome/Chromium, Python 3 and FFmpeg.

```bash
node animation-source/anatomy/build-laptop.mjs
python3 -m http.server 8091 --directory animation-source/anatomy
node animation-source/anatomy/capture-laptop.mjs http://127.0.0.1:8091/laptop-banner.html anatomy-renders/laptop-frames 8
ffmpeg -y -framerate 15 -i anatomy-renders/laptop-frames/frame-%04d.png \
  -vf "fps=15,scale=900:308:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 avatar_flow.gif
```

## Upstream and license

The current laptop banner is a standalone HTML/CSS/JavaScript composition and does not use the previous isometric Anatomy scene. The Anatomy source, license and references remain in this folder as retained project history; they are not part of the current laptop render.
