# Postmortem: profile banner layout errors and correction

## Problem

The initial custom ASCII banner was assembled from many individually positioned text and decorative elements. The composition looked plausible in source form but produced visual collisions and inconsistent spacing when rendered.

## Root causes

- Too many independently positioned elements in a short, wide canvas.
- Layout decisions were made from source coordinates rather than from repeated browser previews.
- Decorative content competed with the main identity/title.
- Fixing individual overlaps risked creating new alignment problems elsewhere.

## Corrective decision

Replace the fragile hand-composed scene with the documented `bannerSvg()` template from bas3line/ascii. Reduce the content to one title and one supporting line. Generate matching light and dark variants from the same composition.

## Verification standard going forward

A banner is not complete merely because its SVG parses. Before accepting it:

- render light and dark variants in headless Chrome;
- inspect the screenshots at realistic README dimensions;
- check title/tagline hierarchy, clipping, overlap, contrast, and spacing;
- confirm reduced-motion handling and loop quality;
- verify the README's actual image references;
- inspect the final Git diff before committing.

## Result

The replacement banner is structurally valid, rendered successfully in both themes, and published. The design intentionally trades the previous complex network-scene concept for a more stable, readable typographic banner.
