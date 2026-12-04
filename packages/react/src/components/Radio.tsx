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
