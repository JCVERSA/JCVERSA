# Research notes: bas3line/ascii for the JCVERSA room animation

**Upstream:** https://github.com/bas3line/ascii
**Documentation:** https://ascii.rest/docs/
**Package:** `ascii.rest@0.4.0`
**Outputs:** `jcv_room_scene.svg` (vector source) and `jcv_room_scene.gif` (GitHub display)

## API choice

The upstream library provides two different approaches that suit different jobs:

- `bannerSvg()` is for a typographic banner with optional art, background and tagline.
- `piece()` from `ascii.rest/kit` defines a custom frame-by-frame ASCII composition. `svg()` from `ascii.rest/svg` then exports that piece as a self-contained animated SVG.

The bedroom is a full scene rather than a text banner, so the implementation uses the second approach. It draws on a fixed character grid with the kit's `Surface`, `rect`, `line` and `circle` primitives, then writes the animation as an SVG.

## Scene design

The composition follows the supplied gaming-bedroom reference: night window, neon ceiling strips, shelves, posters, bed, rug, plant, desk, monitor, keyboard, chair and PC tower. JCVERSA is represented from behind at the desk. A small, original Claude-labelled AI companion appears as a floating holographic helper beside the monitor.

The scene is scripted, not connected to a live assistant. Its 30-second sequence shows typing, a guidance prompt, a code review, tests and a build-success beat. Lighting pulses, dust motes, a turning fan, cursor activity and scan effects provide motion between those story beats.

## GitHub delivery format

The `bas3line/ascii` SVG is retained as the vector source. For the README display, the build also captures that same SVG in headless Chrome and encodes the resulting 300 frames as a 10 FPS GIF. This avoids relying on CSS-animation playback in every SVG image-rendering context, while the artwork and timing still originate from the upstream ASCII piece and SVG exporter.

The SVG source has a `prefers-reduced-motion` fallback. The README embeds the GIF so the 30-second sequence visibly plays in GitHub's standard image display.

## Validation

The build script checks that:

1. the frame at 0 seconds and the frame at 30 seconds are identical;
2. the frame at 12 seconds differs from the opening frame;
3. the generated SVG contains a 30-second CSS loop.

The capture script checks that the browser has `prefers-reduced-motion: no-preference` and that SVG animations are running before it records 300 frames. The GIF is checked for 300 frames and a total duration of 30 seconds. XML parsing and browser previews are part of the final review.

## Sources

- Repository and API overview: https://github.com/bas3line/ascii
- SVG export and README FAQ: https://ascii.rest/docs/faq/
- SVG exporter documentation: https://ascii.rest/docs/svg/
