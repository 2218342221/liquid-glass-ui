import React from "react";

export interface FABProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label?: React.ReactNode;
  variant?: "primary" | "glass";
}

export function FAB({ icon, label, variant = "primary", className, type = "button", ...rest }: FABProps) {
  return (
    <button
      type={type}
      className={className ? `lg-fab ${className}` : "lg-fab"}
      data-variant={variant}
      data-extended={label !== undefined ? "true" : "false"}
      {...rest}
    >
      {icon}
      {label !== undefined && <span>{label}</span>}
    </button>
  );
}
