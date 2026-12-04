import React from "react";

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, leadingIcon, trailingIcon, value, onValueChange, className, ...rest },
  ref
) {
  return (
    <label className={className ? `lg-field ${className}` : "lg-field"}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <div className="lg-input-wrap" data-error={error ? "true" : "false"}>
        {leadingIcon}
        <input
          ref={ref}
          aria-invalid={error ? "true" : undefined}
          value={value}
          onChange={(e) => onValueChange?.(e.target.value)}
          {...rest}
        />
        {trailingIcon}
      </div>
      {error ? (
        <span className="lg-field-error">{error}</span>
      ) : (
        hint !== undefined && <span className="lg-field-hint">{hint}</span>
      )}
    </label>
  );
});
