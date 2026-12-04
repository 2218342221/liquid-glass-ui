import React, { useCallback, useState } from "react";

export interface ScrollEdgeAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Floating header / toolbar rendered above the progressive scroll-edge blur veil */
  floatingHeader?: React.ReactNode;
  /** Top padding inside scroll viewport to clear floatingHeader */
  headerOffset?: number;
  /** Scroll threshold (px) before progressive scroll-edge blur fades in */
  threshold?: number;
  viewportClassName?: string;
}

export function ScrollEdgeArea({
  floatingHeader,
  headerOffset = 64,
  threshold = 4,
  className,
  viewportClassName,
  children,
  ...rest
}: ScrollEdgeAreaProps) {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const next = e.currentTarget.scrollTop > threshold;
      setScrolled((prev) => (prev === next ? prev : next));
    },
    [threshold]
  );

  return (
    <div
      className={className ? `lg-scroll-edge-wrap ${className}` : "lg-scroll-edge-wrap"}
      data-scrolled={scrolled ? "true" : "false"}
      {...rest}
    >
      <div className="lg-scroll-edge-veil" aria-hidden="true" />
      {floatingHeader}
      <div
        className={viewportClassName ? `lg-scroll-edge-viewport ${viewportClassName}` : "lg-scroll-edge-viewport"}
        style={{ paddingTop: headerOffset }}
        onScroll={handleScroll}
      >
        {children}
      </div>
    </div>
  );
}
