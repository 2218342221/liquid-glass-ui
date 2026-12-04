import React, { useEffect, useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface MenuItem {
  id: string;
  label?: string;
  shortcut?: string;
  checked?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

export interface MenuProps {
  trigger: React.ReactNode;
  items: ReadonlyArray<MenuItem>;
  align?: "start" | "end";
}

export function Menu({ trigger, items, align = "start" }: MenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg-menu-root">
      <div onClick={() => setOpen((o) => !o)} style={{ display: "inline-flex" }}>
        {trigger}
      </div>
      {open && (
        <GlassSurface role="menu" radius={15} className="lg-menu-panel" data-align={align}>
          {items.map((item) =>
            item.separator ? (
              <div key={item.id} className="lg-menu-sep" role="separator" />
            ) : (
              <button
                key={item.id}
                type="button"
                role={item.checked !== undefined ? "menuitemcheckbox" : "menuitem"}
                aria-checked={item.checked}
                className="lg-menu-item"
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                  {item.checked !== undefined && (
                    <span style={{ width: 12, textAlign: "center", opacity: item.checked ? 1 : 0 }}>✓</span>
                  )}
                  <span>{item.label}</span>
                </span>
                {item.shortcut && <small style={{ opacity: 0.7, fontSize: 11 }}>{item.shortcut}</small>}
              </button>
            )
          )}
        </GlassSurface>
      )}
    </div>
  );
}
