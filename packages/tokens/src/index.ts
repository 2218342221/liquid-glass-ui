export type LiquidTheme = "light" | "dark" | "tinted";
export type LiquidMaterial = "regular" | "clear" | "tinted" | "recessed";
export type LiquidWallpaper = "tahoe" | "sierra" | "pacific" | "aurora" | "none";

export interface LiquidOpticalConfig {
  blur: number;       // px (default 28)
  saturation: number; // %  (default 190)
  opacity: number;    // 0..1 (default 0.46)
  specular: number;   // 0..1 (default 0.72)
  windowRadius: number; // px (default 26)
  accent: string;     // hex color (default #007aff)
}

export const DEFAULT_OPTICAL_CONFIG: LiquidOpticalConfig = {
  blur: 28,
  saturation: 205,
  opacity: 0.34,
  specular: 0.88,
  windowRadius: 26,
  accent: "#007aff",
};

export const SPRING_CURVES = {
  snappy: "cubic-bezier(0.22, 1.28, 0.36, 1)",
  smooth: "cubic-bezier(0.25, 1, 0.5, 1)",
  gentle: "cubic-bezier(0.2, 0.9, 0.3, 1)",
} as const;

export const WALLPAPER_PRESETS: ReadonlyArray<{
  id: Exclude<LiquidWallpaper, "none">;
  name: string;
  subtitle: string;
  swatch: string;
}> = [
  { id: "tahoe", name: "Tahoe", subtitle: "Alpine Dawn / Night", swatch: "linear-gradient(135deg,#3ea3ff,#ff9e7d)" },
  { id: "sierra", name: "Sierra", subtitle: "Amber Dusk / Velvet", swatch: "linear-gradient(135deg,#ff7a59,#8838d6)" },
  { id: "pacific", name: "Pacific", subtitle: "Glacial Emerald / Abyss", swatch: "linear-gradient(135deg,#34e8c4,#1250a8)" },
  { id: "aurora", name: "Aurora", subtitle: "Obsidian / Cyan Ribbon", swatch: "linear-gradient(135deg,#101734,#2bd9c5)" },
];

export const ACCENT_PRESETS: ReadonlyArray<{ name: string; hex: string; rgb: string }> = [
  { name: "Apple Blue", hex: "#007aff", rgb: "0, 122, 255" },
  { name: "Iris Violet", hex: "#7c5cff", rgb: "124, 92, 255" },
  { name: "Coral Rose", hex: "#ff375f", rgb: "255, 55, 95" },
  { name: "Emerald", hex: "#30d158", rgb: "48, 209, 88" },
  { name: "Amber Gold", hex: "#ff9f0a", rgb: "255, 159, 10" },
];

export function hexToRgbString(hex: string): string {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return "0, 122, 255";
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function formatTokensCss(config: LiquidOpticalConfig, theme: LiquidTheme): string {
  const isDark = theme === "dark";
  const isTinted = theme === "tinted";
  const bg = isDark
    ? `rgba(18, 20, 26, ${Math.min(0.92, config.opacity + 0.28).toFixed(2)})`
    : isTinted
    ? `color-mix(in srgb, ${config.accent} 18%, rgba(14, 20, 36, ${Math.min(0.9, config.opacity + 0.24).toFixed(2)}))`
    : `rgba(255, 255, 255, ${config.opacity.toFixed(2)})`;

  return `:root[data-lg-theme="${theme}"] {
  --lg-blur: ${config.blur}px;
  --lg-sat: ${config.saturation}%;
  --lg-opacity: ${config.opacity.toFixed(2)};
  --lg-specular: ${config.specular.toFixed(2)};
  --lg-radius-window: ${config.windowRadius}px;
  --lg-accent: ${config.accent};
  --lg-glass-bg:
    ${bg};
}`;
}
