import React, { useEffect, useRef, useState } from "react";
import { GlassSurface } from "../primitives/GlassSurface";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  hint?: string;
  disabled?: boolean;
}

export interface SelectProps<T extends string = string> {
  label?: React.ReactNode;
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<SelectOption<T>>;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

function nextEnabledIndex<T extends string>(
  options: ReadonlyArray<SelectOption<T>>,
  start: number,
  delta: 1 | -1
): number {
  const len = options.length;
  for (let step = 1; step <= len; step++) {
    const idx = (start + delta * step + len) % len;
    if (!options[idx].disabled) return idx;
  }
  return start;
}

export function Select<T extends string = string>({
  label,
  value,
  onChange,
  options,
  placeholder = "Select option…",
  disabled = false,
  className,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const idx = Math.max(0, options.findIndex((o) => o.value === value && !o.disabled));
    setHighlightIdx(idx);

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
  }, [open, options, value]);

  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || !options.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setHighlightIdx((i) => nextEnabledIndex(options, i, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setHighlightIdx((i) => nextEnabledIndex(options, i, -1));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      const target = options[highlightIdx];
      if (target && !target.disabled) {
        onChange(target.value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={rootRef} className={className ? `lg-select-root ${className}` : "lg-select-root"}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <button
        type="button"
        role="combobox"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="lg-select-trigger"
        onClick={() => !disabled && setOpen((o) => !o)}
        onKeyDown={onTriggerKeyDown}
      >
        <span>{current?.label ?? placeholder}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4.5 6.5L8 10l3.5-3.5" />
        </svg>
      </button>
      {open && (
        <GlassSurface radius={14} role="listbox" className="lg-select-menu">
          {options.map((opt, idx) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              disabled={opt.disabled}
              aria-selected={opt.value === value}
              className="lg-menu-item"
              data-active={idx === highlightIdx ? "true" : "false"}
              onMouseEnter={() => {
                if (!opt.disabled) setHighlightIdx(idx);
              }}
              onClick={() => {
                if (opt.disabled) return;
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
