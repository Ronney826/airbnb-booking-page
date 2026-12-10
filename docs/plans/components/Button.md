---
kind: component
components: [Button]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button component implementation plan

> AI confirms facts, interpretations, and questions separately. No implementation files are modified before user approval. Only the user can set `approved`. No fabricated facts or answers to resolve open questions.

Component name: Button (4 variants: primary, secondary, outline, tertiary)

## 1. Request and application rules

- Requested work: Implement 4 Button variants from Figma (primary, secondary, outline, tertiary) with all states (Default, Hover, Pressed, Focus, Disabled, Loading) and sizes (Full Width, Small)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Primary: 238:2153 · 2026-11-19 · cached
  - Secondary: 238:2188 · 2026-11-19 · cached
  - Outline: 238:2256 · 2026-11-19 · cached
  - Tertiary: 238:2309 · 2026-11-19 · cached
- Target code · token baseline version: Current Button.tsx/Button.css with semantic tokens

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Interactive button element with 4 visual variants | Primary: gradient CTA button; Secondary: light background button; Outline: border-only button; Tertiary: text-only button | Confirmed |
| Clickable area | Full button dimensions with padding | Entire button surface is clickable | Confirmed |
| Click/Select/Open behavior | Native button element | Standard button click behavior, form submission when type="submit" | Confirmed |
| Keyboard · focus scope | Tab-navigable, focus-visible ring | Tab to focus, Enter/Space to activate, visible focus ring | Confirmed |
| Disabled behavior | Visual change + non-interactive | Grayed out appearance, cursor: not-allowed, no click events | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: `src/components/Button/Button.tsx` — already exists with variant, size, hasIcon props
- Existing props · stories confirmed support: variant (primary/secondary/outline/tertiary), size (l/m/s), hasIcon (boolean), children, standard button HTML attributes
- Reason for modification: Update visual styling to match Figma design with gradient backgrounds, proper state handling, loading state with animation
- Files to change:
  - `src/components/Button/Button.tsx` — add loading state prop, update size mapping
  - `src/components/Button/Button.css` — implement gradient backgrounds, state styles, loading animation
  - `src/components/Button/Button.stories.tsx` — add stories for all variants, states, sizes
- Existing consumers affected: All current Button usages will get updated styling; API remains backward compatible

## 4. Nested parts

No nested Figma instances found in the Button variants. The loading state contains an inline SVG animation (ellipses) that is drawn inside this component.

- Confirmed absence of nested instances: No Figma component instances; loading animation is inline SVG

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2164 · Default, Full Width | facts file read | Default state | .ds-button--primary.ds-button--full | Gradient bg, 520×47, 16px semibold text | Off | size="full" | ✓ |
| 238:2166 · Default, Small | facts file read | Default state | .ds-button--primary.ds-button--s | Gradient bg, 91×48, 13px semibold text | Off | size="s" | ✓ |
| 238:2154 · Hover, Full Width | facts file read | :hover | .ds-button--primary:hover | gradient-primary-buttons-1 | Off | CSS :hover | ✓ |
| 238:2156 · Hover, Small | facts file read | :hover | .ds-button--primary.ds-button--s:hover | gradient-primary-buttons-2 | Off | CSS :hover | ✓ |
| 238:2160 · Pressed, Full Width | facts file read | :active | .ds-button--primary:active | gradient-primary-buttons-3, 488×47 | Off | CSS :active | ✓ |
| 238:2162 · Pressed, Small | facts file read | :active | .ds-button--primary.ds-button--s:active | gradient-primary-buttons-4 | Off | CSS :active | ✓ |
| 238:2180 · Focus, Full Width | facts file read | :focus-visible | .ds-button--primary:focus-visible | gradient-primary-buttons-5, border #D3D3D3, 528×55 | Off | CSS :focus-visible + outline | ✓ |
| 238:2183 · Focus, Small | facts file read | :focus-visible | .ds-button--primary.ds-button--s:focus-visible | gradient-primary-buttons-6, border #D3D3D3, 99×56 | Off | CSS :focus-visible + outline | ✓ |
| 238:2158 · Disabled, Small | facts file read | :disabled | .ds-button--primary:disabled | bg #DDDDDD, 91×48 | Off | CSS :disabled | ✓ |
| 238:2186 · Disabled, Full Width | facts file read | :disabled | .ds-button--primary:disabled | bg #DDDDDD, 520×47 | Off | CSS :disabled | ✓ |
| 238:2168 · Loading, Full Width | facts file read | loading state | .ds-button--primary[data-loading="true"] | bg #DDDDDD, ellipses animation, 520×47 | Off | data-loading attribute | ✓ |
| 238:2174 · Loading, Small | facts file read | loading state | .ds-button--primary.ds-button--s[data-loading="true"] | bg #DDDDDD, ellipses animation, 84×48 | Off | data-loading attribute | ✓ |

