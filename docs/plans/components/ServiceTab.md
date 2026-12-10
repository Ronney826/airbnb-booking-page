---
kind: component
component: ServiceTab
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-8303&m=dev
facts_complete: true
open_questions: 0
---

# ServiceTab component implementation plan

## 1. Request and application rules

- Requested work: Implement ServiceTab component from Figma with 5 variants (All, Homes, Hotels, Experiences, Services)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - ServiceTab: 418:8303 · 2026-12-10 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Service type selector tab | Clickable tab with icon and label for filtering service types | Confirmed |
| Clickable area | Full tab dimensions (60×94) | Entire tab is clickable for selection | Confirmed |
| Click/Select/Open behavior | Selected/unselected states | Toggle selection on click, visual feedback | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab-navigable, Enter/Space to select | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a new UI pattern not in existing components
- Files to create:
  - `src/components/ServiceTab/ServiceTab.tsx`
  - `src/components/ServiceTab/ServiceTab.css`
  - `src/components/ServiceTab/ServiceTab.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. Icons are inline SVGs from the attached SVG files.

- Confirmed absence of nested instances: Icons are inline SVGs from Figma assets

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 418:8303 · All | pre-analysis read | Default state | .ds-service-tab | 60×94, icon + label | All icon | selected prop | ✓ |
| 418:8303 · Homes | pre-analysis read | Selected state | .ds-service-tab--selected | 60×94, icon + label, highlighted | Homes icon | selected prop | ✓ |
| 418:8303 · Hotels | pre-analysis read | Default state | .ds-service-tab | 60×94, icon + label | Hotels icon | selected prop | ✓ |
| 418:8303 · Experiences | pre-analysis read | Default state | .ds-service-tab | 60×94, icon + label | Experiences icon | selected prop | ✓ |
| 418:8303 · Services | pre-analysis read | Default state | .ds-service-tab | 60×94, icon + label | Services icon | selected prop | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover, disabled states not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Default text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Selected text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Default icon | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Selected icon | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Selected underline | #222222 | shade-02 | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Base | — | 60×94 | — | 14px | 500 |

## 8. Icon implementation

Icons are inline SVGs from the attached SVG files:
- All icon: 62×62 SVG
- Homes icon: 62×62 SVG
- Hotels icon: 62×62 SVG
- Experiences icon: 62×62 SVG
- Services icon: 62×62 SVG

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- ServiceTab component with icon and label
- Selected/unselected states with underline indicator
- 5 icon variants (All, Homes, Hotels, Experiences, Services)
- Semantic token usage for colors
- Keyboard accessible (Tab to focus, Enter/Space to select)
- Focus-visible outline

**What is left out:**
- Hover/disabled states (not in Figma)
- Multiple tab management — consumer implements

**0 questions left after approval**
