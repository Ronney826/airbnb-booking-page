// ds-page-plan: docs/plans/pages/AirbnbClone.md a6771b3f62d775af57a79fdac3cf80258c4587b0f1ce9a529f744c419e2115f8
import { Button } from "@/components/Button";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import { useState } from "react";
import "./BookingPage.css";

export default function BookingPage() {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const handleNext = () => { alert("Thanks! This is a demo. No payment was made."); };
  const handleBack = () => { window.location.href = "/listing"; };

  return (
    <main className="page-Booking">
      {/* 1. Header */}
      <section className="page-Booking__header" data-section="header">
        <Link href="/"><img src="/my-assets/images/airbnb-logo-belo.png" alt="Airbnb" style={{height: "32px"}} /></Link>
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
      <section className="page-Booking__title-row" data-section="title-row">
        <button className="back-button" onClick={handleBack} aria-label="Go back">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.5 15L7.5 10L12.5 5" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <Text variant="title" as="h1">Confirm and pay</Text>
      </section>

      {/* Main content with two columns */}
      <div className="page-Booking__content">
        {/* Left column - Steps */}
        <div className="page-Booking__steps">
          {/* Step 1 */}
          <section className="booking-step booking-step--open" data-section="step-1">
            <Text variant="title" as="h2">1. Choose when to pay</Text>
            <div className="payment-options">
              <label className={`payment-option ${selectedPayment === 'now' ? 'payment-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="now"
                  checked={selectedPayment === 'now'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <div className="payment-option__content">
                  <div className="payment-option__title">
                    <Text variant="body" as="p">Pay £340.91 now</Text>
                  </div>
                </div>
              </label>
              <label className={`payment-option ${selectedPayment === 'later' ? 'payment-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="later"
                  checked={selectedPayment === 'later'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <div className="payment-option__content">
                  <div className="payment-option__title">
                    <Text variant="body" as="p">Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees.</Text>
                  </div>
                  <Link href="#" className="payment-option__link">More info</Link>
                </div>
              </label>
              <label className={`payment-option ${selectedPayment === 'klarna' ? 'payment-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="klarna"
                  checked={selectedPayment === 'klarna'}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                />
                <div className="payment-option__content">
                  <div className="payment-option__title">
                    <Text variant="body" as="p">Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status.</Text>
                  </div>
                  <Link href="#" className="payment-option__link">More info</Link>
                </div>
              </label>
            </div>
            <Button variant="primary" size="m" onClick={handleNext}>Next</Button>
          </section>

          {/* Step 2 */}
          <section className="booking-step booking-step--closed" data-section="step-2">
            <Text variant="title" as="h2">2. Add a payment method</Text>
          </section>

          {/* Step 3 */}
          <section className="booking-step booking-step--closed" data-section="step-3">
            <Text variant="title" as="h2">3. Review your reservation</Text>
          </section>
        </div>

        {/* Right column - Summary and Notice */}
        <div className="page-Booking__sidebar">
          {/* Summary card */}
          <aside className="summary-card" data-section="summary-card">
            <div className="summary-card__image"></div>
            <div className="summary-card__content">
              <Text variant="title" as="h3">STAY 2572</Text>
              <div className="summary-card__rating">
                <span>⭐</span>
                <Text variant="body" as="span">4.98 (487)</Text>
              </div>
              <div className="summary-card__label">
                <Text variant="body" as="p">Guest favourite</Text>
              </div>
              <div className="summary-card__cancellation">
                <Text variant="body" as="p">Free cancellation</Text>
                <Text variant="body" as="p">Cancel before 21 January for a full refund. <Link href="#">Full policy</Link></Text>
              </div>
              <div className="summary-card__details">
                <div className="summary-card__detail-row">
                  <span className="detail-label"><Text variant="body" as="span">Dates</Text></span>
                  <Text variant="body" as="span">22–24 Jan 2027</Text>
                  <Button variant="secondary" size="s">Change</Button>
                </div>
                <div className="summary-card__detail-row">
                  <span className="detail-label"><Text variant="body" as="span">Guests</Text></span>
                  <Text variant="body" as="span">1 adult</Text>
                  <Button variant="secondary" size="s">Change</Button>
                </div>
              </div>
              <div className="summary-card__price">
                <Text variant="title" as="h4">Price details</Text>
                <div className="price-line">
                  <Text variant="body" as="span">2 nights x £170.46</Text>
                  <Text variant="body" as="span">£340.91</Text>
                </div>
                <div className="price-line price-line--total">
                  <Text variant="body" as="span">Total <Link href="#">GBP</Link></Text>
                  <Text variant="title" as="span">£340.91</Text>
                </div>
                <Link href="#" className="price-breakdown">Price breakdown</Link>
              </div>
            </div>
          </aside>

          {/* Notice box */}
          <div className="notice-box" data-section="notice-box">
            <div className="notice-box__icon">💎</div>
            <Text variant="body" as="p">Rare find! This place is usually booked</Text>
          </div>
        </div>
      </div>

      {/* 8. Inspiration */}
      <section className="page-Booking__inspiration" data-section="inspiration">
        <Text variant="title" as="h2">Inspiration for future getaways</Text>
        <Tabs variant="line" size="md">
          Popular Arts & culture Beach Mountains Outdoors Things to do Travel tips & inspiration Airbnb-friendly apartments
        </Tabs>
        <Text variant="body" as="p">Washington · Apartment rentals West Palm Beach · Cottage rentals Savannah · Villa rentals Manhattan · Vacation rentals Kansas City · Apartment rentals Destin · House rentals Amsterdam · Cabin rentals St. Petersburg · Vacation rentals Las Vegas · House rentals Cartagena · Villa rentals Milan · Condo rentals Pocono Mountains · Monthly Rentals Sacramento · Apartment rentals Jersey City · House rentals Broken Bow · Cottage rentals Osaka · House rentals Sarasota · House rentals</Text>
        <Button variant="secondary" size="m">Show more</Button>
      </section>

      {/* 9. Footer */}
      <footer className="page-Booking__footer" data-section="footer">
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