import React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  selected?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { size = "md", selected, className, type = "button", children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={className ? `lg-icon-btn ${className}` : "lg-icon-btn"}
      data-size={size}
      aria-pressed={selected}
      {...rest}
    >
      {children}
    </button>
  );
});
