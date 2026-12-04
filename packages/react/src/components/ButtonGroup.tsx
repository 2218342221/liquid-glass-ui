import React from "react";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  ariaLabel?: string;
}

export function ButtonGroup({ ariaLabel = "Button group", className, children, ...rest }: ButtonGroupProps) {
  return (
    <div role="group" aria-label={ariaLabel} className={className ? `lg-btn-group ${className}` : "lg-btn-group"} {...rest}>
      {children}
    </div>
  );
}
