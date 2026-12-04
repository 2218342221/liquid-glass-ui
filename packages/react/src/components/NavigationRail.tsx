import React from "react";

export interface NavigationRailItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface NavigationRailProps {
  items: ReadonlyArray<NavigationRailItem>;
  activeId: string;
  onSelect: (id: string) => void;
  topSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function NavigationRail({
  items,
  activeId,
  onSelect,
  topSlot,
  footerSlot,
  ariaLabel = "Primary navigation",
  className,
}: NavigationRailProps) {
  return (
    <aside className={className ? `lg-nav-rail ${className}` : "lg-nav-rail"} aria-label={ariaLabel}>
      {topSlot}
      <nav className="lg-nav-rail-list">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="lg-nav-rail-item"
            aria-current={item.id === activeId ? "page" : undefined}
            onClick={() => onSelect(item.id)}
          >
            <span className="lg-nav-rail-pill">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      {footerSlot && <div className="lg-nav-rail-footer">{footerSlot}</div>}
    </aside>
  );
}
