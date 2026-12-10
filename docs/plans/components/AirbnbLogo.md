---
kind: component
component: AirbnbLogo
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/IBNGwDqOCcTAnz6LTXDSgJ/Airbnb-UI-Kit--Community-?node-id=246-5957&m=dev
facts_complete: true
open_questions: 0
---

# Airbnb Logo (Bélo)

## Part name
**AirbnbLogo** (pending confirmation)

## What this is
A PNG image of the Airbnb Bélo logo. This is a static brand asset, not an interactive component.

## Figma facts
- Single state (no variants)
- Image format: PNG
- Image source: http://localhost:3845/assets/37640204d9db35f46d0e258b7b07ac83a5018eeb.png
- Base size: unknown (responsive)

## Implementation plan
1. Download the PNG image from Figma and save to `my-assets/images/`
2. Create a simple React component that renders the image
3. Add a Storybook story to display the logo
4. No interactive behavior (static display only)

## Questions to resolve
1. **Part name**: Should this be called "AirbnbLogo", "Logo", "BrandLogo", or something else?
2. **Usage**: Is this meant to be used in the header, footer, or both?
3. **Sizing**: Should the logo have fixed dimensions or be responsive?
4. **Background**: Should the logo have a transparent background or a solid color background?
5. **Variants**: Are there different logo variants needed (e.g., white version for dark backgrounds)?

## Files to create/modify
- `my-assets/images/airbnb-logo-belo.png` (download from Figma)
- `src/components/AirbnbLogo/AirbnbLogo.tsx` (new component)
- `src/components/AirbnbLogo/AirbnbLogo.stories.tsx` (new story)

## Token usage
- No design tokens needed (static image)
- May need to add spacing/sizing tokens if we want consistent logo sizes across the app

## Next steps
1. Confirm the part name
2. Answer the questions above
3. Download the image asset
4. Implement the component
5. Create Storybook story
