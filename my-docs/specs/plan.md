# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-?node-id=389-2752&t=pkq49Oriwr0to9cY-4
- Mood words: Clean, modern, welcoming

### Token intent

- Main action: Primary brand color for interactive elements (from Figma tokens)
- Text: Readable text colors with proper contrast (from Figma tokens)
- Notes from the documents: Colors and fonts come from the Figma file through the kit's tokens. The design uses Airbnb UI Kit.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Header | Top navigation with logo, "Become a Host", globe icon, menu button | FR-001, FR-006 |
| Hero | Background photo, title, service tabs, search bar | FR-001, FR-002, FR-003 |
| ReservationCard | Display reservation information | FR-001, FR-007 |
| StayCard | Display stay information with heart icon | FR-001, FR-005, FR-007 |
| Chip | Filter stays by type | FR-001, FR-004 |
| Inspiration | Display inspiration tabs and places | FR-001 |
| Footer | Bottom navigation with links | FR-001 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | First page people see with search, reservations, and stays | Story 1, Story 2, Story 3, Story 4, Story 5, Story 6 |
| Listing Detail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 7, Story 8, Story 9 |
| Booking Confirmation | /booking | Booking Confirmation | Showing the steps to confirm and pay, next to a summary of the stay and its price | Story 10, Story 11, Story 12, Story 13 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo picture on left. Right: "Become a Host" link, globe icon button, menu button with profile picture |
| Hero | Hero, ServiceTab | Background photo (home page background picture.png). Title: "Start Your Trip with Airbnb". 5 service tabs with icons: "All" (selected), "Homes", "Hotels", "Experiences", "Services". Search bar with 4 fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", and round search button |
| Your reservations | ReservationCard | 4 reservation cards in one row (scrolls sideways). Each card: title "Your reservation", picture, status "CANCELED", stay name "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D" |
| Stay in Seoul | StayCard, Tag | Title: "Stay in Seoul". 4 chips: "Hotels" (selected), "Motel", "Guesthouse", "Resort". 12 stay cards in 3 rows of 4: "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", rating 4.91 |
| Inspiration | Inspiration | Title: "Inspiration for future getaways". 8 tabs: "Popular" (selected), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". 17 place links in 6 columns (see data section). Button: "Show more" |
| Footer | Footer | 3 link columns: "Support", "Hosting", "Airbnb" (see data section for links). Bottom line: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW", 3 social icons |

#### Listing Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo picture on left. Middle: search pill with "Anywhere", "Any week", "Add guests" and round search button. Right: "Become a Host" link, globe icon button, menu button with profile picture |
| Title row | Text, Button | Stay title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길". Right: "공유하기" button with share icon, "저장" button with heart icon |
| Photos | Image, Button | 1 big picture on left, 4 small pictures in 2 rows of 2 on right. "사진 모두 보기" button on last picture |
| Summary | Text | Title: "Entire home in Gangneung-si, South Korea". Small text: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Guest favourite box | Image, Text, Rating | "Guest favourite" between two leaf pictures. Text: "One of the most loved homes on Airbnb, according to guests". Rating: "4.98" with 5 stars. "487" "Reviews" |
| Highlights | Image, Text | 5 rows, each with small picture, title and one line of text. Line: "Learn more about summaries" with info icon |
| Translation notice | Text, Link | Grey box: "Some info has been automatically translated." with "Show original" link |
| About this place | Text, Button | First lines of stay text. "Show more" button |
| Where you'll sleep | Card | Title: "Where you'll sleep". 2 bedroom cards (picture, name, bed) |
| Reservation card | Card, Button, Link | Old price "$500" crossed out, price "$440" "night". Rating: "4.99", "337 reviews". Boxes: "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest". "Reserve" button. Small text: "You won't be charged yet". 4 price lines. "Total before taxes" "$2,400". Under card: "리스팅 신고하기" link with flag icon |
| Inspiration | Inspiration | Same as Home page |
| Footer | Footer | Same as Home page |

