import React from "react";
import type { LiquidMaterial } from "@liquid-glass/tokens";
import { useConcentricRadius } from "./ConcentricBox";

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  material?: LiquidMaterial;
  elevation?: "panel" | "pill";
  fresnel?: boolean;
  specular?: boolean;
  lens?: boolean;
  radius?: number;
}

export const GlassSurface = React.forwardRef<HTMLDivElement, GlassSurfaceProps>(function GlassSurface(
  {
    material = "regular",
    elevation = "panel",
    fresnel = true,
    specular = false,
    lens = false,
    radius,
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  const inheritedRadius = useConcentricRadius(26);
  const finalRadius = elevation === "pill" ? undefined : radius ?? inheritedRadius;

  return (
    <div
      ref={ref}
      className={className ? `lg-surface ${className}` : "lg-surface"}
      data-material={material}
      data-elevation={elevation}
      data-fresnel={fresnel ? "true" : "false"}
      data-specular={specular ? "true" : "false"}
      data-lens={lens ? "true" : "false"}
      style={{
        ...(finalRadius !== undefined ? { ["--lg-radius" as string]: `${finalRadius}px` } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
});
