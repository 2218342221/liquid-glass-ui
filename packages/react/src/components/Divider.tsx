import React from "react";

export function Divider({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <hr className={className ? `lg-divider ${className}` : "lg-divider"} style={style} />;
}