#### Booking Confirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Header | Logo picture on left. Right: "Become a Host" link, globe icon button, menu button with profile picture |
| Title row | Button, Text | Round back button with arrow. Big title: "Confirm and pay" |
| Step 1 box | Radio, Button | Title: "1. Choose when to pay". 3 choices with round radio button each. "Next" button |
| Step 2 box | Text | Title: "2. Add a payment method" |
| Step 3 box | Text | Title: "3. Review your reservation" |
| Summary card | Image, Text, Button, Link | Stay picture, name: "STAY 2572", rating: "4.98 (487)", label: "Guest favourite". "Free cancellation" "Cancel before 21 January for a full refund." with "Full policy" link. "Dates" "22–24 Jan 2027" with "Change" button. "Guests" "1 adult" with "Change" button. "Price details", "Total" with "GBP" link, "Price breakdown" link |
| Notice box | Image, Text | Small diamond picture and "Rare find! This place is usually booked" |
| Inspiration | Inspiration | Same as Home page |
| Footer | Footer | Same as Home page |

### Data and actions

**Home page:**
- Search: User types in "Where" field, clicks search button. Shows only matching stay cards or "No stays found." message. Demo data only.
- Service tabs: Click to select. No other changes. Demo interaction only.
- Stay chips: Click to select. Cards don't change. Demo interaction only.
- Heart icon: Click to toggle full/empty. Not saved. Demo interaction only.
- Logo: Click to navigate to /. Real navigation.
- All other buttons and links (header buttons, place links, "Show more", footer links): Nothing happens, just show them. Demo only.

**Listing Detail page:**
- Logo: Click to navigate to /. Real navigation.
- "저장" button (heart): Click to toggle full/empty. Not saved. Demo interaction only.
- "Reserve" button: Click to navigate to /booking. Real navigation.
- All other buttons and links (header buttons, "공유하기", "사진 모두 보기", "Show more", "Learn more about summaries", "Show original", "리스팅 신고하기", footer links): Nothing happens, just show them. Demo only.

**Booking Confirmation page:**
- Logo: Click to navigate to /. Real navigation.
- Back button: Click to navigate to /listing. Real navigation.
- Payment choices: Click to select. Only one choice selected at a time. No choice selected when page opens. Demo interaction only.
- "Next" button: Shows "Thanks! This is a demo. No payment was made." Demo interaction only.
- All other buttons and links (header buttons, "More info" links, "Full policy", "Change" buttons, "GBP", "Price breakdown", footer links): Nothing happens, just show them. Demo only.

### Design rules

**Home page:**
- Page margin: 80px left and right. Inspiration and Footer sections: 48px.
- Space between sections: 80px
- Stay cards per row: 4 on computer (1440px)
- For the rest: follow Figma design

**Listing Detail page:**
- Page margin: 80px for Header, Title row and Photos. 160px for sections 4 to 10. 48px in Inspiration and Footer.
- Space between sections: 40px between Header and Title row, 80px between Photos and Summary. Left column sections split by thin line with 32px or 48px above and below.
- Space between cards: 9px between photos, 16px between bedroom cards, 24px between highlight rows
- Widest content: 1280px for Photos, 1120px for sections 4 to 10 (left column 653px, reservation card 373px)
- Cards in one row: 2 bedroom cards. Photos: 1 big picture and 4 small pictures in 2 rows of 2.
- Photos block: 567px tall
- Reservation card: 373px wide, 532px tall, 12px corners, soft shadow
- Corners: 12px on boxes and "Show more" button, 8px on bedroom pictures, "Reserve" button and grey notice box
- 250px empty space between last section and Inspiration
- Computer only (1440px)

**Booking Confirmation page:**
- Page margin: 80px in Header, 215px for Title row and two columns, 48px in Inspiration and Footer
- Space between sections: 24px between title and two columns, 80px between left column and right column
- Space between cards: 24px between step boxes, 24px between summary card and notice box
- Widest content: 1010px (left column 540px, right column 390px)
- Cards in one row: 2 columns, steps on left and summary on right
- Corners: 24px on Step 1 box and summary card, 20px on Step 2 and Step 3 boxes, 12px on notice box, 8px on "Next" button, "Change" buttons and stay picture
- Back button: 44px circle, 24px to left of title
- Step 1 box: soft shadow, no border. Other boxes: thin border, no shadow.
- 270px empty space between two columns and Inspiration
- Computer only (1440px)
