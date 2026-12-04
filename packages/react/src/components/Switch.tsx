import React from "react";

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Switch({ checked, onCheckedChange, label, disabled = false, className }: SwitchProps) {
  return (
    <label className={className ? `lg-switch-wrap ${className}` : "lg-switch-wrap"}>
      {label !== undefined && <span>{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className="lg-switch"
        onClick={() => onCheckedChange(!checked)}
      />
    </label>
  );
}
