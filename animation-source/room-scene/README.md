# JCVERSA neon bedroom scene

A custom ASCII animation for the JCVERSA GitHub profile, authored with [bas3line/ascii](https://github.com/bas3line/ascii).

## What appears

The scene is a wide view of a lived-in bedroom based on the supplied gaming-room reference: neon cove lighting, a night window, shelves and collectibles, wall posters, a bed, floor rug, plant, gaming desk, monitor, keyboard and PC tower. A generic back-facing hoodie silhouette represents JCVERSA without assuming facial or identifying features.

A small, original AI companion labelled CLAUDE floats beside the monitor. It appears during the work session, gives two short visual prompts, then checks the test/build state. It is a pre-scripted illustration, not connected to a live AI session.

## Motion timeline

| Time | Scene beat |
| --- | --- |
| 0–3 s | Room ambience and focus state |
| 3–10 s | Typing and live code updates |
| 8–18 s | Claude appears, floats and offers a refactoring suggestion |
| 18–25 s | Assistant check and test run |
| 25–28 s | Build-success state |
| 28–30 s | The UI settles back to its starting state |

Ambient lighting, dust motes, a turning PC fan, cursor movement, screen scan effects and the hologram run through the scene. The source is a 30-second, 96 × 28 character-grid piece. `bas3line/ascii` exports it as a self-contained animated SVG; the capture step produces the 864 × 504 GIF at 10 FPS for reliable GitHub README playback.

## Build

Node.js 24+, Google Chrome and FFmpeg are required. The package pins `ascii.rest@0.4.0` in `package.json` and `package-lock.json`.

```bash
npm ci
npm run render
npm run check
```

`build-room-scene.mjs` creates `../../jcv_room_scene.svg` from the `piece()` drawing callback and the package's `svg()` exporter. `capture-room-scene.mjs` opens that SVG in headless Chrome, explicitly opts into normal motion for capture, records 300 frames, and encodes `../../jcv_room_scene.gif` with FFmpeg. Captured PNG frames stay in `/tmp/jcv-room-scene-frames`.

The build checks that the first and last ASCII frames match, the middle frame differs and the SVG contains the exact 30-second CSS loop. The capture step checks that the browser is actually running the SVG animation before recording.

## License

`bas3line/ascii` is MIT-licensed. This scene's drawing code is project-specific. The Claude companion is an original, simple ASCII interpretation and does not use an official mascot asset.
