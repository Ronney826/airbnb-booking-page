---
kind: component
component: StayCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=421-8479&m=dev
facts_complete: true
open_questions: 0
---

# StayCard component implementation plan

## 1. Request and application rules

- Requested work: Implement StayCard component from Figma for use in "Stay in Seoul" section
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - StayCard: 421:8479 · 2026-12-10 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Stay card for property listings (303.5×387) | Display property information with image, location, dates, price, and rating | Confirmed |
| Clickable area | Not specified in Figma | Entire card may be clickable (consumer decides) | Confirmed |
| Click/Select/Open behavior | Not specified in Figma | No built-in interaction; consumer handles clicks | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab-navigable if consumer adds link wrapper | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a specific stay card layout not in existing Card component
- Files to create:
  - `src/components/StayCard/StayCard.tsx`
  - `src/components/StayCard/StayCard.css`
  - `src/components/StayCard/StayCard.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. All icons (heart, star, ellipses) are inline SVGs drawn inside this component.

- Confirmed absence of nested instances: All icons are inline SVGs from Figma assets

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 421:8479 · Card | facts file read | Default state | .ds-stay-card | 303.5×387, image + heart + location/dates + price + rating + ellipses | Heart, Star, Ellipses | — | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover, pressed, disabled states not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Image background | #B0B0B0 | neutral-06 | — | var(--color-neutral-06) | ✓ | — |
| Primary text (location, price) | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Secondary text (description, dates) | #5E5E5E | neutral-08 | text-secondary | var(--color-text-secondary) | ✓ | — |
| Heart icon stroke | white | shade-01 | on-primary | var(--color-on-primary) | ✓ | — |
| Heart icon fill | #222222 @ 30% | shade-02 @ 30% | — | rgba(34, 34, 34, 0.3) | ✓ | — |
| Ellipses (inactive) | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Ellipses (active) | white | shade-01 | on-primary | var(--color-on-primary) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Card | — | 303.5×387 | — | — | — |
| Image | — | 303×287 | — | — | — |
| Heart icon | — | 24×24 | top: 16px, right: 16px | — | — |
| Location/Dates section | — | — | top: 303px, left: 0 | 14px | 590/400 |
| Price section | — | — | — | 14px | 590/400 |
| Star rating | — | 16×16 | — | 14px | 400 |
| Ellipses | — | 49×6 | top: 273px, left: 127px | — | — |

## 8. Icon implementation

Icons are inline SVGs from Figma assets:
- Heart icon: 24×24, white stroke, #222222 @ 30% fill
- Star icon: 13.99×13.36, #222222 fill
- Ellipses: 49×6, 5 circles (first white, rest #DDDDDD)

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- StayCard component with image, heart icon, location/dates, price, rating, and ellipses
- Size: 303.5×387px
- Image area: 303×287px with #B0B0B0 background
- Heart icon: 24×24px, positioned top-right (16px from edges)
- Location text: 14px Semibold, #222222
- Description/dates text: 14px Regular, #5E5E5E
- Price: 14px, #222222 (Semibold for amount, Regular for "night")
- Rating: 14px with star icon, #222222
- Ellipses: 49×6px, positioned at bottom of image
- Semantic token usage for colors
- Keyboard accessible (if consumer adds link wrapper)

**What is left out:**
- Hover/pressed/disabled states (not in Figma)
- Interactive behavior (consumer handles clicks)

**0 questions left after approval**
