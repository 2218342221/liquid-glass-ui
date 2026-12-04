import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { GlassSurface } from "../primitives/GlassSurface";

export interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "right" | "bottom";
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function Sheet({ open, onOpenChange, side = "right", title, description, footer, children }: SheetProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onOpenChange]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="lg-sheet-backdrop"
      data-side={side}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <GlassSurface
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        radius={24}
        className="lg-sheet-panel"
        data-side={side}
        style={{ outline: "none" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          {title && <h2 style={{ fontSize: 18, fontWeight: 650, letterSpacing: "-0.02em" }}>{title}</h2>}
          <button
            type="button"
            className="lg-btn"
            data-variant="ghost"
            data-icon-only="true"
            aria-label="Close sheet"
            onClick={() => onOpenChange(false)}
          >
            ✕
          </button>
        </div>
        {description && <p style={{ fontSize: 13, color: "var(--lg-text-secondary)", marginBottom: 16, lineHeight: 1.5 }}>{description}</p>}
        <div style={{ flex: 1, overflowY: "auto" }}>{children}</div>
        {footer && <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>{footer}</div>}
      </GlassSurface>
    </div>,
    document.body
  );
}
