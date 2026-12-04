import React from "react";

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, error, value, onValueChange, className, ...rest },
  ref
) {
  return (
    <label className={className ? `lg-field ${className}` : "lg-field"}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <textarea
        ref={ref}
        className="lg-textarea"
        data-error={error ? "true" : "false"}
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        {...rest}
      />
      {error ? (
        <span className="lg-field-error">{error}</span>
      ) : (
        hint !== undefined && <span className="lg-field-hint">{hint}</span>
      )}
    </label>
  );
});
