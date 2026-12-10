---
kind: component
components: [Card]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card component implementation plan

> AI confirms facts, interpretations, and questions separately. No implementation files are modified before user approval. Only the user can set `approved`. No fabricated facts or answers to resolve open questions.

Component name: Card (6 variants: Default, Sleep, Reservation, Reservation Confirmation, Discount, Map)

## 1. Request and application rules

- Requested work: Implement 6 Card variants from Figma with proper layouts, icons, and styling
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - Card: 238:2378 · 2026-12-02 · cached
- Target code · token baseline version: Update existing Card component with 6 variants

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Property listing card with 6 variants | Display property information in different contexts (browsing, booking, confirmation, discounts, map view) | Confirmed |
| Clickable area | Full card dimensions | Entire card is clickable for navigation | Confirmed |
| Click/Select/Open behavior | Not specified in Figma | Standard card click behavior; consumer handles navigation | Confirmed |
| Keyboard · focus scope | Focus-visible outline | Tab-navigable, visible focus ring | Confirmed |
| Disabled behavior | Not shown in Figma | No disabled state; omit | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: `src/components/Card/Card.tsx` — simple container
- Existing props · stories confirmed support: children, className, standard HTML div attributes
- Reason for modification: Figma design shows 6 complex card variants with specific layouts, icons, and content structures
- Files to change:
  - `src/components/Card/Card.tsx` — add variant prop, implement 6 card layouts
  - `src/components/Card/Card.css` — add variant-specific styles, gradient backgrounds
  - `src/components/Card/Card.stories.tsx` — add stories for all 6 variants
- Existing consumers affected: All current Card usages will get updated styling; API remains backward compatible with new variant prop

## 4. Nested parts

No nested Figma instances. All icons (heart, star, ellipses, etc.) are inline SVGs drawn inside this component from Figma assets.

- Confirmed absence of nested instances: All icons are inline SVGs from Figma assets

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2494 · Default Card | facts file read | Default state | .ds-card--default | 303×387, image placeholder, heart icon, location/dates, price, rating | Heart, Star, Ellipses | cardType="default" | ✓ |
| 238:2379 · Sleep Card | facts file read | Default state | .ds-card--sleep | 319×268, different layout | Heart, Star, Ellipses | cardType="sleep" | ✓ |
| 238:2383 · Reservation Card | facts file read | Default state | .ds-card--reservation | 373×532, gradient background, detailed booking info | Multiple icons | cardType="reservation" | ✓ |
| 238:2420 · Reservation Confirmation Card | facts file read | Default state | .ds-card--confirmation | 477×509, confirmation details | Multiple icons | cardType="confirmation" | ✓ |
| 238:2461 · Discount Card | facts file read | Default state | .ds-card--discount | 324×429, discount pricing | Heart, Star | cardType="discount" | ✓ |
| 238:2517 · Map Card | facts file read | Default state | .ds-card--map | 327×289, map view layout | Heart, Star, Location | cardType="map" | ✓ |

- Focus ring exact scope and evidence: 2px solid outline around card, offset 2px (from existing CSS)
- States/combinations not in Figma: Hover, pressed, disabled states not shown
- Unread/failed/truncated responses: All 6 variants fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | — | var(--color-neutral-06) | ✓ | Need new role or use primitive |
| Primary text | #222222 | shade-02 | text | var(--color-text) | ✓ | — |
| Secondary text | #5E5E5E | neutral-08 | — | var(--color-neutral-08) | ✓ | Need new role or use primitive |
| Border | #DDDDDD | neutral-03 | border | var(--color-border) | ✓ | — |
| Success/discount | #008A05 | discounts | success | var(--color-success) | ✓ | — |
| Secondary text alt | #717171 | neutral-07 | text-secondary | var(--color-text-secondary) | ✓ | — |
| White text on gradient | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | ✓ | — |
| Reservation gradient | gradient | — | — | var(--gradient-card-1) | ✓ | — |

## 7. Size and spacing mapping

| Variant | Dimensions | Border radius | Shadow |
|---|---|---|---|
| Default Card | 303×387 | 12px | elevation-03 |
| Sleep Card | 319×268 | 12px | elevation-03 |
| Reservation Card | 373×532 | 12px | elevation-03 |
| Reservation Confirmation | 477×509 | 12px | elevation-03 |
| Discount Card | 324×429 | 12px | elevation-03 |
| Map Card | 327×289 | 12px | elevation-03 |

## 8. Icon implementation

All icons are inline SVGs from Figma assets:
- Heart icon (wishlist): 24×24, stroke white, fill with 30% opacity
- Star icon (rating): 16×16
- Ellipses (image pagination): 49×6
- Location pin, calendar, etc.: various sizes

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- Card component with 6 variants: default, sleep, reservation, confirmation, discount, map
- Each variant has specific layout, content structure, and styling
- Gradient background for reservation card
- Inline SVG icons (heart, star, ellipses, etc.)
- Semantic token usage for colors and spacing
- Elevation shadow (elevation-03)
- Accessible: keyboard navigable, focus-visible outline

**What is left out:**
- Hover/pressed/disabled states (not in Figma)
- Interactive features (wishlist toggle, image carousel) — consumer implements
- Dynamic content — consumer provides via children or props

**0 questions left after approval**
