import React, { createContext, useContext } from "react";

const ConcentricRadiusContext = createContext<number | null>(null);

export function useConcentricRadius(fallback = 18): number {
  const inherited = useContext(ConcentricRadiusContext);
  return inherited ?? fallback;
}

export interface ConcentricBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Outer corner radius in px. Omit to inherit calculated concentric radius from parent ConcentricBox. */
  radius?: number;
  /** Padding in px subtracted when providing concentric inner radius to nested children. */
  padding?: number;
  minInnerRadius?: number;
}

/**
 * Automatic Concentric Corner Geometry Container (macOS 27 HIG: R_inner = max(min, R_outer - padding))
 */
export function ConcentricBox({
  radius,
  padding = 0,
  minInnerRadius = 8,
  style,
  children,
  ...rest
}: ConcentricBoxProps) {
  const parentRadius = useContext(ConcentricRadiusContext);
  const resolvedRadius = radius ?? parentRadius ?? 26;
  const childRadius = Math.max(minInnerRadius, resolvedRadius - padding);

  return (
    <ConcentricRadiusContext.Provider value={childRadius}>
      <div
        {...rest}
        style={{
          borderRadius: resolvedRadius,
          padding: padding || undefined,
          ["--lg-radius" as string]: `${resolvedRadius}px`,
          ...style,
        }}
      >
        {children}
      </div>
    </ConcentricRadiusContext.Provider>
  );
}
