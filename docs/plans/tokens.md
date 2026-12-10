---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 18524490cb2a008994d91f2a65b16e4f3e1b833b21300f5ba78612cf49027297
content_hash: e74e86f8e7ca315c668a8118c72a958e9706236b20042de40598dc02558fb8e5
open_questions: 0
---
# Color role assignments

Student Figma file/node · read time: 2026-11-19
Role selection rationale: Mapped primitive colors to semantic roles based on typical design system patterns and Airbnb color usage.

Figma node 245:3518 contains a color palette with Shades, Neutrals, Primary, Error, Accents, Discount, and Link colors.

<!-- token-mappings:start -->
| Role | Student primitive | Figma node | Raw value | Rationale |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White background for main canvas |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray for cards and elevated surfaces |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | White for highest elevation elements |
| border | neutral-03 | 245:3518 | #DDDDDD | Subtle border for dividers and inputs |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Stronger border for focus states |
| text | shade-02 | 245:3518 | #222222 | Primary text color |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary text for less important content |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text color |
| primary | primary-02 | 245:3518 | #FF385C | Main brand color (Airbnb pink-red) |
| primary-hover | primary-01 | 245:3518 | #F6475F | Hover state for primary actions |
| primary-active | primary-01 | 245:3518 | #F6475F | Active state for primary actions |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Text color on primary background |
| danger | error-02 | 245:3518 | #C13515 | Error and danger states |
| success | discounts | 245:3518 | #008A05 | Success and positive states (green) |
| warning | accent-02 | 245:3518 | #D03660 | Warning states |
| info | link | 245:3518 | #004CC4 | Informational messages (blue) |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 3.51:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.48:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Which color role assignment do you prefer? → A: Recommended mapping (chosen in chat)
- All roles approved by student in chat on 2026-11-19
