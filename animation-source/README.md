# JCVERSA profile animation sources

The current profile banner is the animated ASCII wordmark `avatar_jcversa_ascii.svg`, with a dark-theme variant at `avatar_jcversa_ascii.dark.svg`.

## Current design

- The word `JCVERSA` is the only main visual subject.
- The ASCII lettering animates into view in turquoise.
- Both SVGs have transparent backgrounds so they blend into the GitHub README instead of showing a rectangular panel.
- The README selects the dark variant with `prefers-color-scheme: dark` and uses the standard variant as its fallback.
- The former laptop GIF and the later bedroom-scene animation are not used by the profile README.

## Reusable workflow and research

- Reusable skill: [`skills/github-profile-animation/SKILL.md`](../skills/github-profile-animation/SKILL.md).
- `bas3line/ascii` research: [`docs/research/bas3line-ascii-template-research.md`](../docs/research/bas3line-ascii-template-research.md).
- Earlier layout notes: [`docs/research/profile-banner-layout-postmortem.md`](../docs/research/profile-banner-layout-postmortem.md).

## Upstream

The animated SVG wordmark was generated using [bas3line/ascii](https://github.com/bas3line/ascii) and its banner template API. Both SVG files are self-contained and are embedded directly in the GitHub profile README.
