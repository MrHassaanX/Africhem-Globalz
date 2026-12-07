# Image quality and video integration — 3 December 2026

Historical audit: the branded `public/operations/*.webp` paths below describe the assets delivered at that time. They were subsequently replaced by the cleaned versions documented in `docs/image-branding-edits-2026-12-03.md` and removed from the working tree; Git history retains the originals.

## Scope and baseline

Baseline: `45eee8de947c75ed2d0941e269e5b5c81dbffa7b`, current branch `refinement/client-feedback-dec03`. Read the complete attached client brief and installed Next 16.3.7 image guide before implementation. No branch switch, push, production deployment, partner-page edit or Global Reach edit in this scope. Concurrent integration changes are excluded from this commit.

## Selected video still

- Original: `C:\Users\khanz\OneDrive\Desktop\Nirva-Energy_preview_02.mp4` (119,980,726 bytes).
- SHA-256: `E52BE645CEDD553E75FF2CDB9A1738FED48F259DAD0C02C000B4566903002680`.
- FFmpeg reports H.264, 1920 × 1080, square pixels, progressive, 60 fps, 24.67 seconds, approximately 38.6 Mb/s video bitrate. It is HD, not 4K.
- Reviewed a contact sheet sampled once per second across the clip, then inspected the selected frame at full resolution. Ship approaches, terminal aerials, tanker loading, handling and sample-taking appear in the clip. Rejected dark loading-bay scenes, transition boundaries and less relevant close-ups. Personnel close-ups were not selected.
- Selected 00:21.500: Nirva-branded tankers beside vessels. Clear edges, legible branding, balanced exposure, no visible transition blend or distracting titles. Original Nirva watermark retained. No artificial sharpening, upscale or aspect-ratio change.
- Extraction: bundled `.tmp/video-tools/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe`, `-ss 21.5 -i <original> -frames:v 1 <temporary PNG>`. Converted lossless intermediate with Sharp WebP quality 90, effort 6.
- Delivered: `public/operations/nirva-tankers-quayside.webp`, 1920 × 1080, 292,892 bytes. Full frame displayed at its original 16:9 ratio with responsive Next Image requests. Local-only asset: no video playback or external image dependency.
- Placement: `/other-businesses/freight-forwarding-and-logistics`, replacing the generic port photograph only on this detail route. Other detail routes and business cards retain their images. Continuation supersedes the original caption: removed source caption and brand-specific alternative text at the user’s request; neutral alternative text describes tankers alongside vessels. Provenance and ownership limitations remain in this internal report. No terminal location, ownership relationship or shipment claim inferred.
- User confirms the video was supplied for website use previously. This is the authorization relied upon; underlying videographer, vessel, personnel and third-party releases were not independently verified. Do not interpret this report as independently establishing those rights.

## Existing image audit

Inspected local source dimensions, file sizes, a contact sheet of all stock/material imagery, image components and relevant CSS. This is not a completed rendered-site audit. Browser launch failed in this worker (Chrome crash-server startup), so coordinator owns final desktop/tablet/mobile and light/dark visual verification and screenshots.

| Group | Actual source dimensions | Finding and action |
| --- | --- | --- |
| Home tank photograph | 1800 × 1347; 146,770 bytes | Relevant industrial source retained. Corrected responsive request only; details below. |
| Refinery, footwear, recycling, port | Each 1600 × 1067 | No blanket replacement. Sharp at contact-sheet review; close high-density crops still need rendered verification. Port photograph intentionally uses low-light silhouettes. Recycling asset is 497 KB; do not recompress solely on size without comparing detail. |
| Roses and pineapple field | Each 1067 × 1600 | Portrait sources; wide banners crop heavily. Check focal subject on mobile; retain relevant photography. |
| Pineapple logistics | 1400 × 1960 | Existing source report identifies Nigeria; illustrative, not evidence of an Africhem/Uganda shipment. Preserve that distinction. |
| Material illustrations | chemical-transfer 1024 × 1536; hero-fluid 900 × 1200; industrial-fluid and liquid-glass 760 × 960; mineral-crystal 760 × 960 | Smaller portrait sources can soften when enlarged or heavily cropped. They are illustrative material imagery, not verified exact product specimens. No new source rights established and no speculative replacement. |
| About certification | 1280 × 487 | Wide supplied certification graphic retained; avoid reading it as the certificate document itself. Existing source report records owner confirmation. |
| Partner assets / globe | Separate concurrent scopes | No edits or sign-off from this worker; coordinator owns final verification. |

Existing stock credits and historical license checks remain in `docs/image-sources.md`; they were not independently re-licensed in this pass. No external reference photographs were downloaded or reused.

