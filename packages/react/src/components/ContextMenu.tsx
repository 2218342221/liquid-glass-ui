import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { GlassSurface } from "../primitives/GlassSurface";

export interface ContextMenuItem {
  id: string;
  label?: string;
  shortcut?: string;
  disabled?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: ReadonlyArray<ContextMenuItem>;
  children: React.ReactNode;
}

export function ContextMenu({ items, children }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [pos]);

  const handleContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("input, textarea")) return;
    e.preventDefault();
    const estHeight = items.reduce((acc, item) => acc + (item.separator ? 11 : 34), 16);
    const x = Math.max(12, Math.min(e.clientX, window.innerWidth - 224));
    const y = Math.max(12, Math.min(e.clientY, window.innerHeight - estHeight - 12));
    setPos({ x, y });
  };

  return (
    <div onContextMenu={handleContextMenu} style={{ display: "contents" }}>
      {children}
      {pos &&
        typeof document !== "undefined" &&
        createPortal(
          <GlassSurface
            role="menu"
            radius={15}
            className="lg-context-menu"
            style={{ left: pos.x, top: pos.y }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {items.map((item) =>
              item.separator ? (
                <div key={item.id} className="lg-menu-sep" role="separator" />
              ) : (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  className="lg-menu-item"
                  onClick={() => {
                    if (item.disabled) return;
                    item.onSelect?.();
                    setPos(null);
                  }}
                >
                  <span>{item.label}</span>
                  {item.shortcut && <small style={{ opacity: 0.7, fontSize: 11 }}>{item.shortcut}</small>}
                </button>
              )
            )}
          </GlassSurface>,
          document.body
        )}
    </div>
  );
}
