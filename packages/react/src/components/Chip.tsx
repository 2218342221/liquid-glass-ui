import React from "react";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  leadingIcon?: React.ReactNode;
  onRemove?: () => void;
}

export function Chip({ selected = false, leadingIcon, onRemove, className, type = "button", children, ...rest }: ChipProps) {
  return (
    <button
      type={type}
      className={className ? `lg-chip ${className}` : "lg-chip"}
      data-selected={selected ? "true" : "false"}
      aria-pressed={selected}
      {...rest}
    >
      {leadingIcon}
      <span>{children}</span>
      {onRemove && (
        <span
          role="button"
          tabIndex={0}
          aria-label="Remove"
          className="lg-chip-remove"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              onRemove();
            }
          }}
        >
          ✕
        </span>
      )}
    </button>
  );
}
