import React from "react";

export interface CircularProgressProps {
  value?: number;
  size?: number;
  strokeWidth?: number;
  indeterminate?: boolean;
  label?: string;
}

export function CircularProgress({
  value = 65,
  size = 38,
  strokeWidth = 3.5,
  indeterminate = false,
  label = "Loading",
}: CircularProgressProps) {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const pct = indeterminate ? 0.28 : Math.max(0, Math.min(1, value / 100));
  const offset = c * (1 - pct);

  return (
    <svg
      role="progressbar"
      aria-label={label}
      aria-valuenow={indeterminate ? undefined : value}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={indeterminate ? "lg-circular-spin" : undefined}
      style={{ display: "block" }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--lg-control-fill)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--lg-accent)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: indeterminate ? undefined : "stroke-dashoffset 0.3s var(--lg-spring-smooth)" }}
      />
    </svg>
  );
}
