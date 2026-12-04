import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Tooltip } from "./Tooltip";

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
  /** Optional inline labels below icons; defaults to false (visionOS / macOS 27 pure-icon floating ornament with glass tooltips) */
  showLabels?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Floating Apple macOS 27 / visionOS Liquid Glass Ornament Rail
 * 64px pure-icon floating glass capsule with 135° Fresnel specular rim,
 * circular spring-gliding glass droplet indicator, and right-aligned glass tooltips.
 */
export function NavigationRail({
  items,
  activeId,
  onSelect,
  topSlot,
  footerSlot,
  showLabels = false,
  ariaLabel = "Primary navigation",
  className,
}: NavigationRailProps) {
  const listRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [indicator, setIndicator] = useState<{ top: number; height: number; visible: boolean }>({
    top: 0,
    height: 46,
    visible: false,
  });

  const measure = useCallback(() => {
    const activeEl = itemRefs.current.get(activeId);
    const listEl = listRef.current;
    if (!activeEl || !listEl) {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    const top = activeEl.getBoundingClientRect().top - listEl.getBoundingClientRect().top;
    setIndicator({
      top: Number.isFinite(top) ? top : activeEl.offsetTop,
      height: activeEl.offsetHeight || 46,
      visible: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
  }, [measure, items, showLabels]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <aside
      className={className ? `lg-nav-rail ${className}` : "lg-nav-rail"}
      data-labeled={showLabels ? "true" : "false"}
      aria-label={ariaLabel}
    >
      {topSlot}
      <nav ref={listRef} className="lg-nav-rail-list">
        <div
          className="lg-nav-rail-indicator"
          aria-hidden="true"
          style={{
            height: indicator.height,
            opacity: indicator.visible ? 1 : 0,
            transform: `translate(-50%, ${indicator.top}px)`,
          }}
        />
        {items.map((item) => {
          const btn = (
            <button
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el);
                else itemRefs.current.delete(item.id);
              }}
              type="button"
              className="lg-nav-rail-item"
              aria-label={item.label}
              aria-current={item.id === activeId ? "page" : undefined}
              onClick={() => onSelect(item.id)}
            >
              <span className="lg-nav-rail-pill">{item.icon}</span>
              {showLabels && <span className="lg-nav-rail-label">{item.label}</span>}
            </button>
          );

          return showLabels ? (
            <React.Fragment key={item.id}>{btn}</React.Fragment>
          ) : (
            <Tooltip key={item.id} content={item.label} placement="right">
              {btn}
            </Tooltip>
          );
        })}
      </nav>
      {footerSlot && <div className="lg-nav-rail-footer">{footerSlot}</div>}
    </aside>
  );
}
