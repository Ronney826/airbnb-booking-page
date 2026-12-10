# Spec: Airbnb Clone

## User stories

### Story 1 — View Home Page (Priority: P1)

As a visitor, I want to see the home page with search, reservations, and stays so that I can start my trip planning.

Why P1: This is the main entry point described in the documents.

Acceptance scenarios:

1. Given I am a visitor, When I navigate to /, Then I see the home page with Header, Hero, Your reservations, Stay in Seoul, Inspiration, and Footer sections.
2. Given I am on the home page, When I look at the Hero section, Then I see the title "Start Your Trip with Airbnb", 5 service tabs with icons (All selected), and a search bar with "Where", "Check-in", "Check-out", "Who" fields and a round search button.
3. Given I am on the home page, When I look at the Your reservations section, Then I see 4 reservation cards in a horizontal scrollable row, each showing "Your reservation", "CANCELED", stay name, and reservation code.
4. Given I am on the home page, When I look at the Stay in Seoul section, Then I see the title "Stay in Seoul", 4 chips with "Hotels" selected, and 12 stay cards in 3 rows of 4 showing Groveland, California details.
5. Given I am on the home page, When I look at the Inspiration section, Then I see the title "Inspiration for future getaways", 8 tabs with "Popular" selected, 17 place links in 6 columns, and a "Show more" button.
6. Given I am on the home page, When I look at the Footer, Then I see 3 link columns (Support, Hosting, Airbnb) with detailed links and bottom line with copyright and additional links.

### Story 2 — Search for Stays (Priority: P1)

As a visitor, I want to search for stays by location so that I can find accommodations in my desired place.

Why P1: Search is a core feature described in the documents.

Acceptance scenarios:

1. Given I am on the home page, When I type a place in the "Where" field and click the search button, Then only stay cards matching that place are shown.
2. Given I am on the home page, When I search for a place with no matching stays, Then I see the message "No stays found."

### Story 3 — Interact with Service Tabs (Priority: P2)

As a visitor, I want to select different service tabs so that I can view different types of accommodations.

Acceptance scenarios:

1. Given I am on the home page, When I click a service tab (All, Homes, Hotels, Experiences, Services), Then that tab becomes selected and no other changes occur.

### Story 4 — Interact with Stay Chips (Priority: P2)

As a visitor, I want to select different stay type chips so that I can filter stays by type.

Acceptance scenarios:

1. Given I am on the home page in the Stay in Seoul section, When I click a chip (Hotels, Motel, Guesthouse, Resort), Then that chip becomes selected and the stay cards do not change.

### Story 5 — Toggle Heart on Stay Cards (Priority: P2)

As a visitor, I want to toggle the heart icon on stay cards so that I can mark stays I like.

Acceptance scenarios:

1. Given I am on the home page, When I click the heart icon on a stay card, Then the heart toggles between full and empty. The preference is not saved after page reload.

### Story 6 — Navigate with Logo (Priority: P2)

As a visitor, I want to click the logo so that I can return to the home page.

Acceptance scenarios:

1. Given I am on any page, When I click the logo in the Header, Then I navigate to /.

### Story 7 — View Listing Detail Page (Priority: P1)

As a visitor, I want to see the listing detail page with photos, details, bedrooms and price so that I can learn more about a specific stay.

Why P1: This is the second page described in the documents.

Acceptance scenarios:

1. Given I am a visitor, When I navigate to /listing, Then I see the listing detail page with Header, Title row, Photos, Summary, Guest favourite box, Highlights, Translation notice, About this place, Where you'll sleep, Reservation card, Inspiration, and Footer sections.
2. Given I am on the listing detail page, When I look at the Photos section, Then I see 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, with a "사진 모두 보기" button.
3. Given I am on the listing detail page, When I look at the Reservation card, Then I see the stay picture, name "STAY 2572", rating "4.98 (487)", price lines, and a "Reserve" button.

### Story 8 — Toggle Heart on Listing Detail (Priority: P2)

As a visitor, I want to toggle the heart icon on the listing detail page so that I can mark this stay as a favorite.

Acceptance scenarios:

1. Given I am on the listing detail page, When I click the "저장" button with the heart icon, Then the heart toggles between full and empty. The preference is not saved after page reload.

