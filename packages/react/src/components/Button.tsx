import React from "react";
import { CircularProgress } from "./CircularProgress";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "glass" | "primary" | "tinted" | "ghost";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  loading?: boolean;
  leadingIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "glass",
    size = "md",
    iconOnly = false,
    loading = false,
    disabled = false,
    leadingIcon,
    className,
    type = "button",
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={className ? `lg-btn ${className}` : "lg-btn"}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly ? "true" : "false"}
      {...rest}
    >
      {loading ? <CircularProgress size={14} strokeWidth={2} indeterminate label="Loading" /> : leadingIcon}
      {children}
    </button>
  );
});
