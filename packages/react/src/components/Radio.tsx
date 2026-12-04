import React, { useRef } from "react";

export interface RadioProps {
  checked: boolean;
  onSelect: () => void;
  label?: React.ReactNode;
  disabled?: boolean;
  tabIndex?: number;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

export function Radio({ checked, onSelect, label, disabled = false, tabIndex, buttonRef }: RadioProps) {
  return (
    <label className="lg-check-label">
      <button
        ref={buttonRef}
        type="button"
        role="radio"
        aria-checked={checked}
        disabled={disabled}
        tabIndex={tabIndex}
        className="lg-radio"
        onClick={onSelect}
      />
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}

export interface RadioGroupOption<T extends string> {
  value: T;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<RadioGroupOption<T>>;
  ariaLabel?: string;
}

export function RadioGroup<T extends string>({ value, onChange, options, ariaLabel = "Radio group" }: RadioGroupProps<T>) {
  const refs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const enabled = options.filter((o) => !o.disabled);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!enabled.length) return;
    const idx = enabled.findIndex((o) => o.value === value);
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = enabled[(idx + 1) % enabled.length];
      onChange(next.value);
      refs.current.get(next.value)?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = enabled[(idx - 1 + enabled.length) % enabled.length];
      onChange(prev.value);
      refs.current.get(prev.value)?.focus();
    }
  };

  return (
    <div role="radiogroup" aria-label={ariaLabel} style={{ display: "flex", flexDirection: "column", gap: 10 }} onKeyDown={onKeyDown}>
      {options.map((opt) => (
        <Radio
          key={opt.value}
          checked={opt.value === value}
          disabled={opt.disabled}
          tabIndex={opt.value === value ? 0 : -1}
          buttonRef={(el) => {
            if (el) refs.current.set(opt.value, el);
            else refs.current.delete(opt.value);
          }}
          label={opt.label}
          onSelect={() => onChange(opt.value)}
        />
      ))}
    </div>
  );
}