## Home hero request check

Coordinator observed softness at 1265 × 712. Source remains 1800 × 1347. CSS becomes one column at 899 px, but previous `sizes` became full width only at 767 px: tablets between 768 and 899 px could request roughly half the actual display width. Above 1440 px, requests incorrectly stopped growing at 700 CSS pixels, while the grid keeps growing at 50vw. Updated to `(max-width: 899px) 100vw, 50vw` to match the actual layout. Existing preload, compression settings, crop and identity retained; no shared image configuration changes.

At 1265 px the old 50vw request already matched horizontal layout. That specific screenshot's softness is therefore not proven fixed by the sizes correction. The source's 4:3 ratio is cropped into a taller desktop box with `object-fit: cover`; source detail is lost when width is cropped. Existing animation adds up to 5.5% enlargement, lower 28% fades out, and dark mode reduces brightness to 86%. These styling choices affect perceived clarity. Width descriptors alone do not account for the extra resolution consumed by a tall cover crop. On tall/high-density screens the 1800px source can remain limiting. Do not upscale it or claim recovered detail. If final review still finds softness, obtain the higher-resolution original of the same licensed photograph and compare it at the final crop before considering replacement. No new original was available locally in this scope.

## Nirva reference review

Reviewed indexed content of https://nirvaenergy.co.uk/ and its Why Nirva / Fuel Services pages. Direct homepage open failed in the research tool; no claim of a full visual website inspection. Useful principles: focused service hierarchy, concrete supply-chain context, operational specificity and clear calls to action. Applied one relevant operational photograph beside existing logistics content, without copying branding, prose, layout or website imagery. No geographical relationship inferred from the reference. The supplied video is a separate authorized source.

## Validation and handoff

- Targeted ESLint passed for `app/other-businesses/[slug]/page.tsx` and `components/home/HomeIntro.tsx`.
- Verified final asset dimensions and byte size using Sharp. Inspected extracted PNG at full resolution and existing source contact sheet.
- Browser launch attempted and failed before navigation; no before/after rendered screenshots produced by this worker.
- No build run. Attempted dev server at port 3005 exited because the existing server was already at port 3100. Coordinator explicitly owns unified build, typecheck, lint and rendered QA; no additional builds initiated.
- Coordinator checks: logistics frame fully visible at 390/768/1440 widths; caption readable in both themes; image loads; navigation and quote action still work; other detail routes unchanged; Home requests correct across 768–899px and >1440px; evaluate Home 1265px crop at device pixel ratios 1 and 2.
- No shared data dependency or migration. This scope can be reverted with its own commit; no edits to global-reach or partner collection files. Source screenshot/contact sheets and intermediate PNG remain untracked under `.tmp/image-audit/`.

## Recommendations requiring separate approval

1. Medium: if hero remains soft in final rendered QA, acquire the larger licensed original of the same tank photograph; improves detail while preserving composition. Avoid artificial sharpening.
2. Medium: review small material illustrations in wide product views; use genuine supplier imagery when supplied and authorized, improving product specificity and crop resolution. Do not invent product photography.
3. Low: review portrait agriculture crops at wide banner ratios; adjust focal placement only when rendered review shows the subject cut off.

## Continuation: additional source frames

Inspected full-resolution PNG extractions at 00:03.500 and 00:05.500. Selected the harbour aerial for About and the tank-terminal aerial for Industrial Chemicals business imagery and Custom Sourcing. Both show clear structural edges without visible transition blending. Preserved full frames and embedded watermark; no artificial sharpening or upscale. Extracted using the same FFmpeg command above, substituting timestamps, then encoded with Sharp quality 90 / effort 6.

- `public/operations/harbour-aerial.webp`: 1920 × 1080, 301,772 bytes.
- `public/operations/industrial-tanks-terminal.webp`: 1920 × 1080, 517,638 bytes.
- Updated `lib/site-image-slots.json`; preserved the logistics slot change, Home tank hero and nonindustrial photography. No active slot overrides exist. Shared business/category consumers use these slots.
- No source caption, company attribution, location or ownership claim added to website copy. Embedded source branding remains as requested.
- Read installed Next image reference on local sources, fill, responsive sizes and alt text. Existing responsive image components retained.
- Coordinator owns browser review at the existing localhost:3101 preview. No additional dev or build process started. Full rendered crop and responsive watermark visibility require coordinator review; original image pixels retain the watermark.

Continuation validation: targeted ESLint passed for the business detail page, About page and shared image/business/catalogue modules. Slot assertions and local asset existence checks passed; git diff --check passed. Full-resolution originals and encoded tank-terminal WebP visually inspected.
