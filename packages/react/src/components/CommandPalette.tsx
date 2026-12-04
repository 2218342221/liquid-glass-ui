import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GlassSurface } from "../primitives/GlassSurface";

export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  keywords?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: ReadonlyArray<CommandItem>;
  placeholder?: string;
  enableShortcut?: boolean;
}

export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = "Spotlight search — commands, components, or themes…",
  enableShortcut = true,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!enableShortcut) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [enableShortcut, open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 16);
    }
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.onSelect();
      onOpenChange(false);
    }
  };

  return createPortal(
    <div
      className="lg-cmd-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <GlassSurface radius={22} className="lg-cmd-box">
        <div className="lg-cmd-input-row">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            placeholder={placeholder}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
          />
          <span className="lg-kbd">ESC</span>
        </div>
        <div className="lg-cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div style={{ padding: "14px 12px", fontSize: 13, color: "var(--lg-text-secondary)" }}>
              未找到匹配项
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className="lg-menu-item"
                data-active={idx === activeIdx ? "true" : "false"}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.onSelect();
                  onOpenChange(false);
                }}
              >
                <span>{item.label}</span>
                {item.hint && <small style={{ opacity: 0.72, fontSize: 11.5 }}>{item.hint}</small>}
              </button>
            ))
          )}
        </div>
      </GlassSurface>
    </div>,
    document.body
  );
}
