import React, { useRef, useState } from "react";
import { ConcentricBox } from "../primitives/ConcentricBox";
import { GlassSurface } from "../primitives/GlassSurface";

export interface WindowProps {
  title?: React.ReactNode;
  trailing?: React.ReactNode;
  inactive?: boolean;
  draggable?: boolean;
  resizable?: boolean;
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
  draggable = false,
  resizable = false,
  radius = 24,
  onClose,
  onMinimize,
  onMaximize,
  children,
  className,
  style,
}: WindowProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState<{ w?: number; h?: number }>({});
  const [zoomed, setZoomed] = useState(false);
  const winRef = useRef<HTMLDivElement | null>(null);

  const onHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || (e.target as HTMLElement).closest("button")) return;
    const startX = e.clientX - offset.x;
    const startY = e.clientY - offset.y;
    const onMove = (ev: PointerEvent) => {
      setOffset({ x: ev.clientX - startX, y: ev.clientY - startY });
    };
    const onUp = () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  const onResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizable || !winRef.current) return;
    e.stopPropagation();
    const rect = winRef.current.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const onMove = (ev: PointerEvent) => {
      setSize({
        w: Math.max(240, rect.width + (ev.clientX - startX)),
        h: Math.max(150, rect.height + (ev.clientY - startY)),
      });
    };
    const onUp = () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  const handleZoom = () => {
    setZoomed((z) => !z);
    onMaximize?.();
  };

  return (
    <ConcentricBox radius={radius} padding={0}>
      <GlassSurface
        ref={winRef}
        radius={radius}
        specular
        data-inactive={inactive ? "true" : "false"}
        className={className ? `lg-window ${className}` : "lg-window"}
        style={{
          ...style,
          ...(size.w ? { width: size.w } : {}),
          ...(size.h ? { height: size.h } : {}),
          ...(draggable && (offset.x || offset.y) ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : {}),
          ...(zoomed ? { width: "100%" } : {}),
        }}
      >
        <div
          className="lg-window-header"
          style={draggable ? { cursor: "grab" } : undefined}
          onPointerDown={onHeaderPointerDown}
          onDoubleClick={handleZoom}
        >
          <div className="lg-traffic-lights">
            <button type="button" className="lg-tl" data-kind="close" aria-label="Close" onClick={onClose} />
            <button type="button" className="lg-tl" data-kind="min" aria-label="Minimize" onClick={onMinimize} />
            <button type="button" className="lg-tl" data-kind="max" aria-label="Zoom" onClick={handleZoom} />
          </div>
          {title && <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--lg-text-secondary)" }}>{title}</span>}
          <div style={{ minWidth: 52, display: "flex", justifyContent: "flex-end" }}>{trailing}</div>
        </div>
        <div style={{ padding: 16, flex: 1, overflow: "auto" }}>{children}</div>
        {resizable && (
          <div className="lg-window-resize" aria-hidden="true" onPointerDown={onResizePointerDown} />
        )}
      </GlassSurface>
    </ConcentricBox>
  );
}
