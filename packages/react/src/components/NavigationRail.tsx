import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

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

/**
 * Floating Apple macOS 27 / visionOS Liquid Glass Ornament Rail
 * Features detached pill glass geometry, 135° Fresnel specular rim, and
 * spring-gliding vertical glass droplet selection indicator.
 */
export function NavigationRail({
  items,
  activeId,
  onSelect,
  topSlot,
  footerSlot,
  ariaLabel = "Primary navigation",
  className,
}: NavigationRailProps) {
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<{ top: number; height: number; visible: boolean }>({
    top: 0,
    height: 50,
    visible: false,
  });

  const measure = useCallback(() => {
    const activeEl = itemRefs.current.get(activeId);
    if (!activeEl) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    setIndicator({
      top: activeEl.offsetTop,
      height: activeEl.offsetHeight || 50,
      visible: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
  }, [measure, items]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <aside className={className ? `lg-nav-rail ${className}` : "lg-nav-rail"} aria-label={ariaLabel}>
      {topSlot}
      <nav className="lg-nav-rail-list">
        <div
          className="lg-nav-rail-indicator"
          aria-hidden="true"
          style={{
            height: indicator.height,
            opacity: indicator.visible ? 1 : 0,
            transform: `translate(-50%, ${indicator.top}px)`,
          }}
        />
        {items.map((item) => (
          <button
            key={item.id}
            ref={(el) => {
              if (el) itemRefs.current.set(item.id, el);
              else itemRefs.current.delete(item.id);
            }}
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
