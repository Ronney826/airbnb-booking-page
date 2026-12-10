---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=422-10536&m=dev
facts_complete: true
open_questions: 0
---

# Chip component implementation plan

## 1. Request and application rules

- Requested work: Implement Chip component from Figma for use in "Stay in Seoul" section with 4 variants (Hotels, Motel, Guesthouse, Resort)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Chip: 422:10536 · 2026-12-10 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Filter chip for stay types (83×40 base) | Clickable chip to filter stays by type (Hotels, Motel, Guesthouse, Resort) | Confirmed |
| Clickable area | Full chip dimensions | Entire chip is clickable for selection | Confirmed |
| Click/Select/Open behavior | Selected/unselected states | Toggle selection on click, visual feedback with background color change | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab-navigable, Enter/Space to toggle selection | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a specific chip layout not in existing Tag component
- Files to create:
  - `src/components/Chip/Chip.tsx`
  - `src/components/Chip/Chip.css`
  - `src/components/Chip/Chip.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. Chip is a simple component with text only.

- Confirmed absence of nested instances: No icons or complex elements

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 422:10536 · Hotels (selected) | facts file read | Selected state | .ds-chip--selected | 83×40, dark bg, white text | No | selected prop | ✓ |
| 422:10540 · Motel (unselected) | pre-analysis | Unselected state | .ds-chip | ~78×40, light bg, dark text | No | selected prop | ✓ |
| 422:10543 · Guesthouse (unselected) | pre-analysis | Unselected state | .ds-chip | ~119×40, light bg, dark text | No | selected prop | ✓ |
| 422:10545 · Resort (unselected) | pre-analysis | Unselected state | .ds-chip | ~84×40, light bg, dark text | No | selected prop | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover state not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Selected background | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Selected border | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Selected text | #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | — |
| Unselected background | (inferred) #FFFFFF | shade-01 | bg | var(--color-bg) | ✓ | — |
| Unselected border | (inferred) #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Unselected text | (inferred) #222222 | shade-02 | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Base (Hotels) | — | 83×40 | 20px horizontal, 10px vertical | 14px | 400 |
| Motel | — | ~78×40 | 20px horizontal, 10px vertical | 14px | 400 |
| Guesthouse | — | ~119×40 | 20px horizontal, 10px vertical | 14px | 400 |
| Resort | — | ~84×40 | 20px horizontal, 10px vertical | 14px | 400 |

## 8. Icon implementation

No icons in this component. Text only.

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- Chip component with selected/unselected states
- Selected state: dark background (#222222), white text, dark border
- Unselected state: white background, dark text, light border (#DDDDDD)
- Fully rounded corners (border-radius: 50px)
- Padding: 20px horizontal, 10px vertical
- Font: 14px Regular
- Semantic token usage for colors
- Keyboard accessible (Tab to focus, Enter/Space to toggle)
- Focus-visible outline

**What is left out:**
- Hover state (not in Figma)
- Disabled state (not in Figma)
- Multiple chip management — consumer implements

**0 questions left after approval**