### Story 9 — Navigate to Booking from Listing (Priority: P1)

As a visitor, I want to click the "Reserve" button on the listing detail page so that I can proceed to booking.

Acceptance scenarios:

1. Given I am on the listing detail page, When I click the "Reserve" button in the Reservation card, Then I navigate to /booking.

### Story 10 — View Booking Confirmation Page (Priority: P1)

As a visitor, I want to see the booking confirmation page with steps to confirm and pay, next to a summary of the stay and its price so that I can complete my booking.

Why P1: This is the third page described in the documents.

Acceptance scenarios:

1. Given I am a visitor, When I navigate to /booking, Then I see the booking confirmation page with Header, Title row, Step 1 box, Step 2 box, Step 3 box, Summary card, Notice box, Inspiration, and Footer sections.
2. Given I am on the booking confirmation page, When I look at Step 1, Then I see 3 payment choices with radio buttons and a "Next" button.
3. Given I am on the booking confirmation page, When I look at the Summary card, Then I see the stay picture, name "STAY 2572", rating "4.98 (487)", dates, guests, and price details.

### Story 11 — Select Payment Option (Priority: P2)

As a visitor, I want to select a payment option so that I can choose how to pay for my booking.

Acceptance scenarios:

1. Given I am on the booking confirmation page, When I click a payment choice in Step 1, Then that choice becomes selected and only one choice is selected at a time. No choice is selected when the page opens.

### Story 12 — Submit Booking Demo (Priority: P2)

As a visitor, I want to click the "Next" button so that I can see a demo confirmation message.

Acceptance scenarios:

1. Given I am on the booking confirmation page, When I click the "Next" button in Step 1, Then I see the message "Thanks! This is a demo. No payment was made."

### Story 13 — Navigate Back from Booking (Priority: P2)

As a visitor, I want to click the back button on the booking page so that I can return to the listing detail page.

Acceptance scenarios:

1. Given I am on the booking confirmation page, When I click the back button in the Title row, Then I navigate to /listing.

## Edge cases

- When searching for a place with no matching stays, show "No stays found." message.
- Reservation cards row scrolls horizontally because the 4th card doesn't fit on screen.

## Functional requirements

- FR-001: The site MUST display the home page at route / with all sections described in the documents.
- FR-002: Users MUST be able to search for stays by typing in the "Where" field and clicking the search button.
- FR-003: Users MUST be able to select service tabs (All, Homes, Hotels, Experiences, Services) with visual feedback.
- FR-004: Users MUST be able to select stay type chips (Hotels, Motel, Guesthouse, Resort) with visual feedback.
- FR-005: Users MUST be able to toggle heart icons on stay cards between full and empty states.
- FR-006: Users MUST be able to click the logo to navigate to /.
- FR-007: The site MUST display 12 identical stay cards showing Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91.
- FR-008: The site MUST display 4 identical reservation cards showing tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D.

## Key entities

- Stay card: location (Groveland, California), description (Yosemite National Park), dates (Oct 23 - 28), price ($289 night), rating (4.91), heart icon state (full/empty)
- Reservation card: stay name (tiny house, tiny farm), status (CANCELED), reservation code (XMPQKAPZ6D)

## Success criteria

- SC-001: Home page loads at / with all 6 sections visible.
- SC-002: Search functionality filters stay cards by location or shows "No stays found." message.
- SC-003: Service tabs, stay chips, and heart icons respond to user interaction with visual feedback.

## Clarifications

### Session 2026-12-08

- Q: What is the name of this project? → A: Airbnb Clone (chosen in chat)
- Q: Describe the project in one sentence → A: An Airbnb-like website for booking stays (chosen in chat)
- Q: Who are the main users? → A: Travelers looking for stays (chosen in chat)
- Q: What do users want to accomplish? → A: Find and book stays (chosen in chat)
- Q: What are the key design or functionality principles? → A: Simple and intuitive (chosen in chat)
- Q: How should the website communicate with users? → A: Friendly and helpful (chosen in chat)
- Q: What are the mood words for the design? → A: Clean, modern, welcoming (chosen in chat)
- Q: What features or pages are explicitly out of scope? → A: User accounts and login, Payment processing, Host dashboard (chosen in chat)
