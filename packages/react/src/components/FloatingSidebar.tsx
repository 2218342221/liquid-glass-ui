import React from "react";
import { useConcentricRadius } from "../primitives/ConcentricBox";

export interface SidebarNavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
}

export interface SidebarSection {
  title?: string;
  items: ReadonlyArray<SidebarNavItem>;
}

export interface FloatingSidebarProps {
  header?: React.ReactNode;
  sections: ReadonlyArray<SidebarSection>;
  activeId: string;
  onSelect: (id: string) => void;
  footer?: React.ReactNode;
  width?: number;
  className?: string;
}

export function FloatingSidebar({
  header,
  sections,
  activeId,
  onSelect,
  footer,
  width = 228,
  className,
}: FloatingSidebarProps) {
  const radius = useConcentricRadius(16);

  return (
    <aside
      className={className ? `lg-sidebar ${className}` : "lg-sidebar"}
      style={{ width, flexShrink: 0, ["--lg-radius" as string]: `${radius}px` }}
    >
      {header && <div style={{ marginBottom: 8 }}>{header}</div>}
      <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, overflowY: "auto" }}>
        {sections.map((section, sIdx) => (
          <div key={section.title ?? sIdx}>
            {section.title && <div className="lg-sidebar-label">{section.title}</div>}
            {section.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lg-sidebar-item"
                aria-current={item.id === activeId ? "page" : undefined}
                onClick={() => onSelect(item.id)}
              >
                {item.icon && <span style={{ display: "grid", placeItems: "center", color: "var(--lg-accent)" }}>{item.icon}</span>}
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.badge && <span className="lg-badge">{item.badge}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      {footer && <div style={{ marginTop: 10 }}>{footer}</div>}
    </aside>
  );
}
