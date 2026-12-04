import React from "react";

export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

export function Stepper({ value, onChange, min = 0, max = 100, step = 1, label = "Numeric stepper" }: StepperProps) {
  return (
    <div role="group" aria-label={label} className="lg-stepper">
      <button
        type="button"
        className="lg-stepper-btn"
        disabled={value <= min}
        aria-label="Decrease"
        onClick={() => onChange(Math.max(min, value - step))}
      >
        −
      </button>
      <span className="lg-stepper-val">{value}</span>
      <button
        type="button"
        className="lg-stepper-btn"
        disabled={value >= max}
        aria-label="Increase"
        onClick={() => onChange(Math.min(max, value + step))}
      >
        +
      </button>
    </div>
  );
}
