import React from "react";

export interface NavigationDrawerItem {
  id: string;
  label: string;
  badge?: string;
}

export interface NavigationDrawerSection {
  title?: string;
  items: ReadonlyArray<NavigationDrawerItem>;
}

export interface NavigationDrawerProps {
  sections: ReadonlyArray<NavigationDrawerSection>;
  activeId: string;
  onSelect: (id: string) => void;
  header?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}

/**
 * Floating macOS 27 Liquid Glass Sidebar Drawer Island.
 * Outer shell clips to 24px radius so the 135° Fresnel rim stays locked while inner list scrolls.
 */
export function NavigationDrawer({
  sections,
  activeId,
  onSelect,
  header,
  ariaLabel = "Secondary navigation",
  className,
}: NavigationDrawerProps) {
  return (
    <aside className={className ? `lg-nav-drawer ${className}` : "lg-nav-drawer"} aria-label={ariaLabel}>
      <div className="lg-nav-drawer-scroll">
        {header}
        {sections.map((sec, idx) => (
          <div key={sec.title ?? idx}>
            {sec.title && <div className="lg-nav-drawer-group">{sec.title}</div>}
            {sec.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lg-nav-drawer-item"
                aria-current={item.id === activeId ? "page" : undefined}
                onClick={() => onSelect(item.id)}
              >
                <span>{item.label}</span>
                {item.badge && <span className="lg-badge">{item.badge}</span>}
              </button>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}
