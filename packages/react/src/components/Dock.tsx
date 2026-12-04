import React, { useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  background: string;
  darkTint?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface DockProps {
  items: ReadonlyArray<DockItem>;
  className?: string;
}

export function Dock({ items, className }: DockProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [scales, setScales] = useState<number[]>(() => items.map(() => 1));

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    setScales(
      items.map((_, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return 1;
        const rect = el.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - center);
        return Math.max(1, 1.38 - (dist / 135) * 0.38);
      })
    );
  };

  const onPointerLeave = () => {
    setScales(items.map(() => 1));
  };

  return (
    <GlassSurface
      radius={24}
      lens
      className={className ? `lg-dock ${className}` : "lg-dock"}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      role="navigation"
      aria-label="Liquid Glass Dock"
    >
      {items.map((item, idx) => {
        const scale = scales[idx] ?? 1;
        const lift = (scale - 1) * 20;
        return (
          <button
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            className="lg-dock-item"
            style={{ transform: `translateY(${-lift}px) scale(${scale})` }}
            onClick={item.onClick}
          >
            <span className="lg-dock-tip">{item.label}</span>
            <div
              className="lg-dock-icon"
              style={{
                background: item.background,
                ["--lg-icon-tint" as string]: item.darkTint ?? "#64b5ff",
              }}
            >
              {item.icon}
            </div>
            {item.active && <span className="lg-dock-dot" />}
          </button>
        );
      })}
    </GlassSurface>
  );
}
