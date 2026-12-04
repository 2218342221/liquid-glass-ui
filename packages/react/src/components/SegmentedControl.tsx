import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export interface SegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = "Segmented control",
  className,
}: SegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [thumbStyle, setThumbStyle] = useState<{ width: number; x: number }>({ width: 0, x: 0 });
  const [stretching, setStretching] = useState(false);
  const initializedRef = useRef(false);

  const measure = useCallback(() => {
    const activeEl = itemRefs.current.get(value);
    if (!activeEl) return;
    setThumbStyle({ width: activeEl.offsetWidth, x: activeEl.offsetLeft - 3 });
  }, [value]);

  useLayoutEffect(() => {
    measure();
    if (initializedRef.current) {
      setStretching(true);
      const timer = window.setTimeout(() => setStretching(false), 230);
      return () => window.clearTimeout(timer);
    }
    initializedRef.current = true;
  }, [measure, options]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = options.findIndex((o) => o.value === value);
    if (idx < 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = options[(idx + 1) % options.length];
      onChange(next.value);
      itemRefs.current.get(next.value)?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = options[(idx - 1 + options.length) % options.length];
      onChange(prev.value);
      itemRefs.current.get(prev.value)?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={className ? `lg-segmented ${className}` : "lg-segmented"}
      onKeyDown={onKeyDown}
    >
      <div
        className="lg-segmented-thumb"
        data-stretching={stretching ? "true" : "false"}
        style={{ width: thumbStyle.width, transform: `translateX(${thumbStyle.x}px)` }}
        aria-hidden="true"
      />
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              if (el) itemRefs.current.set(opt.value, el);
              else itemRefs.current.delete(opt.value);
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className="lg-segmented-item"
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
