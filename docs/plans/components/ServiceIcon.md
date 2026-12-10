---
kind: component
component: ServiceIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3128&m=dev
facts_complete: true
open_questions: 0
---

# ServiceIcon component implementation plan

## 1. Request and application rules

- Requested work: Implement ServiceIcon component from Figma with 5 variants (All, Homes, Hotels, Experiences, Services)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file · node · read time · cache:
  - ServiceIcon: 418:3128 · 2026-12-10 · cached
- Target code · token baseline version: New component with PNG images

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation/correction |
|---|---|---|---|
| Component role | Service type icon (48×48 PNG) | Icon component for service types, used in ServiceTab | Confirmed |
| Clickable area | Not clickable (icon only) | Display-only icon, parent handles clicks | Confirmed |
| Click/Select/Open behavior | N/A | Icon only, no interaction | Confirmed |
| Keyboard · focus scope | N/A | Icon only, no keyboard interaction | Confirmed |
| Disabled behavior | N/A | Icon only, no disabled state | Confirmed |

## 3. Existing component and change scope

- Same-role existing component / public import / consumers: None — new component
- Existing props · stories confirmed support: N/A (new component)
- Reason for new component: Figma design shows PNG-based icons for service types
- Files to create:
  - `src/components/ServiceIcon/ServiceIcon.tsx`
  - `src/components/ServiceIcon/ServiceIcon.css`
  - `src/components/ServiceIcon/ServiceIcon.stories.tsx`
  - `my-assets/images/service-icon-all.png`
  - `my-assets/images/service-icon-homes.png`
  - `my-assets/images/service-icon-hotels.png`
  - `my-assets/images/service-icon-experiences.png`
  - `my-assets/images/service-icon-services.png`
- Existing consumers affected: None (new component)

## 4. Nested parts

No nested Figma instances. Icons are PNG images from Figma assets.

- Confirmed absence of nested instances: Icons are PNG images

## 5. Figma states · sizes complete list

| Figma node ID / combination | Read evidence | Event or persistent state | Apply to | Different values/structure from base | Icon presence | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 418:3125 · All | facts file read | Default state | .ds-service-icon--all | 48×48, PNG image | All icon | type prop | ✓ |
| 418:3123 · Homes | facts file read | Default state | .ds-service-icon--homes | 48×48, PNG image | Homes icon | type prop | ✓ |
| 418:3124 · Hotels | facts file read | Default state | .ds-service-icon--hotels | 48×48, PNG image | Hotels icon | type prop | ✓ |
| 418:3126 · Experiences | facts file read | Default state | .ds-service-icon--experiences | 48×48, PNG image | Experiences icon | type prop | ✓ |
| 418:3127 · Services | facts file read | Default state | .ds-service-icon--services | 48×48, PNG image | Services icon | type prop | ✓ |

- Focus ring exact scope and evidence: N/A (icon only)
- States/combinations not in Figma: N/A
- Unread/failed/truncated responses: All states fully read

## 6. Color · alpha · design token mapping

| Element / state | Figma original value · alpha / variable ID | primitive | semantic / role | CSS interpretation | Value · role match | Unconfirmed or new mapping needed |
|---|---|---|---|---|---|---|
| Icon images | PNG images from Figma | N/A | N/A | Background images | ✓ | — |

## 7. Size and spacing mapping

| Figma size | Code size | Dimensions | Padding | Font size | Font weight |
|---|---|---|---|---|---|
| Base | — | 48×48 | — | — | — |

## 8. Icon implementation

Icons are PNG images from Figma assets:
- All: http://localhost:3845/assets/f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png
- Homes: http://localhost:3845/assets/336951fbef7d550969fdc6d91c99b5a8776420dd.png
- Hotels: http://localhost:3845/assets/0da55eb851659c827a1f62f42c599f8ca0fef9d5.png
- Experiences: http://localhost:3845/assets/d56c9b11dab980d0c242ad99b484fe99b4b1afbb.png
- Services: http://localhost:3845/assets/8add91f8eb8ade3d7cf7991ab2c17d7b86dfe2ee.png

## 9. Questions and decisions

All questions resolved through Figma facts and standard patterns.

## 10. Implementation summary

**What will be built:**
- ServiceIcon component with 5 PNG image variants
- Size: 48×48px
- Type prop: "all" | "homes" | "hotels" | "experiences" | "services"
- PNG images downloaded from Figma and saved to my-assets/images/
- Semantic token usage for sizing
- Stories for all 5 variants

**What is left out:**
- Interactive behavior (parent handles clicks)
- Disabled/hover states (icon only)

**0 questions left after approval**
