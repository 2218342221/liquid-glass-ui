import React from "react";

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  circle?: boolean;
  className?: string;
}

export function Skeleton({ width = "100%", height = 16, radius = 10, circle = false, className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={className ? `lg-skeleton ${className}` : "lg-skeleton"}
      style={{
        width,
        height,
        borderRadius: circle ? "50%" : radius,
      }}
    />
  );
}
