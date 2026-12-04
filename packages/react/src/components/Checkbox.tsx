import React from "react";

export interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export function Checkbox({ checked, onCheckedChange, label, disabled = false }: CheckboxProps) {
  return (
    <label className="lg-check-label">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        className="lg-checkbox"
        onClick={() => onCheckedChange(!checked)}
      >
        {checked && (
          <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.2 6.4l2.4 2.4 5.2-5.4" />
          </svg>
        )}
      </button>
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
