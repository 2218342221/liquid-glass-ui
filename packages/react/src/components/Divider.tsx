import React from "react";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  inset?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Divider({ orientation = "horizontal", inset = false, className, style }: DividerProps) {
  return (
    <hr
      aria-orientation={orientation}
      data-orientation={orientation}
      data-inset={inset ? "true" : "false"}
      className={className ? `lg-divider ${className}` : "lg-divider"}
      style={style}
    />
  );
}
