import React from "react";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

function ToneIcon({ tone }: { tone: AlertTone }) {
  if (tone === "success") {
    return <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2.6 7.4l2.8 2.8 6-6.2" /></svg>;
  }
  if (tone === "danger") {
    return <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M3.2 3.2l7.6 7.6M10.8 3.2l-7.6 7.6" /></svg>;
  }
  if (tone === "warning") {
    return <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 4.5v4.2M8 11.6h.01" /></svg>;
  }
  return <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 7v4.5M8 4.4h.01" /></svg>;
}

export function Alert({ tone = "info", title, children, className }: AlertProps) {
  return (
    <div role="note" className={className ? `lg-alert ${className}` : "lg-alert"} data-tone={tone}>
      <span className="lg-alert-icon" aria-hidden="true">
        <ToneIcon tone={tone} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <strong style={{ display: "block", fontSize: 13.5, marginBottom: 3 }}>{title}</strong>}
        <div style={{ fontSize: 13, lineHeight: 1.55, color: "var(--lg-text-secondary)" }}>{children}</div>
      </div>
    </div>
  );
}
