import React from "react";

export interface MenuBarProps {
  appName: string;
  menus?: ReadonlyArray<string>;
  trailing?: React.ReactNode;
  className?: string;
}

export function MenuBar({ appName, menus = ["File", "Edit", "View", "Window"], trailing, className }: MenuBarProps) {
  return (
    <header className={className ? `lg-menubar ${className}` : "lg-menubar"} role="banner">
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontWeight: 700 }}>{appName}</span>
        {menus.map((m) => (
          <span key={m} style={{ opacity: 0.88, fontSize: 12.5 }}>{m}</span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>{trailing}</div>
    </header>
  );
}
