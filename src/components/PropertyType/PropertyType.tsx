import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./PropertyType.css";

export interface PropertyTypeProps extends HTMLAttributes<HTMLButtonElement> {
  /** Icon to display (SVG element) */
  icon?: ReactNode;
  /** Label text */
  children: ReactNode;
  /** Whether this property type is selected */
  selected?: boolean;
}

export const PropertyType = forwardRef<HTMLButtonElement, PropertyTypeProps>(function PropertyType(
  { icon, children, selected = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-property-type",
    selected && "ds-property-type--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-property-type"
      aria-pressed={selected}
      {...rest}
    >
      {icon && <span className="ds-property-type__icon">{icon}</span>}
      <span className="ds-property-type__label">{children}</span>
    </button>
  );
});
