import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "accent" | "success";
}

export function Badge({ tone = "neutral", className, children, ...rest }: BadgeProps) {
  return (
    <span className={className ? `lg-badge ${className}` : "lg-badge"} data-tone={tone} {...rest}>
      {children}
    </span>
  );
}
