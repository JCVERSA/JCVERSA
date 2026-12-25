# JCVERSA profile animation

The profile banner is authored with **Manim Community Edition** (tested with v0.22.1).

## Scene structure

- `JCVERSAProfile.construct()` builds the full composition.
- The left column uses `Text` objects aligned to a shared x-coordinate.
- The terminal is a `RoundedRectangle` with a single command `Text` and a blinking cursor updater.
- The right emblem uses two `Ellipse` objects and one `Circle`.
- A `ValueTracker` drives one satellite around an invisible ellipse with `point_from_proportion()`.
- The motion is linear over six seconds, so the satellite returns to its starting phase at the loop boundary. The cursor blink and center halo also complete whole cycles.

## Render

From the repository root, with Manim and FFmpeg installed:

```bash
manim -ql --disable_caching --resolution 1200,410 --fps 30 --media_dir /tmp/jcversa-manim animation-source/profile.py JCVERSAProfile
```

Convert the MP4 to the optimized GitHub GIF:

```bash
ffmpeg -i /tmp/jcversa-manim/videos/profile/410p30/JCVERSAProfile.mp4 \
  -vf "fps=20,scale=900:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3" \
  -loop 0 avatar_flow.gif
```

The published README asset is `avatar_flow.gif`. The Python scene is kept here as the editable source.
