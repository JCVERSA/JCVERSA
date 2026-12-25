# JCVERSA profile animation — Anatomy edition

The GitHub profile banner `avatar_flow.gif` is now built with **Anatomy**, replacing the previous Manim scene.

## Reusable workflow and research

- Reusable skill: [`skills/github-profile-animation/SKILL.md`](../skills/github-profile-animation/SKILL.md) — workflow, validation checklist, and anti-patterns for future profile animations.
- bas3line/ascii research: [`docs/research/bas3line-ascii-template-research.md`](../docs/research/bas3line-ascii-template-research.md) — upstream template findings and what was applied to the JCVERSA banner.
- Layout postmortem: [`docs/research/profile-banner-layout-postmortem.md`](../docs/research/profile-banner-layout-postmortem.md) — why the first layout failed and how to prevent recurrence.

## What it is

A detailed isometric developer workstation: CRT computer, 58-key keyboard, speaker grille, vents, rocker power switch, and coiled cable. The screen types `ship --with-purpose`; the keycaps depress as characters are entered. The terminal cursor blinks independently.

## How it is built

The source follows Anatomy’s framework-free SVG workflow:

1. Build physical solids with the isometric kit (`slabOf`, `cylinder`, `solidSvg`, `lineSvg`).
2. Fit the camera to the object with `fitProjection` and project parts into SVG.
3. Keep the illustration static and move only the SVG parts that change.
4. Drive typing, key travel, and CRT state with a small `requestAnimationFrame` loop and eased state updates.
5. Render the HTML in headless Chrome and encode a compact looping GIF with FFmpeg.

## Rebuild

Requirements: Node.js 20.10+, Chrome/Chromium, and FFmpeg. The SVG kit itself uses only Node built-ins.

```bash
node animation-source/anatomy/build-banner.mjs
node animation-source/anatomy/capture-loop.mjs http://127.0.0.1:8091/banner.html anatomy-renders/frames 4.533333
ffmpeg -y -framerate 15 -i anatomy-renders/frames/frame-%04d.png \
  -vf "fps=15,scale=900:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=80:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 avatar_flow.gif
```

Serve `animation-source/anatomy/` on port 8091 before running the capture command (for example, `python3 -m http.server 8091 --directory animation-source/anatomy`).

## Upstream and license

The isometric SVG kit, craft workflow, and adapted desk-computer example are from [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy), upstream revision `1482e8469b0a9e0d8cc18ea2740a01423d29ae80`. Anatomy is MIT-licensed; its original `LICENSE`, `SKILL.md`, required kit files, inline runtime, and relevant craft/motion references are retained in this folder. The banner composition, profile copy, JCVERSA terminal text, and GIF capture pipeline are project adaptations.


## Second animation: connected project tree

`avatar_infrastructure.gif` is the second Anatomy-built scene, kept alongside the workstation banner. It uses the real public GitHub profile avatar as the root node, then branches into seven actual repositories: Nebula-P, ncrafto, NV, SwiftSlate, Aternos Bot, Ssh.jc and Noteflow. Animated pulses travel down the connections to give the project ecosystem a living family-tree / connect-UI feel.

- Source: `animation-source/anatomy/build-project-tree.mjs`
- Generated HTML: `animation-source/anatomy/project-tree.html`
- Output: `avatar_infrastructure.gif` (900×308, 75 frames)
- Motion timing: 5.0-second visual cycle captured through the full cycle boundary to keep the loop seam subtle.

Rebuild the second scene with:

```bash
node animation-source/anatomy/build-project-tree.mjs
node animation-source/anatomy/capture-loop.mjs http://127.0.0.1:8094/project-tree.html anatomy-tree-renders/frames 5
ffmpeg -y -framerate 15 -i anatomy-tree-renders/frames/frame-%04d.png \
  -vf "fps=15,scale=900:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=80:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 avatar_infrastructure.gif
```
