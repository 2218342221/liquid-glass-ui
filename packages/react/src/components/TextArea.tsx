import React, { useId } from "react";

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { id, label, hint, error, value, onValueChange, className, ...rest },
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
      <textarea
        ref={ref}
        id={inputId}
        className="lg-textarea"
        data-error={error ? "true" : "false"}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={descId}
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        {...rest}
      />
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
