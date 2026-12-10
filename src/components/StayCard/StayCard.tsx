import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./StayCard.css";

export interface StayCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Location name (e.g., "Groveland, California") */
  location: string;
  /** Description (e.g., "Yosemite National Park") */
  description?: string;
  /** Dates (e.g., "Oct 23 - 28") */
  dates?: string;
  /** Price amount (e.g., "$289") */
  price: string;
  /** Rating (e.g., "4.91") */
  rating?: string;
  /** Whether the heart is filled (favorite) */
  favorited?: boolean;
  /** Callback when heart is clicked */
  onFavoriteClick?: () => void;
  /** Image URL for the card */
  image?: string;
}

const HeartIcon = ({ filled }: { filled?: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
      fill={filled ? "#222222" : "rgba(34, 34, 34, 0.3)"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="white"
    />
  </svg>
);

const StarIcon = () => (
  <svg width="14" height="13.36" viewBox="0 0 13.9913 13.3556" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
      fill="#222222"
    />
  </svg>
);

const EllipsesIcon = () => (
  <svg width="49" height="6" viewBox="0 0 49 6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="3" cy="3" r="3" fill="white" />
    <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
  </svg>
);

export const StayCard = forwardRef<HTMLDivElement, StayCardProps>(function StayCard(
  { location, description, dates, price, rating, favorited = false, onFavoriteClick, image, className, ...rest },
  ref,
) {
  const classes = ["ds-stay-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-stay-card" {...rest}>
      <div className="ds-stay-card__image" style={image ? { backgroundImage: `url('${image}')`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
        <button
          className="ds-stay-card__heart"
          onClick={onFavoriteClick}
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={favorited}
        >
          <HeartIcon filled={favorited} />
        </button>
        <div className="ds-stay-card__ellipses">
          <EllipsesIcon />
        </div>
      </div>
      <div className="ds-stay-card__content">
        <div className="ds-stay-card__info">
          <p className="ds-stay-card__location">{location}</p>
          {description && <p className="ds-stay-card__description">{description}</p>}
          {dates && <p className="ds-stay-card__dates">{dates}</p>}
        </div>
        <div className="ds-stay-card__price-rating">
          <div className="ds-stay-card__price">
            <span className="ds-stay-card__price-amount">{price}</span>
            <span className="ds-stay-card__price-unit"> night</span>
          </div>
          {rating && (
            <div className="ds-stay-card__rating">
              <StarIcon />
              <span>{rating}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
