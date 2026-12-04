import React, { useEffect, useState } from "react";

export interface TooltipProps {
  content: React.ReactNode;
  placement?: "top" | "bottom" | "right" | "left";
  children: React.ReactNode;
}

export function Tooltip({ content, placement = "top", children }: TooltipProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="lg-tooltip-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span role="tooltip" className="lg-tooltip-bubble" data-placement={placement}>
          {content}
        </span>
      )}
    </span>
  );
}
