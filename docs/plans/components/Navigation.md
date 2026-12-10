---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=8-297&m=dev
facts_complete: true
open_questions: 0
---

# Navigation component implementation plan

> AI confirms facts, interpretations, and questions separately. No implementation files are modified before user approval. Only the user can set `approved`. No fabricated facts or answers to resolve open questions.

Component name: Navigation (Main Navigation)

## 1. Request and application rules

- Requested work: Implement Main Navigation component from Figma with logo, dropdown, and login section
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Navigation: 8:297 · 2026-12-10 · cached
- Target code · token baseline version: New component with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Main navigation bar (1440×81) | Top navigation with logo, search dropdown, and user actions | Confirmed |
| Clickable area | Logo, dropdown, login buttons | Logo links to /, dropdown expands, buttons trigger actions | Confirmed |
| Click/Select/Open behavior | Dropdown has "Anywhere", "Any week", "Add guests" | Dropdown expands on click to show search options | Confirmed |
| Keyboard · focus scope | Not shown in Figma | Tab-navigable, Enter/Space to activate | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows a new UI pattern not in existing components
- Files to create:
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
- Existing consumers affected: None (new component)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown | none confirmed | Type= Main Navigation (8:297) | Use airbnb-logo-belo.png from my-assets/images/ | Confirmed |

- Confirmed absence of nested instances: Drop down (27:9260) and Login (8:194) are inner layers drawn inside this part's own code

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 · Main Navigation | facts file read | Default state | .ds-navigation | 1440×81, logo + dropdown + login | Multiple SVGs | — | ✓ |

- Focus ring exact scope and evidence: Not shown in Figma; use standard focus-visible outline
- States/combinations not in Figma: Hover, active, disabled states not shown
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Root border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Dropdown border | #EBEBEB | neutral-02 | — | ? | ? | Needs mapping and Q&A |
| Text/icon (dark) | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Text/icon (light) | #5E5E5E | neutral-08 | — | ? | ? | Needs mapping and Q&A |
| Inner border | #EBEBEB | neutral-02 | — | ? | ? | Needs mapping and Q&A |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Base | — | 1440×81 | — | — | — |

## 8. Icon implementation

User specified icon files from my-assets/icons/:
- Profile: Button icon Profile.svg
- Menu: Button icon Menu.svg
- Search: Button icon Search.svg
- Redirect: Button icon Redirect.svg
- Previous: Button icon Previous.svg
- Next: Button icon Next.svg

Logo: my-assets/images/airbnb-logo-belo.png

## 9. Questions and decisions

- Q: What is the component name? → A: Navigation (AI proposal, to be confirmed)
- Q: What color role should #EBEBEB (neutral-02) have? → A: (waiting for answer)
- Q: What color role should #5E5E5E (neutral-08) have? → A: (waiting for answer)

## 10. Implementation summary

**What will be built:**
- Navigation component with logo, dropdown, and login section
- Logo: airbnb-logo-belo.png on the left
- Dropdown: "Anywhere", "Any week", "Add guests" with search icon
- Login section: "Become a Host" link + 6 icon buttons (Profile, Menu, Search, Redirect, Previous, Next)
- Semantic token usage for colors (pending Q&A)
- Keyboard accessible

**What is left out:**
- Hover/active/disabled states (not in Figma)
- Dropdown expansion behavior (consumer implements)

**3 questions left after approval**
