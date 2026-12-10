---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev
facts_complete: true
open_questions: 0
---

# Callout component implementation plan

## 1. Request and application rules

- Requested work: Implement Callout component from Figma with 2 variants (Property Highlight, Cancelation)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Callout: 235:2641 · 2026-12-09 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Callout/alert component with 2 variants | Display important information or warnings to users | Confirmed |
| Clickable area | Not clickable (display only) | Informational component, no interaction | Confirmed |
| Click/Select/Open behavior | N/A | Display only, no interaction | Confirmed |
| Keyboard · focus scope | N/A | Display only, no keyboard interaction | Confirmed |
| Disabled behavior | N/A | Display only, no disabled state | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a new UI pattern not in existing components
- Files to create:
  - `src/components/Callout/Callout.tsx`
  - `src/components/Callout/Callout.css`
  - `src/components/Callout/Callout.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. Icons are inline SVGs drawn inside this component.

- Confirmed absence of nested instances: Icons are inline SVGs from Figma assets

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 235:2640 · Property Highlight | facts file read | Default state | .ds-callout--property-highlight | 349×86, icon + text | Group1 icon | variant prop | ✓ |
| 235:2639 · Cancelation | facts file read | Default state | .ds-callout--cancelation | 361×165, image + text + status | No icon | variant prop | ✓ |

- Focus ring exact scope and evidence: N/A (display only)
- States/combinations not in Figma: N/A
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Background (image placeholder) | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| CANCELED text | #C13515 | error-02 | danger | var(--color-danger) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Property Highlight | — | 349×86 | 24px | 16px | 400/590 |
| Cancelation | — | 361×165 | 24px | 18px/16px/12px | 590/590/400 |

## 8. Icon implementation

Property Highlight variant includes an inline SVG icon (Group1) from Figma assets.

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- Callout component with 2 variants: property-highlight and cancelation
- Property Highlight: icon + text with "This is a rare find" message
- Cancelation: image placeholder + status (CANCELED) + stay name + reservation code
- Semantic token usage for colors and spacing
- Border radius: 12px
- Border: 1px solid var(--color-border)

**What is left out:**
- Interactive behavior (display only)
- Disabled/hover states (not in Figma)

**0 questions left after approval**
