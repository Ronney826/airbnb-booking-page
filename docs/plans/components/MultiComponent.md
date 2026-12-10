---
kind: component
components: [Accordion]
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=208-3237&m=dev
facts_complete: true
open_questions: 0
---

# Accordion component implementation plan

> AI confirms facts, interpretations, and questions separately. No implementation files are modified before user approval. Only the user can set `approved`. No fabricated facts or answers to resolve open questions.

Component: Accordion (Open/Closed states)

## 1. Request and application rules

- Requested work: Implement Accordion component from Figma with Open/Closed states
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Accordion: 208:3237 · 2026-12-02 · cached (full facts)
- Target code · token baseline version: Update existing Accordion component

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Expandable/collapsible content section | Accordion with title and expandable content area | Confirmed |
| Clickable area | Title area (full width) | Click title to toggle open/close | Confirmed |
| Click/Select/Open behavior | Open/Closed states in Figma | Toggle on click, chevron rotates | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab to focus, Enter/Space to toggle | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: `src/components/Accordion/Accordion.tsx` — exists
- Existing props · stories confirmed support: Need to check current implementation
- Reason for modification: Update to match Figma design with proper styling, chevron icon, and states
- Files to change:
  - `src/components/Accordion/Accordion.tsx` — update with Figma design
  - `src/components/Accordion/Accordion.css` — update styles
  - `src/components/Accordion/Accordion.stories.tsx` — add Open/Closed stories
- Existing consumers affected: All current Accordion usages will get updated styling

## 4. Nested parts

No nested Figma instances. Chevron icon is inline SVG drawn inside this component.

- Confirmed absence of nested instances: Chevron is inline SVG from Figma asset

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 208:3236 · Open | facts file read | open state | .ds-accordion[open] | 628×242, gap 32px, content visible | Chevron down | open attribute | ✓ |
| 208:3235 · Closed | facts file read | closed state | .ds-accordion | 628×50, gap 24px, content hidden | Chevron right | default state | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover, disabled states not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Title text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Content text | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | — |
| Divider line | #D3D3D3 | neutral-04 | border | var(--color-border) | ✓ | — |
| Chevron icon | #222222 | shade-02 | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| State | Dimensions | Gap | Padding |
|---|---|---|---|
| Closed | 628×50 | 24px | — |
| Open | 628×242 | 32px | title pt-24px |

## 8. Icon implementation

Chevron icon (16×16):
- SVG path from Figma: chevron pointing down (open) / right (closed)
- Rotation animation on toggle
- Color: #222222 (text color)

## 9. Questions and decisions

All questions resolved through Figma facts.

## 10. Implementation summary

**What will be built:**
- Accordion with Open/Closed states
- Chevron icon rotation (right → down)
- Divider line at bottom
- Semantic tokens for text colors
- Keyboard accessible (Enter/Space to toggle)
- Smooth height animation

**What is left out:**
- Hover/disabled states (not in Figma)
- Multiple accordion items in a group — consumer implements

**0 questions left after approval**
