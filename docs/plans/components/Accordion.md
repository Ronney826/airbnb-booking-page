---
kind: component
component: Accordion
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=208-3237&m=dev
facts_complete: true
open_questions: 0
---

# Accordion implementation plan

## 1. Request
Implement Accordion from Figma with Open/Closed states.

## 2. Component role
| Item | Facts | Interpretation | Confirmation |
|---|---|---|---|
| Role | Expandable content section | Toggle open/close on click | Confirmed |
| Clickable | Title area | Click title to toggle | Confirmed |
| Behavior | Open/Closed states | Chevron rotates | Confirmed |
| Keyboard | Not in Figma | Tab + Enter/Space | Confirmed |

## 3. Existing component
Update `src/components/Accordion/Accordion.tsx` and `.css` to match Figma.

## 4. Nested parts
None. Chevron is inline SVG.

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3236 · Open | facts file read | open state | .ds-accordion[open] | 628×242, gap 32px, content visible | Chevron down | open attribute | Confirmed |
| 208:3235 · Closed | facts file read | closed state | .ds-accordion | 628×50, gap 24px, content hidden | Chevron right | default state | Confirmed |

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 확정 여부 |
|---|---|---|---|---|---|---|
| Title text | #222222 | shade-02 | text | var(--color-text) | ✓ | Confirmed |
| Content text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | Confirmed |
| Divider line | #D3D3D3 | neutral-04 | border | var(--color-border) | ✓ | Confirmed |
| Chevron icon | #222222 | shade-02 | text | var(--color-text) | ✓ | Confirmed |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight | 확정 여부 |
|---|---|---|---|---|---|---|
| Closed | — | 628×50 | — | — | — | Confirmed |
| Open | — | 628×242 | title pt-24px | — | — | Confirmed |

## 8. Summary
- Open/Closed states with chevron rotation
- Title: 22px, Content: 18px
- Semantic tokens for colors
- Keyboard accessible
