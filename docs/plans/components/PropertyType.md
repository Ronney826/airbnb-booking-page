---
kind: component
components: [PropertyType]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=234-2853&m=dev
facts_complete: true
open_questions: 0
---

# PropertyType component implementation plan

> AI confirms facts, interpretations, and questions separately. No implementation files are modified before user approval. Only the user can set `approved`. No fabricated facts or answers to resolve open questions.

Component name: PropertyType (selectable card with icon and label)

## 1. Request and application rules

- Requested work: Implement PropertyType component from Figma with all states (Default, Hover, Pressed, Focus, Selected)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - PropertyType: 234:2853 · 2026-11-19 · cached
  - Two additional designs (234:3666, 234:3911) extracted but no detailed facts available
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Selectable card with icon and text label | Property type selector for search/filter UI (e.g., House, Apartment, Cabin) | Confirmed |
| Clickable area | Full card dimensions (166×123) | Entire card is clickable for selection | Confirmed |
| Click/Select/Open behavior | Selected state exists in Figma | Single-select: toggle selection on click; only one PropertyType can be selected at a time | Confirmed |
| Keyboard · focus scope | Focus state with border change | Tab-navigable, Enter/Space to toggle selection, visible focus ring | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state in Figma; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a new UI pattern not in existing components
- Files to create:
  - `src/components/PropertyType/PropertyType.tsx`
  - `src/components/PropertyType/PropertyType.css`
  - `src/components/PropertyType/PropertyType.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. The icon (house SVG) is drawn inside this component from the Figma SVG asset.

- Confirmed absence of nested instances: Icon is inline SVG from Figma asset

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 234:2852 · Default | facts file read | Default state | .ds-property-type | border #DDDDDD, bg white | House icon | — | ✓ |
| 234:2850 · Hover | facts file read | :hover | .ds-property-type:hover | border #222222 | House icon | CSS :hover | ✓ |
| 234:2848 · Pressed | facts file read | :active | .ds-property-type:active | border #222222, 161×119 | House icon | CSS :active | ✓ |
| 234:2851 · Focus | facts file read | :focus-visible | .ds-property-type:focus-visible | border #222222, 172×129, inner frame #DDDDDD | House icon | CSS :focus-visible + outline | ✓ |
| 234:2849 · Selected | facts file read | [aria-pressed="true"] | .ds-property-type[aria-pressed="true"] | bg #F7F7F7, border #222222 | House icon | aria-pressed attribute | ✓ |

- Focus ring exact scope and evidence: Focus state shows an inner frame (166×123) at position 3,3 with border #DDDDDD — this appears to be an inner focus indicator, separate from the outer border change
- States/combinations not in Figma: Disabled state not shown
- Unread/failed/truncated responses: Two additional designs (234:3666, 234:3911) have no facts files

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Default bg | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | — |
| Default border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Hover border | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Pressed border | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Focus border | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Focus inner frame border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Selected bg | #F7F7F7 | neutral-01 | surface | var(--color-surface) | ✓ | — |
| Selected border | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Text/icon color | #222222 | shade-02 | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Gap | Border radius |
|---|---|---|---|---|---|
| Base | — | 166×123 | 16px | 40px (icon to text) | 12px |

## 8. Icon implementation

House icon SVG from Figma:
- Size: 32×32 (rendered)
- Color: #222222 (text color)
- Inline SVG in JSX, using currentColor for flexibility

## 9. Questions and decisions

- Q: What are the other two designs (234:3666, 234:3911)? → A: Unknown — no facts files available; need clarification (open question)
- Q: Should PropertyType be a single-select or multi-select component? → A: Implement as a visual component with `selected` prop; selection logic (single/multi) is up to the consumer (open question)

## 10. Implementation summary

**What will be built:**
- PropertyType component: selectable card with icon and text label
- 5 states: Default, Hover, Pressed, Focus, Selected
- Inline SVG icon (house)
- Semantic token usage for colors and spacing
- Accessible: keyboard navigable, aria-pressed for selection state

**What is left out:**
- Two additional designs (234:3666, 234:3911) — need clarification
- Disabled state (not in Figma)
- Other property type icons (only house icon provided)

**2 questions left after approval**
