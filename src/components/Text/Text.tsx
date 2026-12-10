
import type { ReactNode } from "react";
import "./Text.css";

export type TextAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TextVariant = "body" | "body-sm" | "title";
export type TextTone = "default" | "secondary";

export interface TextProps {
  children: ReactNode;
  as?: TextAs;
  variant?: TextVariant;
  tone?: TextTone;
  id?: string;
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
}

export function Text({
  children,
  as = "span",
  variant = "body",
  tone = "default",
  id,
  lang,
  dir,
}: TextProps) {
  const Tag = as;

  return (
    <Tag
      id={id}
      lang={lang}
      dir={dir}
      className={`ds-text ds-text--${variant} ds-text--${tone}`}
      data-testid="ds-text"
    >
      {children}
    </Tag>
  );
}
