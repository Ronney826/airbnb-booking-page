import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "property-highlight" | "cancelation";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** Callout variant */
  variant?: CalloutVariant;
  /** Content for property-highlight variant */
  children?: ReactNode;
  /** Image placeholder for cancelation variant */
  image?: ReactNode;
  /** Status text for cancelation variant */
  status?: string;
  /** Stay name for cancelation variant */
  stayName?: string;
  /** Reservation code for cancelation variant */
  reservationCode?: string;
}

const CalloutIcon = () => (
  <svg width="32" height="32" viewBox="0 0 30.8792 30.3859" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z" fill="#F6D7DF"/>
    <mask id="stroke0_483_2387" fill="white">
      <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z"/>
    </mask>
    <path d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z" strokeWidth="2.38321" stroke="#D03660" mask="url(#stroke0_483_2387)"/>
    <path d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13" strokeWidth="1.1916" stroke="#D03660"/>
    <path d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981" strokeWidth="1.1916" stroke="#D03660"/>
  </svg>
);

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { variant = "property-highlight", children, image, status, stayName, reservationCode, className, ...rest },
  ref,
) {
  const classes = [
    "ds-callout",
    `ds-callout--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (variant === "cancelation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
        <div className="ds-callout__title">Your reservation</div>
        <div className="ds-callout__content">
          <div className="ds-callout__image">{image}</div>
          <div className="ds-callout__details">
            {status && <div className="ds-callout__status">{status}</div>}
            <div className="ds-callout__info">
              {stayName && <div className="ds-callout__stay-name">{stayName}</div>}
              {reservationCode && <div className="ds-callout__code">Reservation code: {reservationCode}</div>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <div className="ds-callout__text">{children}</div>
      <div className="ds-callout__icon">
        <CalloutIcon />
      </div>
    </div>
  );
});
