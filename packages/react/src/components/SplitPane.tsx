import React, { useRef, useState } from "react";

export interface SplitPaneProps {
  leading: React.ReactNode;
  trailing: React.ReactNode;
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function SplitPane({
  leading,
  trailing,
  defaultRatio = 38,
  minRatio = 20,
  maxRatio = 75,
  className,
  style,
}: SplitPaneProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [ratio, setRatio] = useState(defaultRatio);
  const [dragging, setDragging] = useState(false);

  const onDragStart = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setDragging(true);
    const onMove = (ev: PointerEvent) => {
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setRatio(Math.max(minRatio, Math.min(maxRatio, pct)));
    };
    const onUp = () => {
      setDragging(false);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  };

  return (
    <div ref={rootRef} className={className ? `lg-split ${className}` : "lg-split"} style={style}>
      <div className="lg-split-pane" style={{ width: `${ratio}%`, flexShrink: 0 }}>
        {leading}
      </div>
      <button
        type="button"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize split pane"
        aria-valuenow={Math.round(ratio)}
        className="lg-split-handle"
        data-dragging={dragging ? "true" : "false"}
        onPointerDown={onDragStart}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setRatio((r) => Math.max(minRatio, r - 4));
          else if (e.key === "ArrowRight") setRatio((r) => Math.min(maxRatio, r + 4));
        }}
      />
      <div className="lg-split-pane" style={{ flex: 1 }}>
        {trailing}
      </div>
    </div>
  );
}
