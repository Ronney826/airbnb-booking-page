import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Logo element */
  logo?: ReactNode;
  /** Dropdown content */
  dropdown?: ReactNode;
  /** Login section content */
  login?: ReactNode;
  /** Profile button click handler */
  onProfileClick?: () => void;
  /** Menu button click handler */
  onMenuClick?: () => void;
  /** Search button click handler */
  onSearchClick?: () => void;
  /** Redirect button click handler */
  onRedirectClick?: () => void;
  /** Previous button click handler */
  onPreviousClick?: () => void;
  /** Next button click handler */
  onNextClick?: () => void;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  { logo, dropdown, login, onProfileClick, onMenuClick, onSearchClick, onRedirectClick, onPreviousClick, onNextClick, className, ...rest },
  ref,
) {
  const classes = [
    "ds-navigation",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      <div className="ds-navigation__logo">
        {logo || <img src="/my-assets/images/airbnb-logo-belo.png" alt="Airbnb" className="ds-navigation__logo-img" />}
      </div>
      <div className="ds-navigation__dropdown">
        {dropdown || (
          <div className="ds-navigation__dropdown-content">
            <span className="ds-navigation__dropdown-item">Anywhere</span>
            <span className="ds-navigation__dropdown-divider"></span>
            <span className="ds-navigation__dropdown-item">Any week</span>
            <span className="ds-navigation__dropdown-divider"></span>
            <span className="ds-navigation__dropdown-item ds-navigation__dropdown-item--light">Add guests</span>
            <button className="ds-navigation__dropdown-search" aria-label="Search" onClick={onSearchClick}>
              <img src="/my-assets/icons/Button icon Search.svg" alt="" className="ds-navigation__icon" />
            </button>
          </div>
        )}
      </div>
      <div className="ds-navigation__login">
        {login || (
          <>
            <a href="#" className="ds-navigation__link">Become a Host</a>
            <button className="ds-navigation__icon-button" aria-label="Profile" onClick={onProfileClick}>
              <img src="/my-assets/icons/Button icon Profile.svg" alt="" className="ds-navigation__icon" />
            </button>
            <button className="ds-navigation__icon-button" aria-label="Menu" onClick={onMenuClick}>
              <img src="/my-assets/icons/Button icon Menu.svg" alt="" className="ds-navigation__icon" />
            </button>
            <button className="ds-navigation__icon-button" aria-label="Search" onClick={onSearchClick}>
              <img src="/my-assets/icons/Button icon Search.svg" alt="" className="ds-navigation__icon" />
            </button>
            <button className="ds-navigation__icon-button" aria-label="Redirect" onClick={onRedirectClick}>
              <img src="/my-assets/icons/Button icon Redirect.svg" alt="" className="ds-navigation__icon" />
            </button>
            <button className="ds-navigation__icon-button" aria-label="Previous" onClick={onPreviousClick}>
              <img src="/my-assets/icons/Button icon Previous.svg" alt="" className="ds-navigation__icon" />
            </button>
            <button className="ds-navigation__icon-button" aria-label="Next" onClick={onNextClick}>
              <img src="/my-assets/icons/Button icon Next.svg" alt="" className="ds-navigation__icon" />
            </button>
          </>
        )}
      </div>
    </nav>
  );
});
