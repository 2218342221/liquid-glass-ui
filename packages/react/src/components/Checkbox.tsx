import React from "react";

export interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export function Checkbox({ checked, indeterminate = false, onCheckedChange, label, disabled = false }: CheckboxProps) {
  const visualOn = checked || indeterminate;
  return (
    <label className="lg-check-label">
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked}
        disabled={disabled}
        className="lg-checkbox"
        style={visualOn ? { background: "var(--lg-accent)", borderColor: "var(--lg-accent)" } : undefined}
        onClick={() => onCheckedChange(!checked)}
      >
        {indeterminate ? (
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M2.5 6h7" />
          </svg>
        ) : checked ? (
          <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.2 6.4l2.4 2.4 5.2-5.4" />
          </svg>
        ) : null}
      </button>
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
