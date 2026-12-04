import React from "react";
import { useConcentricRadius } from "../primitives/ConcentricBox";

export interface ListProps extends React.HTMLAttributes<HTMLDivElement> {
  radius?: number;
}

export function List({ radius, className, style, children, ...rest }: ListProps) {
  const inherited = useConcentricRadius(18);
  return (
    <div
      role="list"
      className={className ? `lg-list ${className}` : "lg-list"}
      style={{ ["--lg-radius" as string]: `${radius ?? inherited}px`, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface ListItemProps {
  leading?: React.ReactNode;
  headline: React.ReactNode;
  supportingText?: React.ReactNode;
  trailing?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function ListItem({ leading, headline, supportingText, trailing, onClick, className }: ListItemProps) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      role="listitem"
      className={className ? `lg-list-item ${className}` : "lg-list-item"}
      data-interactive={onClick ? "true" : "false"}
      onClick={onClick}
    >
      {leading && <span className="lg-list-leading">{leading}</span>}
      <span className="lg-list-body">
        <span className="lg-list-headline">{headline}</span>
        {supportingText && <span className="lg-list-support">{supportingText}</span>}
      </span>
      {trailing && <span className="lg-list-trailing">{trailing}</span>}
    </Comp>
  );
}
