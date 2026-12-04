import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_OPTICAL_CONFIG,
  hexToRgbString,
  type LiquidOpticalConfig,
  type LiquidTheme,
  type LiquidWallpaper,
} from "@liquid-glass/tokens";

export interface LiquidGlassContextValue {
  theme: LiquidTheme;
  setTheme: (theme: LiquidTheme) => void;
  wallpaper: LiquidWallpaper;
  setWallpaper: (wp: LiquidWallpaper) => void;
  optical: LiquidOpticalConfig;
  updateOptical: (patch: Partial<LiquidOpticalConfig>) => void;
  resetOptical: () => void;
  lensEnabled: boolean;
  setLensEnabled: (v: boolean) => void;
  specularEnabled: boolean;
  setSpecularEnabled: (v: boolean) => void;
  reducedTransparency: boolean;
  setReducedTransparency: (v: boolean) => void;
}

const LiquidGlassContext = createContext<LiquidGlassContextValue | null>(null);

export interface LiquidGlassProviderProps {
  children: React.ReactNode;
  defaultTheme?: LiquidTheme;
  defaultWallpaper?: LiquidWallpaper;
  defaultOptical?: Partial<LiquidOpticalConfig>;
  defaultLensEnabled?: boolean;
  defaultSpecularEnabled?: boolean;
  renderWallpaper?: boolean;
  renderGrain?: boolean;
}

function generateConvexLensDataUrl(): string {
  if (typeof document === "undefined") return "";
  const w = 128;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(w, h);
  const data = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / (w - 1)) * 2 - 1;
      const ny = (y / (h - 1)) * 2 - 1;
      const d = Math.pow(Math.abs(nx), 4) + Math.pow(Math.abs(ny), 4);
      const edge = Math.max(0, Math.min(1, (d - 0.36) / 0.64));
      const bend = edge * edge * 0.85;
      const idx = (y * w + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(128 - nx * bend * 110)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 - ny * bend * 110)));
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

export function LiquidGlassProvider({
  children,
  defaultTheme = "light",
  defaultWallpaper = "tahoe",
  defaultOptical,
  defaultLensEnabled = true,
  defaultSpecularEnabled = true,
  renderWallpaper = true,
  renderGrain = true,
}: LiquidGlassProviderProps) {
  const [theme, setTheme] = useState<LiquidTheme>(defaultTheme);
  const [wallpaper, setWallpaper] = useState<LiquidWallpaper>(defaultWallpaper);
  const [optical, setOptical] = useState<LiquidOpticalConfig>({
    ...DEFAULT_OPTICAL_CONFIG,
    ...defaultOptical,
  });
  const [lensEnabled, setLensEnabled] = useState(defaultLensEnabled);
  const [specularEnabled, setSpecularEnabled] = useState(defaultSpecularEnabled);
  const [reducedTransparency, setReducedTransparency] = useState(false);
  const lensImgRef = useRef<SVGFEImageElement | null>(null);

  const updateOptical = useCallback((patch: Partial<LiquidOpticalConfig>) => {
    setOptical((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetOptical = useCallback(() => {
    setOptical({ ...DEFAULT_OPTICAL_CONFIG, ...defaultOptical });
  }, [defaultOptical]);

  // Sync root attributes & CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.lgTheme = theme;
    root.dataset.lgWallpaper = wallpaper;
    root.dataset.lgLens = String(lensEnabled && !reducedTransparency);
    root.dataset.lgReducedTransparency = String(reducedTransparency);

    root.style.setProperty("--lg-blur", `${optical.blur}px`);
    root.style.setProperty("--lg-sat", `${optical.saturation}%`);
    root.style.setProperty("--lg-opacity", optical.opacity.toFixed(2));
    root.style.setProperty("--lg-specular", optical.specular.toFixed(2));
    root.style.setProperty("--lg-radius-window", `${optical.windowRadius}px`);
    root.style.setProperty("--lg-accent", optical.accent);
    root.style.setProperty("--lg-accent-rgb", hexToRgbString(optical.accent));
  }, [theme, wallpaper, optical, lensEnabled, reducedTransparency]);

  // Generate shared procedural SVG convex lens map once
  useEffect(() => {
    if (lensImgRef.current) {
      lensImgRef.current.setAttribute("href", generateConvexLensDataUrl());
    }
  }, []);

  // Single global RAF-throttled specular pointer tracker
  useEffect(() => {
    if (!specularEnabled) return;
    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-specular="true"]');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--lg-mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--lg-my", `${e.clientY - rect.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [specularEnabled]);

  const value = useMemo<LiquidGlassContextValue>(
    () => ({
      theme,
      setTheme,
      wallpaper,
      setWallpaper,
      optical,
      updateOptical,
      resetOptical,
      lensEnabled,
      setLensEnabled,
      specularEnabled,
      setSpecularEnabled,
      reducedTransparency,
      setReducedTransparency,
    }),
    [theme, wallpaper, optical, updateOptical, resetOptical, lensEnabled, specularEnabled, reducedTransparency]
  );

  return (
    <LiquidGlassContext.Provider value={value}>
      <svg width="0" height="0" style={{ position: "fixed", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          <filter id="lg-optical-refract" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feImage ref={lensImgRef} result="lensMap" preserveAspectRatio="none" />
            <feDisplacementMap in="SourceGraphic" in2="lensMap" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      {renderWallpaper && wallpaper !== "none" && <div className="lg-wallpaper" aria-hidden="true" />}
      {renderGrain && <div className="lg-grain" aria-hidden="true" />}
      <div className="lg-root">{children}</div>
    </LiquidGlassContext.Provider>
  );
}

export function useLiquidGlass(): LiquidGlassContextValue {
  const ctx = useContext(LiquidGlassContext);
  if (!ctx) {
    throw new Error("useLiquidGlass must be used within a <LiquidGlassProvider>");
  }
  return ctx;
}
