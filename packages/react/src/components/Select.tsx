import React, { useEffect, useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  hint?: string;
}

export interface SelectProps<T extends string = string> {
  label?: React.ReactNode;
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<SelectOption<T>>;
  placeholder?: string;
  className?: string;
}

export function Select<T extends string = string>({
  label,
  value,
  onChange,
  options,
  placeholder = "Select option…",
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = options.find((o) => o.value === value);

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
    <div ref={rootRef} className={className ? `lg-select-root ${className}` : "lg-select-root"}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        className="lg-select-trigger"
        onClick={() => setOpen((o) => !o)}
      >
        <span>{current?.label ?? placeholder}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4.5 6.5L8 10l3.5-3.5" />
        </svg>
      </button>
      {open && (
        <GlassSurface radius={14} role="listbox" className="lg-select-menu">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={opt.value === value}
              className="lg-menu-item"
              data-active={opt.value === value ? "true" : "false"}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              <span>{opt.label}</span>
              {opt.hint && <small style={{ opacity: 0.72, fontSize: 11 }}>{opt.hint}</small>}
            </button>
          ))}
        </GlassSurface>
      )}
    </div>
  );
}
