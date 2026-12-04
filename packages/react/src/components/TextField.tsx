import React, { useId } from "react";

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
  { id, label, hint, error, leadingIcon, trailingIcon, value, onValueChange, className, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const descId = error || hint ? `${inputId}-desc` : undefined;

  return (
    <div className={className ? `lg-field ${className}` : "lg-field"}>
      {label !== undefined && (
        <label htmlFor={inputId} className="lg-field-label">
          {label}
        </label>
      )}
      <div className="lg-input-wrap" data-error={error ? "true" : "false"}>
        {leadingIcon}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={descId}
          value={value}
          onChange={(e) => onValueChange?.(e.target.value)}
          {...rest}
        />
        {trailingIcon}
      </div>
      {error ? (
        <span id={descId} className="lg-field-error" role="alert">
          {error}
        </span>
      ) : (
        hint !== undefined && (
          <span id={descId} className="lg-field-hint">
            {hint}
          </span>
        )
      )}
    </div>
  );
});
