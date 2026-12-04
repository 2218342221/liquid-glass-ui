import React from "react";

export interface SearchPillProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onValueChange: (value: string) => void;
  shortcut?: string;
}

export function SearchPill({
  value,
  onValueChange,
  shortcut,
  placeholder = "Search…",
  className,
  style,
  ...rest
}: SearchPillProps) {
  return (
    <label className={className ? `lg-search-pill ${className}` : "lg-search-pill"} style={style}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ opacity: 0.6, flexShrink: 0 }}>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        {...rest}
      />
      {shortcut && !value && <span className="lg-kbd">{shortcut}</span>}
    </label>
  );
}
