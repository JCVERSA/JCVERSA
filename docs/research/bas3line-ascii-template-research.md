# Research notes: bas3line/ascii for GitHub profile banners

**Research target:** https://github.com/bas3line/ascii  
**Documentation site:** https://ascii.rest/  
**Applied to:** JCVERSA profile README banner  
**Outcome:** use the upstream banner template instead of the first hand-composed ASCII layout.

## Sources consulted

1. Repository and README: https://github.com/bas3line/ascii
2. SVG documentation: https://ascii.rest/docs/svg (upstream documentation section; see repository documentation if the site route changes)
3. Banner documentation: https://ascii.rest/docs/banner (upstream documentation section; see repository documentation if the site route changes)
4. Examples and API references linked from the repository: https://github.com/bas3line/ascii/tree/main/examples

The repository README and SVG/banner documentation were consulted during the implementation. These notes summarize the practical findings relevant to this profile README, rather than reproducing the upstream documentation.

## Findings

### 1. The banner helper is the right abstraction

The project exposes `bannerSvg()` as a helper for creating animated SVG banners. It provides a template-driven way to combine a title, tagline, artwork/background, and styling. This is a better starting point than manually positioning numerous ASCII fragments in a narrow banner.

**Practical consequence:** start from the documented template and customize its supported options. Avoid rebuilding its layout engine with manually calculated coordinates unless a truly custom composition is required.

### 2. GitHub README animations should be self-contained

A GitHub README is not a general-purpose web application. Do not depend on JavaScript executing inside the README. The robust approach for this use case is a self-contained SVG whose animation is expressed in SVG/CSS.

**Practical consequence:** generate the SVG ahead of time, commit the generated asset, and reference it from Markdown. Do not expect a README to run a Node script or client-side application.

### 3. Light and dark themes need explicit treatment

The README can use HTML `<picture>` with a `prefers-color-scheme: dark` source and a light fallback. This avoids forcing a single palette on every GitHub user.

**Pattern used:**

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./banner.dark.svg">
  <img src="./banner.svg" width="100%" alt="Accessible description of the banner">
</picture>
```

**Practical consequence:** generate both variants from one source configuration so their layout, text, timing, and hierarchy remain consistent. Change palette and contrast between themes, not the whole composition.

### 4. Motion should support the message

A banner is small and often viewed while scrolling. The title must remain the strongest visual element. The animation should be restrained, loop smoothly, and not make the supporting text hard to read.

**Practical consequence:** use slow, subtle motion; avoid excessive simultaneous effects. Add a reduced-motion fallback where possible.

## What was applied to JCVERSA

The first custom composition used many individually positioned ASCII elements and suffered from overlap/layout errors. It was replaced with a simpler upstream-template-based typographic banner:

- Main title: `JCVERSA`.
- Supporting line: `NV / NEBULA CRAFT / DOTN-MAILS / OPEN SOURCE`.
- A dark midnight-teal theme and a light pale-teal theme.
- Turquoise title lettering, restrained styling, and slow motion.
- Two generated SVG assets, selected by `prefers-color-scheme` in the profile README.

The final banner deliberately prioritizes legibility and layout stability over the earlier, more elaborate network-scene concept. The project names are communicated in the tagline; the final banner is not a seven-node animated network.

## Validation performed

- Both generated SVG files parsed as valid XML.
- Both variants used the same viewBox and dimensions: `0 0 1026 263`.
- Both variants were rendered with headless Chrome at a desktop banner viewport.
- Screenshot outputs were checked for successful rendering and non-empty output.
- README integration was updated to use a `<picture>` block with a dark-mode source and light fallback.
- The published README and both SVG assets were checked on GitHub using cache-busted raw URLs after the push.

## Lessons for future work

1. Choose a template before inventing a composition.
2. Keep one clear focal point and a short supporting line.
3. Generate light and dark themes together.
4. Treat XML validity and visual correctness as separate checks.
5. Render every theme in a real browser before committing.
6. Verify the actual README references and the published assets after pushing.
7. When a detailed concept repeatedly creates layout errors, simplify it rather than layering more manual fixes onto it.

## Related implementation

See [the GitHub profile animation skill](../../skills/github-profile-animation/SKILL.md) for the reusable workflow and anti-pattern checklist.
