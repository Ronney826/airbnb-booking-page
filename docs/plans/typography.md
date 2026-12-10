---
kind: typography
revision: 1
status: review-required
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---
# Typography plan: Apply SF Pro Display font

Color and text plans don't include `source_kind` or `source_ref` for component plans. The header uses only this template's fields. `source_url` is the imported node link.

The student's Figma text styles use "SF Pro" but the available font files are "SF Pro Display". This plan maps all Figma text styles to use the SF Pro Display font family.

Figma file/node · read time: 245:3517 · 2026-12-02

## Font mapping

All Figma text styles will use **SF Pro Display** (the font files in my-assets/typo).

| Figma text style | Font family | Weight | Style |
|---|---|---|---|
| Body Copy/12pt Regular | SF Pro Display | 400 | Normal |
| Body Copy/12pt Semibold | SF Pro Display | 590 | Normal |
| Body Copy/12pt Semibold Underlined | SF Pro Display | 590 | Normal + underline |
| Body Copy/13pt Regular | SF Pro Display | 400 | Normal |
| Body Copy/13pt Semibold | SF Pro Display | 590 | Normal |
| Body Copy/14pt Regular | SF Pro Display | 400 | Normal |
| Body Copy/14pt Semibold | SF Pro Display | 590 | Normal |
| Body Copy/16pt Regular | SF Pro Display | 400 | Normal |
| Body Copy/16pt Regular Underlined | SF Pro Display | 400 | Normal + underline |
| Body Copy/16pt Semibold | SF Pro Display | 590 | Normal |
| Body Copy/18pt Regular | SF Pro Display | 400 | Normal |
| Body Copy/18pt Medium | SF Pro Display | 510 | Normal |
| Body Copy/18pt Semibold | SF Pro Display | 590 | Normal |
| Header/22pt Regular | SF Pro Display | 400 | Normal |
| Header/22pt Semibold | SF Pro Display | 590 | Normal |
| Mirco Text/10pt Semibold | SF Pro Display | 590 | Normal |

## Token changes

The `--font-sans` token will be updated to use "SF Pro Display" as the primary font, with system fonts as fallback.

All `--font-type-*` tokens will reference "SF Pro Display".

## Student review

- The student has added SF Pro Display font files to my-assets/typo
- All Figma text styles will use SF Pro Display
- After approval, the font will show as "Loaded" in Storybook → Foundation → Typography
