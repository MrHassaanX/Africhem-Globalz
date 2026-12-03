# Supplied partner assets — 3 December 2026

Baseline: 45eee8d. Shared collection: lib/partners.ts. Both home and other-businesses render all ten partners, including Doric and RIC, without links. Stable partner IDs preserve review-panel slots across filename changes. No tools changes.

## Asset provenance and processing

Sources: C:/Users/khanz/OneDrive/Desktop. PNG processing used sharp extraction of the bounding rectangle of nonzero alpha pixels, followed by lossless PNG encoding. No resizing, background removal, recoloring, sharpening, or AI processing. Each output was compared against the equivalent original crop as raw RGBA: all nine are pixel-identical. Every PNG retains alpha range 0–255. Nirva SVG is byte-identical to supplied 8.svg.

| Source | Partner | Original | Delivered | Maximum CSS width |
| --- | --- | --- | --- | --- |
| 1.png | Kailaa | 636×318 | 361×218 | 190 |
| 2.png | 3M Chemicals Group | 575×575 | 326×236 | 132 |
| 3.png | Trade Line | 318×360 | 188×212 | 110 |
| 4.png | Amaz | 1562×714 | 1424×667 | 220 |
| 5.png | Energex | 741×626 | 720×599 | 146 |
| 6.png | Hasco Paints | 443×274 | 349×230 | 180 |
| 7.png | Al Madina | 696×218 | 694×218 | 220 |
| 8.svg | Nirva Energy | 523×136 SVG viewport | unchanged SVG | 220 |
| 10.png | Doric | 186×120 | 158×108 | 140 |
| 11.png | RIC | 881×687 | 812×458 | 150 |

Object-fit contain and the shared 96–120px height cap further constrain actual visible widths. PNGs and SVG are served directly with unoptimized to avoid lossy re-encoding and preserve original colors/transparency. Existing WebP files remain available for historical references but are not collection defaults.

## Theme and asset limitations

No supplied official dark variants. Logos retain original fills; there are no inversion/brightness filters, drop shadows, outlines, white cards, or substitute backgrounds. Visible partner names inherit theme text color and identify every partner in either theme; adjacent logo images have empty alt text to avoid duplicate announcements.

Official dark-background artwork is needed particularly for Kailaa lettering, 3M gray lettering, Amaz black company lines, Hasco dark lettering/tagline, and RIC's black registered mark. Blue details on Trade Line, Energex and Doric, and small green Al Madina lettering also warrant official dark variants if central rendered review finds inadequate contrast. Captions are a fallback for readable identification, not a claim that every original logo pixel has sufficient contrast in dark mode.

Request a higher-resolution transparent official Doric source (current 158px crop at max 140 CSS px, approximately 1.1×). Trade Line is 188px at max 110 CSS px (approximately 1.7×); avoid increasing either. Al Madina's supplied composition includes a long red swoosh and small wordmark: internal spacing was retained because it is genuine artwork, not transparent outer padding.

## Verification and handoff

Passed: npm run lint, npx tsc --noEmit, git diff --check; raw crop equality and alpha checks for all PNGs; byte equality for SVG. Shared collection and slots include ten unique IDs and ten existing assets. Partner markup remains noninteractive.

Own next build was interrupted on coordinator request to release the build lock; no successful build claimed. Coordinator owns final unified build and rendered light/dark, responsive, and theme-switch QA. Browser CLI launch failed; fallback browser launched but development server 3100 refused connections. No updated rendered screenshots are claimed. Coordinator has baseline light/dark screenshots and server 3193. Final dark-mode appearance remains a required central review.

Revert the isolated partner commit using git revert <partner-commit>, coordinating with later edits to shared image slots. No main merge, branch switch, push or deployment performed.
