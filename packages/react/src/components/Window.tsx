import React from "react";
import { ConcentricBox } from "../primitives/ConcentricBox";
import { GlassSurface } from "../primitives/GlassSurface";

export interface WindowProps {
  title?: React.ReactNode;
  trailing?: React.ReactNode;
  inactive?: boolean;
  radius?: number;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Window({
  title,
  trailing,
  inactive = false,
  radius = 24,
  onClose,
  onMinimize,
  onMaximize,
  children,
  className,
  style,
}: WindowProps) {
  return (
    <ConcentricBox radius={radius} padding={0}>
      <GlassSurface
        radius={radius}
        specular
        data-inactive={inactive ? "true" : "false"}
        className={className ? `lg-window ${className}` : "lg-window"}
        style={style}
      >
        <div className="lg-window-header">
          <div className="lg-traffic-lights">
            <button type="button" className="lg-tl" data-kind="close" aria-label="Close" onClick={onClose} />
            <button type="button" className="lg-tl" data-kind="min" aria-label="Minimize" onClick={onMinimize} />
            <button type="button" className="lg-tl" data-kind="max" aria-label="Zoom" onClick={onMaximize} />
          </div>
          {title && <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--lg-text-secondary)" }}>{title}</span>}
          <div style={{ minWidth: 52, display: "flex", justifyContent: "flex-end" }}>{trailing}</div>
        </div>
        <div style={{ padding: 16 }}>{children}</div>
      </GlassSurface>
    </ConcentricBox>
  );
}
