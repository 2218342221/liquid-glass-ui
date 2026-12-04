import React from "react";

export interface ProgressProps {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  className?: string;
}

export function Progress({ value = 0, max = 100, indeterminate = false, label, className }: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : value}
      className={className ? `lg-progress-track ${className}` : "lg-progress-track"}
    >
      <div
        className={indeterminate ? "lg-progress-bar lg-progress-indeterminate" : "lg-progress-bar"}
        style={indeterminate ? undefined : { width: `${pct}%` }}
      />
    </div>
  );
}
