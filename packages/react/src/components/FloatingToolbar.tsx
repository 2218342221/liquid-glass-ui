import React from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface FloatingToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  leading?: React.ReactNode;
  center?: React.ReactNode;
  trailing?: React.ReactNode;
}

export function FloatingToolbar({ leading, center, trailing, className, style, ...rest }: FloatingToolbarProps) {
  return (
    <div
      className={className ? `lg-toolbar ${className}` : "lg-toolbar"}
      style={{
        position: "absolute",
        top: 12,
        left: 14,
        right: 14,
        zIndex: 20,
        ...style,
      }}
      {...rest}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>{leading}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>{center}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>{trailing}</div>
    </div>
  );
}

export function ToolbarCluster({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <GlassSurface elevation="pill" lens className={className ? `lg-toolbar-cluster ${className}` : "lg-toolbar-cluster"}>
      {children}
    </GlassSurface>
  );
}
