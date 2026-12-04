import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface ComboboxOption<T extends string = string> {
  value: T;
  label: string;
  hint?: string;
}

export interface ComboboxProps<T extends string = string> {
  label?: React.ReactNode;
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<ComboboxOption<T>>;
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

export function Combobox<T extends string = string>({
  label,
  value,
  onChange,
  options,
  placeholder = "Type to filter…",
  emptyText = "No matching options",
  className,
}: ComboboxProps<T>) {
  const inputId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = options.find((o) => o.value === value);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(current?.label ?? "");
  const [highlightIdx, setHighlightIdx] = useState(0);

  useEffect(() => {
    if (!open) setQuery(current?.label ?? "");
  }, [current?.label, open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || (open && q === current?.label.toLowerCase())) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q));
  }, [options, query, open, current?.label]);

  useEffect(() => {
    setHighlightIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else if (filtered.length) setHighlightIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length) setHighlightIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter" && open && filtered[highlightIdx]) {
      e.preventDefault();
      onChange(filtered[highlightIdx].value);
      setQuery(filtered[highlightIdx].label);
      setOpen(false);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={className ? `lg-select-root ${className}` : "lg-select-root"}>
      {label !== undefined && (
        <label htmlFor={inputId} className="lg-field-label">
          {label}
        </label>
      )}
      <div className="lg-input-wrap">
        <input
          id={inputId}
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ opacity: 0.6 }}>
          <path d="M4.5 6.5L8 10l3.5-3.5" />
        </svg>
      </div>
      {open && (
        <GlassSurface radius={14} role="listbox" className="lg-select-menu">
          {filtered.length === 0 ? (
            <div style={{ padding: "10px 12px", fontSize: 12.5, color: "var(--lg-text-secondary)" }}>{emptyText}</div>
          ) : (
            filtered.map((opt, idx) => (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={opt.value === value}
                className="lg-menu-item"
                data-active={idx === highlightIdx ? "true" : "false"}
                onMouseEnter={() => setHighlightIdx(idx)}
                onClick={() => {
                  onChange(opt.value);
                  setQuery(opt.label);
                  setOpen(false);
                }}
              >
                <span>{opt.label}</span>
                {opt.hint && <small style={{ opacity: 0.7, fontSize: 11 }}>{opt.hint}</small>}
              </button>
            ))
          )}
        </GlassSurface>
      )}
    </div>
  );
}
