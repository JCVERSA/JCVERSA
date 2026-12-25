---
name: github-profile-animation
description: Build and validate polished animated visuals for GitHub profile READMEs, especially SVG/CSS banners and looping GIFs. Use this skill when creating, revising, or debugging profile animations.
---

# GitHub Profile Animation Skill

## Goal

Create a deliberate, readable, reliable animation that renders correctly inside a GitHub profile README. Prefer a small, proven composition over a complex scene that has not been validated.

## Start with the actual display constraints

- GitHub README content is rendered as Markdown/HTML with a restricted feature set. Do not rely on JavaScript executing inside the README.
- For animated vector banners, use SVG with CSS animation where supported; keep the SVG self-contained and avoid external runtime dependencies.
- Prefer a `<picture>` element with separate light- and dark-theme SVGs, selected using `prefers-color-scheme`.
- Always provide meaningful `alt` text.
- Respect `prefers-reduced-motion`: provide a reduced-motion rule that stops or greatly reduces nonessential animation.
- Keep important text legible at the actual rendered README width, not just in a large local preview.

## Preferred workflow

1. **Inspect before editing.** Read the current README, existing asset names, dimensions, source scripts, licenses, and git status. Preserve unrelated working assets.
2. **Choose the right upstream abstraction.** For a typographic logo or short title, use bas3line/ascii's documented `bannerSvg()` helper. For an original multi-object scene, create a custom `piece()` with `ascii.rest/kit` drawing primitives, then export it with `svg()` from `ascii.rest/svg`. Do not force a full room or character scene into a wordmark banner.
3. **Keep hierarchy simple.** One primary title, one short supporting line, and restrained motion. Avoid packing many labels, nodes, and decorative elements into the same narrow banner.
4. **Separate themes.** Generate a light and dark variant from the same composition and content. Change only palette/contrast unless the design requires otherwise.
5. **Generate deterministically.** Keep a reproducible source script and document the exact command, dependencies, and output paths. Do not manually patch generated SVG unless that patch is represented in the source generator.
6. **Validate structure.** Parse every SVG as XML; verify its viewBox, dimensions, referenced assets, animation elements, and output size.
7. **Validate appearance.** Render each theme with headless Chrome at a realistic README viewport. Inspect the resulting screenshots for clipping, overlap, contrast, text size, alignment, and unintended empty space.
8. **Validate motion.** Check that the animation has a coherent rhythm and a clean loop. Avoid abrupt jumps at the loop boundary, excessive flashing, and movement that competes with the title.
9. **Validate README integration.** Confirm the `<picture>` sources point to the exact committed files and that alt text is present. Preview both theme variants independently.
10. **Finish cleanly.** Run the smallest relevant checks, inspect `git diff`, confirm no unrelated assets changed, then commit and push only when the result is complete and verified.

## Anti-patterns to avoid

- Do not build a dense ASCII scene by manually placing many text blocks and connectors without a measured layout system.
- Do not trust source code or an SVG being syntactically valid as proof that it looks correct.
- Do not validate only one theme or only one viewport.
- Do not use an oversized, complex scene when a title banner communicates the identity more clearly.
- Do not replace existing animations or delete source assets unless explicitly requested.
- Do not claim that visual elements, nodes, or labels are present unless they appear in the final rendered asset.
- Do not commit temporary screenshots, frame dumps, caches, or generated test artifacts unless they are intended deliverables.

## bas3line/ascii notes

- Upstream: https://github.com/bas3line/ascii
- Documentation: https://ascii.rest/
- `bannerSvg()` is intended for typographic banners with optional artwork and a tagline.
- For custom scenes, use `piece()` and primitives from `ascii.rest/kit`, then `svg()` from `ascii.rest/svg` to write a self-contained animated SVG.
- For scene SVGs, keep the room/background as part of the composition, label the image accessibly, and include a reduced-motion fallback. A theme-aware `<picture>` is still appropriate for separate light and dark assets.
- Keep the generated SVG self-contained and test it in a browser; README rendering behavior is not fully represented by inspecting the source alone.

## Required completion report

Report:
- which assets and source files changed;
- which themes and viewport(s) were rendered and inspected;
- which structural and visual checks passed;
- any known limitation;
- commit hash and push status, if a commit was requested and completed.
