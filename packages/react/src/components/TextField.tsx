import React from "react";

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  leadingIcon?: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, leadingIcon, value, onValueChange, className, ...rest },
  ref
) {
  return (
    <label className={className ? `lg-field ${className}` : "lg-field"}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <div className="lg-input-wrap">
        {leadingIcon}
        <input
          ref={ref}
          value={value}
          onChange={(e) => onValueChange?.(e.target.value)}
          {...rest}
        />
      </div>
      {hint !== undefined && <span className="lg-field-hint">{hint}</span>}
    </label>
  );
});
