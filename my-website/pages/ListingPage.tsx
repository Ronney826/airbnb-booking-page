// ds-page-plan: docs/plans/pages/AirbnbClone.md
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { Search } from "@/components/Search";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import { useState } from "react";
import "./ListingPage.css";

export default function ListingPage() {
  const [saved, setSaved] = useState(false);
  const handleReserve = () => { window.location.href = "/booking"; };

  return (
    <main className="page-Listing">
      {/* 1. Header */}
      <section className="page-Listing__header" data-section="header">
        <Link href="/"><img src="/my-assets/images/airbnb-logo-belo.png" alt="Airbnb" style={{height: "32px"}} /></Link>
        <div className="header__search-pill">
          <div className="search-pill__content">
            <span className="search-pill__item">Anywhere</span>
            <span className="search-pill__divider"></span>
            <span className="search-pill__item">Any week</span>
            <span className="search-pill__divider"></span>
            <span className="search-pill__item search-pill__item--light">Add guests</span>
          </div>
          <button className="search-pill__button">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.5 11.5L14 14M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="header__actions">
          <IconButton label="Profile" variant="ghost"><img src="/my-assets/icons/Button icon Profile.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
          <IconButton label="Menu" variant="ghost"><img src="/my-assets/icons/Button icon Menu.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
          <IconButton label="Search" variant="ghost"><img src="/my-assets/icons/Button icon Search.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
          <IconButton label="Redirect" variant="ghost"><img src="/my-assets/icons/Button icon Redirect.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
          <IconButton label="Previous" variant="ghost"><img src="/my-assets/icons/Button icon Previous.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
          <IconButton label="Next" variant="ghost"><img src="/my-assets/icons/Button icon Next.svg" alt="" style={{width: "20px", height: "20px"}} /></IconButton>
        </div>
      </section>

      {/* 2. Title row */}
      <section className="page-Listing__title-row" data-section="title-row">
        <Text variant="title" as="h1">Kalani's guesthouse TAHAA</Text>
        <div className="title-row__actions">
          <Button variant="secondary" size="m">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.5 9V13.5C13.5 14.0523 13.0523 14.5 12.5 14.5H3.5C2.94771 14.5 2.5 14.0523 2.5 13.5V9M8 1.5V12M3 6.5L7.64645 1.85355C7.8417 1.65829 8.1583 1.65829 8.35355 1.85355L13 6.5" stroke="#222222"/>
            </svg>
            Share
          </Button>
          <Button variant="secondary" size="m" onClick={() => setSaved(!saved)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.9999 14.3334C11.5833 11.891 15.1666 8.8912 15.1666 5.279C15.1666 4.35424 14.817 3.43003 14.1172 2.72462C13.4174 2.01972 12.5006 1.66675 11.5833 1.66675C10.6665 1.66675 9.7491 2.01972 9.04985 2.72462L7.9999 3.783L6.9505 2.72462C6.25075 2.01972 5.3339 1.66675 4.41659 1.66675C3.49977 1.66675 2.58243 2.01972 1.88317 2.72462C1.1834 3.43003 0.833252 4.35424 0.833252 5.279C0.833252 8.8912 4.41659 11.891 7.9999 14.3334Z" stroke="#222222" fill={saved ? "#222222" : "none"}/>
            </svg>
            Save
          </Button>
        </div>
      </section>

      {/* 3. Photos */}
      <section className="page-Listing__photos" data-section="photos">
        <div className="photos__grid">
          <div className="photos__big" style={{backgroundImage: "url('/my-assets/images/big pic.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
          <div className="photos__small-grid">
            <div className="photos__small" style={{backgroundImage: "url('/my-assets/images/small pic 1.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
            <div className="photos__small" style={{backgroundImage: "url('/my-assets/images/small pic 2.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
            <div className="photos__small" style={{backgroundImage: "url('/my-assets/images/small pic 3.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
            <div className="photos__small photos__small--last" style={{backgroundImage: "url('/my-assets/images/small pic 4.png')", backgroundSize: "cover", backgroundPosition: "center"}}>
              <button className="photos__show-all">View all photos</button>
            </div>
          </div>
        </div>
      </section>

      {/* Main content area with left column and reservation card */}
      <div className="page-Listing__content">
        <div className="page-Listing__left-column">
          {/* 4. Summary */}
          <section className="page-Listing__summary" data-section="summary">
            <Text variant="title" as="h2">Entire home in Gangneung-si, South Korea</Text>
            <Text variant="body" as="p">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</Text>
          </section>

          <div className="section-divider"></div>

          {/* 5. Guest favourite box */}
          <section className="page-Listing__guest-favourite" data-section="guest-favourite">
            <div className="guest-favourite__images">
              <div className="leaf-icon">🍃</div>
              <Text variant="title" as="h3">Guest favourite</Text>
              <div className="leaf-icon">🍃</div>
            </div>
            <Text variant="body" as="p">One of the most loved homes on Airbnb, according to guests</Text>
            <div className="guest-favourite__rating">
              <div className="rating__stars">⭐⭐⭐⭐⭐</div>
              <Text variant="body" as="span">4.98</Text>
              <div className="rating__reviews">
                <Text variant="body" as="span">487</Text>
                <Text variant="body" as="span">Reviews</Text>
              </div>
            </div>
          </section>

          <div className="section-divider"></div>

          {/* 6. Highlights */}
          <section className="page-Listing__highlights" data-section="highlights">
            <div className="highlight-row">
              <div className="highlight-icon">🏆</div>
              <div className="highlight-content">
                <p className="highlight-title">Top 10% of homes</p>
                <p className="highlight-text">This home is highly ranked based on ratings, reviews and reliability.</p>
              </div>
            </div>
            <div className="highlight-row">
              <div className="highlight-icon">🏖️</div>
              <div className="highlight-content">
                <p className="highlight-title">Near Anmok Beach</p>
                <p className="highlight-text">Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.</p>
              </div>
            </div>
            <div className="highlight-row">
              <div className="highlight-icon">🏠</div>
              <div className="highlight-content">
                <p className="highlight-title">Roomy home with a full kitchen</p>
                <p className="highlight-text">A roomy private home with a full kitchen gives your group space to cook and settle in.</p>
              </div>
            </div>
            <div className="highlight-row">
              <div className="highlight-icon">✨</div>
              <div className="highlight-content">
                <p className="highlight-title">Guests praise the cleanliness</p>
                <p className="highlight-text">Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.</p>
              </div>
            </div>
            <div className="highlight-row">
              <div className="highlight-icon">👤</div>
              <div className="highlight-content">
                <p className="highlight-title">Hosted by (host name)</p>
                <p className="highlight-text">Superhost · 6 years hosting</p>
              </div>
            </div>
            <Link href="#" className="highlights__learn-more">
              <span>ℹ️</span> Learn more about summaries
            </Link>
          </section>

          <div className="section-divider"></div>

          {/* 7. Translation notice */}
          <section className="page-Listing__translation" data-section="translation">
            <div className="translation-box">
              <Text variant="body" as="p">Some info has been automatically translated.</Text>
              <Link href="#">Show original</Link>
            </div>
          </section>

          <div className="section-divider"></div>

          {/* 8. About this place */}
          <section className="page-Listing__about" data-section="about">
            <Text variant="body" as="p">This is' stay 2572 ', located on the way to Anmok Coffee Street.</Text>
            <Text variant="body" as="p">We will try to provide a complete 'rest' for our guests.</Text>
            <Text variant="body" as="p">Stay 2572 provides a 40-pyeong space used by the host as a private house.</Text>
            <Text variant="body" as="p">(This is for 4 people)</Text>
            <Button variant="secondary" size="m">Show more</Button>
          </section>

          <div className="section-divider"></div>

          {/* 9. Where you'll sleep */}
          <section className="page-Listing__sleep" data-section="sleep">
            <Text variant="title" as="h2">Where you'll sleep</Text>
            <div className="bedroom-cards">
              <Card variant="default">
                <div className="bedroom-card__image" style={{backgroundImage: "url('/my-assets/images/bedroom 1.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
                <Text variant="body" as="p">Bedroom 1</Text>
                <Text variant="body" as="p">1 queen bed</Text>
              </Card>
              <Card variant="default">
                <div className="bedroom-card__image" style={{backgroundImage: "url('/my-assets/images/bedroom 2.png')", backgroundSize: "cover", backgroundPosition: "center"}}></div>
                <Text variant="body" as="p">Bedroom 2</Text>
                <Text variant="body" as="p">1 queen bed</Text>
              </Card>
            </div>
          </section>
        </div>

        {/* 10. Reservation card */}
        <aside className="page-Listing__reservation-card" data-section="reservation-card">
          <div className="reservation-card__price">
            <span className="old-price">$500</span>
            <Text variant="title" as="span">$440</Text>
            <Text variant="body" as="span"> night</Text>
          </div>
          <div className="reservation-card__rating">
            <span>⭐</span>
            <Text variant="body" as="span">4.99</Text>
            <Text variant="body" as="span">·</Text>
            <Link href="#">337 reviews</Link>
          </div>
          <div className="reservation-card__boxes">
            <div className="reservation-box">
              <span className="box-label">CHECK-IN</span>
              <Text variant="body" as="span">2/6/2023</Text>
            </div>
            <div className="reservation-box">
              <span className="box-label">CHECKOUT</span>
              <Text variant="body" as="span">2/11/2023</Text>
            </div>
            <div className="reservation-box">
              <span className="box-label">GUESTS</span>
              <Text variant="body" as="span">1 guest</Text>
            </div>
          </div>
          <Button variant="primary" size="l" onClick={handleReserve}>Reserve</Button>
          <p className="reservation-card__note">You won't be charged yet</p>
          <div className="reservation-card__price-lines">
            <div className="price-line">
              <Text variant="body" as="span">500 x 5 nights</Text>
              <Text variant="body" as="span">$2,500</Text>
            </div>
            <div className="price-line">
              <Text variant="body" as="span">Long stay discount</Text>
              <Text variant="body" as="span">-$300</Text>
            </div>
            <div className="price-line">
              <Text variant="body" as="span">Cleaning fee</Text>
              <Text variant="body" as="span">$200</Text>
            </div>
            <div className="price-line">
              <Text variant="body" as="span">Service fee</Text>
              <Text variant="body" as="span">$0</Text>
            </div>
          </div>
          <div className="reservation-card__total">
            <Text variant="body" as="span">Total before taxes</Text>
            <Text variant="title" as="span">$2,400</Text>
          </div>
          <Link href="#" className="reservation-card__report">
            <span>🚩</span> 리스팅 신고하기
          </Link>
        </aside>
      </div>

      {/* 11. Inspiration */}
      <section className="page-Listing__inspiration" data-section="inspiration">
        <Text variant="title" as="h2">Inspiration for future getaways</Text>
        <Tabs variant="line" size="md">
          Popular Arts & culture Beach Mountains Outdoors Things to do Travel tips & inspiration Airbnb-friendly apartments
        </Tabs>
        <Text variant="body" as="p">Washington · Apartment rentals West Palm Beach · Cottage rentals Savannah · Villa rentals Manhattan · Vacation rentals Kansas City · Apartment rentals Destin · House rentals Amsterdam · Cabin rentals St. Petersburg · Vacation rentals Las Vegas · House rentals Cartagena · Villa rentals Milan · Condo rentals Pocono Mountains · Monthly Rentals Sacramento · Apartment rentals Jersey City · House rentals Broken Bow · Cottage rentals Osaka · House rentals Sarasota · House rentals</Text>
        <Button variant="secondary" size="m">Show more</Button>
      </section>

      {/* 12. Footer */}
      <footer className="page-Listing__footer" data-section="footer">
        <div className="footer__columns">
          <div className="footer__column">
            <Text variant="body" as="h3">Support</Text>
            <Link href="#">Help Center</Link>
            <Link href="#">Get help with a safety issue</Link>
            <Link href="#">AirCover</Link>
            <Link href="#">Travel insurance</Link>
            <Link href="#">Anti-discrimination</Link>
            <Link href="#">Disability support</Link>
            <Link href="#">Cancellation options</Link>
            <Link href="#">Report neighborhood concern</Link>
          </div>
          <div className="footer__column">
            <Text variant="body" as="h3">Hosting</Text>
            <Link href="#">Airbnb your home</Link>
            <Link href="#">Airbnb your hotel</Link>
            <Link href="#">Airbnb your experience</Link>
            <Link href="#">Airbnb your service</Link>
            <Link href="#">AirCover for Hosts</Link>
            <Link href="#">Earnings Protection</Link>
            <Link href="#">Hosting resources</Link>
            <Link href="#">Community Center</Link>
            <Link href="#">Hosting responsibly</Link>
            <Link href="#">Airbnb-friendly apartments</Link>
            <Link href="#">Join a free hosting class</Link>
            <Link href="#">Find a co‑host</Link>
            <Link href="#">Refer a host</Link>
          </div>
          <div className="footer__column">
            <Text variant="body" as="h3">Airbnb</Text>
            <Link href="#">2026 Summer Release</Link>
            <Link href="#">Newsroom</Link>
            <Link href="#">Careers</Link>
            <Link href="#">Investors</Link>
            <Link href="#">Gift cards</Link>
            <Link href="#">Airbnb.org emergency stays</Link>
          </div>
        </div>
        <div className="footer__bottom">
          <Text variant="body" as="p">© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW</Text>
        </div>
      </footer>
    </main>
  );
}
