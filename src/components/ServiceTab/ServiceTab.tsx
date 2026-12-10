import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { ServiceIcon } from "@/components/ServiceIcon";
import "./ServiceTab.css";

export type ServiceTabIcon = "all" | "homes" | "hotels" | "experiences" | "services";

export interface ServiceTabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon type */
  icon: ServiceTabIcon;
  /** Label text */
  label: string;
  /** Whether the tab is selected */
  selected?: boolean;
}

export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  { icon, label, selected = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-service-tab",
    selected && "ds-service-tab--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-service-tab"
      aria-pressed={selected}
      {...rest}
    >
      <span className="ds-service-tab__icon">
        <ServiceIcon type={icon} />
      </span>
      <span className="ds-service-tab__label">{label}</span>
      {selected && <span className="ds-service-tab__underline" />}
    </button>
  );
});
