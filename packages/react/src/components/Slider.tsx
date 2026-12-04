import React from "react";

export interface SliderProps {
  label?: React.ReactNode;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  valueLabel?: React.ReactNode;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  valueLabel,
  onChange,
  className,
}: SliderProps) {
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min || 1)) * 100));

  return (
    <label className={className ? `lg-slider-field ${className}` : "lg-slider-field"}>
      {(label !== undefined || valueLabel !== undefined) && (
        <div className="lg-slider-header">
          <span>{label}</span>
          {valueLabel !== undefined && <span className="lg-slider-val">{valueLabel}</span>}
        </div>
      )}
      <input
        type="range"
        className="lg-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ["--lg-pct" as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
