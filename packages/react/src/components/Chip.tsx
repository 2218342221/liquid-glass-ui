import React from "react";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  leadingIcon?: React.ReactNode;
}

export function Chip({ selected = false, leadingIcon, className, type = "button", children, ...rest }: ChipProps) {
  return (
    <button
      type={type}
      className={className ? `lg-chip ${className}` : "lg-chip"}
      data-selected={selected ? "true" : "false"}
      aria-pressed={selected}
      {...rest}
    >
      {leadingIcon}
      {children}
    </button>
  );
}
