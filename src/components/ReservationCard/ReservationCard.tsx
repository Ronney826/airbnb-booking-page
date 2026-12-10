import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ReservationCard.css";

export interface ReservationCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Reservation title (e.g., "Your reservation") */
  title?: string;
  /** Status text (e.g., "CANCELED") */
  status?: string;
  /** Property name (e.g., "tiny house, tiny farm") */
  propertyName?: string;
  /** Reservation code (e.g., "XMPQKAPZ6D") */
  reservationCode?: string;
}

export const ReservationCard = forwardRef<HTMLDivElement, ReservationCardProps>(function ReservationCard(
  { title = "Your reservation", status = "CANCELED", propertyName = "tiny house, tiny farm", reservationCode = "XMPQKAPZ6D", className, ...rest },
  ref,
) {
  const classes = ["ds-reservation-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-reservation-card" {...rest}>
      <p className="ds-reservation-card__title">{title}</p>
      <div className="ds-reservation-card__content">
        <div className="ds-reservation-card__image" />
        <div className="ds-reservation-card__details">
          {status && <p className="ds-reservation-card__status">{status}</p>}
          <div className="ds-reservation-card__info">
            <p className="ds-reservation-card__property-name">{propertyName}</p>
            <p className="ds-reservation-card__code">Reservation code: {reservationCode}</p>
          </div>
        </div>
      </div>
    </div>
  );
});
