import React, { useEffect, useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface MenuItem {
  id: string;
  label?: string;
  shortcut?: string;
  checked?: boolean;
  disabled?: boolean;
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
  const [activeIdx, setActiveIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const actionable = items.filter((i) => !i.separator && !i.disabled);

  useEffect(() => {
    if (!open) return;
    setActiveIdx(0);
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown" && actionable.length) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % actionable.length);
      } else if (e.key === "ArrowUp" && actionable.length) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + actionable.length) % actionable.length);
      } else if (e.key === "Enter" && actionable[activeIdx]) {
        e.preventDefault();
        actionable[activeIdx].onSelect?.();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, actionable, activeIdx]);

  const activeId = actionable[activeIdx]?.id;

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
                disabled={item.disabled}
                role={item.checked !== undefined ? "menuitemcheckbox" : "menuitem"}
                aria-checked={item.checked}
                className="lg-menu-item"
                data-active={item.id === activeId ? "true" : "false"}
                onMouseEnter={() => {
                  const idx = actionable.findIndex((a) => a.id === item.id);
                  if (idx >= 0) setActiveIdx(idx);
                }}
                onClick={() => {
                  if (item.disabled) return;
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
