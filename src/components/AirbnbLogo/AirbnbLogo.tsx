import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./AirbnbLogo.css";

export interface AirbnbLogoProps extends HTMLAttributes<HTMLDivElement> {
  /** Logo width in pixels */
  width?: number;
  /** Logo height in pixels (auto-calculated if not provided) */
  height?: number;
}

export const AirbnbLogo = forwardRef<HTMLDivElement, AirbnbLogoProps>(function AirbnbLogo(
  { width = 120, height, className, style, ...rest },
  ref,
) {
  const calculatedHeight = height || (width * 375) / 1200;

  return (
    <div
      ref={ref}
      className={`ds-airbnb-logo ${className || ""}`}
      style={{ width, height: calculatedHeight, ...style }}
      data-testid="ds-airbnb-logo"
      {...rest}
    >
      <img
        src="/my-assets/images/airbnb-logo-belo.png"
        alt="Airbnb"
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>
  );
});
