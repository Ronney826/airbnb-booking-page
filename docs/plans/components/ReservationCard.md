---
kind: component
component: ReservationCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=424-10809&m=dev
facts_complete: true
open_questions: 0
---

# ReservationCard component implementation plan

## 1. Request and application rules

- Requested work: Implement ReservationCard component from Figma for use in "Your reservations" section (4 cards)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - ReservationCard: 424:10809 · 2026-12-10 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Reservation card for canceled bookings (361×165) | Display reservation information with status, property name, and reservation code | Confirmed |
| Clickable area | Not specified in Figma | Entire card may be clickable (consumer decides) | Confirmed |
| Click/Select/Open behavior | Not specified in Figma | No built-in interaction; consumer handles clicks | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab-navigable if consumer adds link wrapper | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a specific reservation card layout not in existing components
- Files to create:
  - `src/components/ReservationCard/ReservationCard.tsx`
  - `src/components/ReservationCard/ReservationCard.css`
  - `src/components/ReservationCard/ReservationCard.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. Component is a simple card with text and image placeholder.

- Confirmed absence of nested instances: No icons or complex elements

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 424:10809 · Cancelation | facts file read | Default state | .ds-reservation-card | 361×165, title + image + status + name + code | No | — | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover, pressed, disabled states not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Root border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Title text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Image placeholder background | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Status text (CANCELED) | #C13515 | error-02 | danger | var(--color-danger) | ✓ | — |
| Property name text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Reservation code text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Card | — | 361×165 | 24px | — | — |
| Title | — | — | — | 18px | 590 |
| Image placeholder | — | 108×72 | — | — | — |
| Status text | — | — | — | 12px | 590 |
| Property name | — | — | — | 16px | 590 |
| Reservation code | — | — | — | 12px | 400 |

## 8. Icon implementation

No icons in this component. Text and image placeholder only.

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- ReservationCard component for canceled bookings
- Size: 361×165px
- White background with #DDDDDD border, 12px border radius
- Padding: 24px
- Title: "Your reservation" (18px Semibold, #222222)
- Image placeholder: 108×72px, #DDDDDD background, 12px border radius
- Status: "CANCELED" (12px Semibold, #C13515 danger color)
- Property name: "tiny house, tiny farm" (16px Semibold, #222222)
- Reservation code: "Reservation code: XMPQKAPZ6D" (12px Regular, #222222)
- Semantic token usage for colors
- Keyboard accessible (if consumer adds link wrapper)

**What is left out:**
- Interactive behavior (display only)
- Disabled/hover states (not in Figma)

**0 questions left after approval**
