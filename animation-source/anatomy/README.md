# Anatomy source retained for the JCVERSA banner

This folder contains the framework-free pieces of [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) used to generate the profile banner. The original MIT license and upstream skill instructions are included.

- `build.mjs`: adapted desk-computer geometry and SVG build, with JCVERSA branding and a short terminal typing cycle.
- `build-banner.mjs`: wraps the generated figure in the 1200×410 profile composition.
- `capture-loop.mjs`: records browser frames through Chrome DevTools Protocol.
- `kit/`, `scripts/`, `references/`: upstream geometry/runtime and craft guidance needed to rebuild it.
- `banner.html`: generated preview.

- `build-project-tree.mjs`: second scene — real GitHub avatar connected to seven projects in a branching graph.
- `project-tree.html`: generated HTML preview for the project tree.
- `jcversa-avatar.png`: public GitHub profile avatar used as the root identity node.
