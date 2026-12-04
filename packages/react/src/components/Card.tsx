import React from "react";
import { useConcentricRadius } from "../primitives/ConcentricBox";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  specular?: boolean;
  radius?: number;
}

export function Card({ specular = true, radius, className, style, children, ...rest }: CardProps) {
  const inherited = useConcentricRadius(18);
  const finalRadius = radius ?? inherited;

  return (
    <div
      className={className ? `lg-card ${className}` : "lg-card"}
      data-specular={specular ? "true" : "false"}
      style={{ ["--lg-radius" as string]: `${finalRadius}px`, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
