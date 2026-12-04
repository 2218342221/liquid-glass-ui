import React from "react";

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}

export function Progress({ value, max = 100, label, className }: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / (max || 1)) * 100));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={className ? `lg-progress-track ${className}` : "lg-progress-track"}
    >
      <div className="lg-progress-bar" style={{ width: `${pct}%` }} />
    </div>
  );
}
