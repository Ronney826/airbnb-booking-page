---
kind: page
site: AirbnbClone
revision: 17
status: approved
source_ref: my-docs/specs/plan.md; my-docs/inbox/page-1-home01.md; my-website/figma/Home.png
facts_complete: true
open_questions: 0
---

# Website assembly plan - All 3 pages

```page-spec
{
  "title": "Airbnb Clone",
  "locale": "en",
  "catalog": {
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "Button": {
      "codeHash": "949dc0be96a7fc2df0376c987530fb9312dfeac5677c800fa69610d98137e055",
      "cssHash": "8dd12aea9bb97d5fc2738d30aed0fe32acd6b8529e9c12bf798268c702ace99d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7edb7bfd2c229a84a136f9c4be53a14225b87cd0bbd6cdb342c7daea6fe5fe79"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "Card": {
      "codeHash": "a76da919c9cbb7437cf3d13b85b05222a4d3f1d7f8fc39d1d177a146291ef41a",
      "cssHash": "7faf0c9d4baaa83ed216dc05f57e6da907ae463d6dae1f424e966ab896bfe1e2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    },
    "Text": {
      "codeHash": "7fb80f79d7b66f47c852ccebfcc602d20c7e2d182176cf47d71a96cf99dc3f1c",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "db71e805feb89bc84b0832d1480902552e35671c9ed5c0445ab414f6cedf45a6"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md, my-docs/specs/spec.md, my-website/figma/Home.png",
      "responsive": "1440px desktop",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {"href": "/"},
              "children": ["Airbnb"],
              "states": ["default"]
            },
            {
              "id": "become-host",
              "component": "Link",
              "props": {},
              "children": ["Become a Host"],
              "states": ["default"]
            },
            {
              "id": "globe-icon",
              "component": "IconButton",
              "props": {"label": "Language", "variant": "ghost"},
              "states": ["default"]
            },
            {
              "id": "menu-button",
              "component": "IconButton",
              "props": {"label": "Menu", "variant": "ghost"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h1"},
              "children": ["Start Your Trip with Airbnb"],
              "states": ["default"]
            },
            {
              "id": "service-tabs",
              "component": "Tabs",
              "props": {"variant": "line", "size": "md"},
              "children": ["All", "Homes", "Hotels", "Experiences", "Services"],
              "states": ["default"]
            },
            {
              "id": "search-bar",
              "component": "Search",
              "props": {"size": "md", "placeholder": "Where"},
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservation-card-1",
              "component": "Card",
              "props": {"variant": "default"},
              "children": ["Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "stay-in-seoul",
          "items": [
            {
              "id": "stay-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h2"},
              "children": ["Stay in Seoul"],
              "states": ["default"]
            },
            {
              "id": "stay-chips",
              "component": "Tag",
              "props": {"tone": "neutral", "size": "md"},
              "children": ["Hotels", "Motel", "Guesthouse", "Resort"],
              "states": ["default"]
            },
            {
              "id": "stay-card-1",
              "component": "Card",
              "props": {"variant": "default"},
              "children": ["Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", "4.91"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h2"},
              "children": ["Inspiration for future getaways"],
              "states": ["default"]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {"variant": "line", "size": "md"},
              "children": ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"],
              "states": ["default"]
            },
            {
              "id": "inspiration-places",
              "component": "Text",
              "props": {"variant": "body", "as": "p"},
              "children": ["Washington · Apartment rentals", "West Palm Beach · Cottage rentals", "Savannah · Villa rentals", "Manhattan · Vacation rentals", "Kansas City · Apartment rentals", "Destin · House rentals", "Amsterdam · Cabin rentals", "St. Petersburg · Vacation rentals", "Las Vegas · House rentals", "Cartagena · Villa rentals", "Milan · Condo rentals", "Pocono Mountains · Monthly Rentals", "Sacramento · Apartment rentals", "Jersey City · House rentals", "Broken Bow · Cottage rentals", "Osaka · House rentals", "Sarasota · House rentals"],
              "states": ["default"]
            },
            {
              "id": "show-more",
              "component": "Button",
              "props": {"variant": "secondary", "size": "m"},
              "children": ["Show more"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support",
              "component": "Link",
              "props": {},
              "children": ["Help Center", "Get help with a safety issue", "AirCover", "Travel insurance", "Anti-discrimination", "Disability support", "Cancellation options", "Report neighborhood concern"],
              "states": ["default"]
            },
            {
              "id": "footer-hosting",
              "component": "Link",
              "props": {},
              "children": ["Airbnb your home", "Airbnb your hotel", "Airbnb your experience", "Airbnb your service", "AirCover for Hosts", "Earnings Protection", "Hosting resources", "Community Center", "Hosting responsibly", "Airbnb-friendly apartments", "Join a free hosting class", "Find a co‑host", "Refer a host"],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb",
              "component": "Link",
              "props": {},
              "children": ["2026 Summer Release", "Newsroom", "Careers", "Investors", "Gift cards", "Airbnb.org emergency stays"],
              "states": ["default"]
            },
            {
              "id": "footer-bottom",
              "component": "Text",
              "props": {"variant": "body", "as": "p"},
              "children": ["© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW"],
              "states": ["default"]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "my-docs/specs/plan.md, my-docs/specs/spec.md, my-website/figma/Listing.png",
      "responsive": "1440px desktop",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {"href": "/"},
              "children": ["Airbnb Logo"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "stay-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h1"},
              "children": ["서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길"],
              "states": ["default"]
            },
            {
              "id": "reserve-button",
              "component": "Button",
              "props": {"variant": "primary", "size": "m"},
              "children": ["Reserve"],
              "states": ["default"],
              "bindings": {"onClick": {"name": "handleReserve", "purpose": "Navigate to /booking"}}
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking Confirmation",
      "evidence": "my-docs/specs/plan.md, my-docs/specs/spec.md, my-website/figma/Booking.png",
      "responsive": "1440px desktop",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {"href": "/"},
              "children": ["Airbnb Logo"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "page-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h1"},
              "children": ["Confirm and pay"],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "step-1",
          "items": [
            {
              "id": "step-1-title",
              "component": "Text",
              "props": {"variant": "title", "as": "h2"},
              "children": ["1. Choose when to pay"],
              "states": ["default"]
            },
            {
              "id": "next-button",
              "component": "Button",
              "props": {"variant": "primary", "size": "m"},
              "children": ["Next"],
              "states": ["default"],
              "bindings": {"onClick": {"name": "handleNext", "purpose": "Show demo message"}}
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | my-docs/specs/plan.md, my-docs/specs/spec.md, Figma screens | 3 pages: Home (/), Listing Detail (/listing), Booking Confirmation (/booking) with all sections from specs | Confirmed |
| Parts, public props, eligible scope and versions | Catalog shows all parts as approved | Use existing components (Button, Card, Text, Link, IconButton, Search, Tabs, Tag) | Confirmed |
| Routes, events, and real/demo outcomes | my-docs/specs/spec.md user stories | Home: search filters stays, tabs/chips toggle, heart toggles. Listing: Reserve button goes to /booking. Booking: Next button shows demo message. Logo goes to /. | Confirmed |
| Layout tokens, viewports and responsive behavior | my-docs/inbox/page-1-home.md design rules | All pages 1440px desktop only. Home: 80px margins (48px for Inspiration/Footer). | Confirmed |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | All 3 pages included in plan | Accepted | answered |
