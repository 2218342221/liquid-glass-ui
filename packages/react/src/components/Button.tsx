import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "glass" | "primary" | "tinted" | "ghost";
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  leadingIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "glass", size = "md", iconOnly = false, leadingIcon, className, type = "button", children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={className ? `lg-btn ${className}` : "lg-btn"}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly ? "true" : "false"}
      {...rest}
    >
      {leadingIcon}
      {children}
    </button>
  );
});
