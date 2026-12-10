import { forwardRef } from "react";
import type { ImgHTMLAttributes } from "react";
import "./ServiceIcon.css";

export type ServiceIconType = "all" | "homes" | "hotels" | "experiences" | "services";

export interface ServiceIconProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Icon type */
  type: ServiceIconType;
}

const iconMap: Record<ServiceIconType, string> = {
  all: "/my-assets/icons/service icon All.svg",
  homes: "/my-assets/icons/service icon Homes.svg",
  hotels: "/my-assets/icons/service icon Hotels.svg",
  experiences: "/my-assets/icons/service icon Experiences.svg",
  services: "/my-assets/icons/service icon Services.svg",
};

export const ServiceIcon = forwardRef<HTMLImageElement, ServiceIconProps>(function ServiceIcon(
  { type, className, alt = "", ...rest },
  ref,
) {
  const classes = [
    "ds-service-icon",
    `ds-service-icon--${type}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <img
      ref={ref}
      src={iconMap[type]}
      alt={alt}
      className={classes}
      data-testid="ds-service-icon"
      {...rest}
    />
  );
});
