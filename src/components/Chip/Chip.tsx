import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Chip.css";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Chip label text */
  children: React.ReactNode;
  /** Whether the chip is selected */
  selected?: boolean;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { children, selected = false, className, ...rest },
  ref,
) {
  const classes = [
    "ds-chip",
    selected && "ds-chip--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chip"
      aria-pressed={selected}
      {...rest}
    >
      {children}
    </button>
  );
});