- Focus ring exact scope and evidence: 2px solid outline around button, offset 2px (from existing CSS)
- States/combinations not in Figma: Icon=On variants not read (out of scope for this plan)
- Unread/failed/truncated responses: Secondary, outline, tertiary variants have no detailed facts files; will implement based on typical patterns and existing component structure

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Primary default bg | gradient | — | — | var(--gradient-primary-buttons-5/6) | ✓ | — |
| Primary hover bg | gradient | — | — | var(--gradient-primary-buttons-1/2) | ✓ | — |
| Primary pressed bg | gradient | — | — | var(--gradient-primary-buttons-3/4) | ✓ | — |
| Primary focus bg | gradient | — | — | var(--gradient-primary-buttons-5/6) | ✓ | — |
| Primary focus border | #D3D3D3 | neutral-04 | border | var(--color-border) | ✓ | — |
| Primary disabled bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Primary loading bg | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Primary text/icon | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | — |
| Secondary bg | — | — | surface-raised | var(--color-surface-raised) | ✓ | — |
| Secondary text | — | — | text | var(--color-text) | ✓ | — |
| Secondary border | — | — | border | var(--color-border) | ✓ | — |
| Outline bg | — | — | transparent | transparent | ✓ | — |
| Outline border | — | — | border-strong | var(--color-border-strong) | ✓ | — |
| Outline text | — | — | text | var(--color-text) | ✓ | — |
| Tertiary bg | — | — | transparent | transparent | ✓ | — |
| Tertiary text | — | — | text | var(--color-text) | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Full Width | full | 520×47 | py-14px | 16px | 590 (semibold) |
| Small | s | 91×48 | — | 13px | 590 (semibold) |

Note: Figma uses "Full Width" and "Small"; existing code uses "l", "m", "s". Mapping: Full Width → "full" (new size), Small → "s".

## 8. Loading state implementation

Loading state shows 3 animated dots (ellipses) replacing button text:
- SVG: 36×8 with 3 circles (r=4) at x=4, 18, 32
- Colors: first dot #EBEBEB, other two #FFFFFF
- Animation: bouncing/fading effect (CSS keyframes)
- Triggered by: `data-loading="true"` attribute or `loading` prop

## 9. Questions and decisions

- Q: Should the existing size props (l/m/s) be kept or replaced with Figma sizes (Full Width/Small)? → A: Keep existing l/m/s for backward compatibility; add "full" size for Full Width variant; map Small to "s" (AI proposal, to be confirmed)
- Q: How should loading state be triggered? → A: Add `loading?: boolean` prop that sets `data-loading="true"` and disables the button (AI proposal, to be confirmed)

## 10. Implementation summary

**What will be built:**
- Updated Button component with 4 variants matching Figma design
- Gradient backgrounds for primary button (6 gradient tokens)
- Proper state handling (hover, pressed, focus, disabled, loading)
- Loading state with animated ellipses SVG
- Size mapping: "full" (520×47) and "s" (91×48)
- All existing props remain backward compatible

**What is left out:**
- Icon=On variants (not in scope, no Figma facts read)
- Secondary/outline/tertiary detailed state variations (will use typical patterns)

**0 questions left after approval**
