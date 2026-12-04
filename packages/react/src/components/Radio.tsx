import React from "react";

export interface RadioProps {
  checked: boolean;
  onSelect: () => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export function Radio({ checked, onSelect, label, disabled = false }: RadioProps) {
  return (
    <label className="lg-check-label">
      <button
        type="button"
        role="radio"
        aria-checked={checked}
        disabled={disabled}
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
  return (
    <div role="radiogroup" aria-label={ariaLabel} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {options.map((opt) => (
        <Radio
          key={opt.value}
          checked={opt.value === value}
          disabled={opt.disabled}
          label={opt.label}
          onSelect={() => onChange(opt.value)}
        />
      ))}
    </div>
  );
}
