# Liquid Glass UI (`@liquid-glass/react`)

An Apple **macOS 27 (Liquid Glass)** Design System & React 18/19 UI Library — engineered to Material 3 (`m3.material.io`) documentation standards with **50 zero-dependency accessible components & optical primitives**, pure CSS Variables, directional 135° Fresnel specular rims, automatic concentric corner radii, adaptive Light / Dark Obsidian / Tinted Glass themes, and a Tailwind CSS v4 preset.

- **Interactive Docs & Material Studio**: [https://2218342221.github.io/liquid-glass-ui/](https://2218342221.github.io/liquid-glass-ui/)
- **Repository**: [https://github.com/2218342221/liquid-glass-ui](https://github.com/2218342221/liquid-glass-ui)

## Highlights

- **50 Zero-Dependency React Components & Primitives** — Complete M3 Web parity + macOS 27 desktop chrome (`Window`, `MenuBar`, `Dock`, `FloatingSidebar`, `FloatingToolbar`, `NavigationRail`, `NavigationDrawer`, `Combobox`, `TreeView`, `SplitPane`, `DatePicker`, sortable `Table`, swipeable `Sheet`, `CommandPalette (⌘K)`, Xcode 27 syntax-highlighted `CodeBlock`, and more).
- **True Optical Liquid Glass** — High-saturation `backdrop-filter`, 135° masked Fresnel bevel rims, shared single procedural SVG convex lens filter (Chromium progressive enhancement), micro-grain texture, and automatic `prefers-reduced-transparency` / `prefers-reduced-motion` accessibility fallbacks.
- **Automatic Concentric Geometry (`<ConcentricBox>`)** — React Context automatically propagates `R_inner = max(min, R_outer - padding)` to nested glass panels.
- **100% Dogfooded Docs Site** — Every rail, drawer, breadcrumb, tab bar, playground frame, table, alert, sheet, spotlight palette, and code block in `apps/docs` is built directly with `@liquid-glass/react`.
- **Tailwind CSS v4 Ready** — Import `@liquid-glass/tokens/tailwind.css` to expose all optical radii, spring curves, and semantic tokens in Tailwind v4 `@theme`.

## Monorepo Packages

| Package | Path | Description |
|---|---|---|
| `@liquid-glass/tokens` | `packages/tokens` | CSS design tokens (Light / Dark / Tinted / Clear / Reduced Transparency), Fresnel rims, dynamic wallpapers, and Tailwind v4 preset |
| `@liquid-glass/react` | `packages/react` | 50 zero-dependency accessible React components & optical primitives with full Vitest coverage |
| `@liquid-glass/docs` | `apps/docs` | M3-inspired interactive Design System documentation & Material Studio Theme Builder |

## Quick Start

```bash
pnpm install
pnpm dev       # Start interactive docs & playground (Vite HMR)
pnpm test      # Run Vitest + Testing Library suite
pnpm typecheck # Strict TypeScript check across all packages
pnpm build     # Production build for tokens, react library, and docs
```

## Usage

```tsx
import "@liquid-glass/tokens/styles.css";
import { LiquidGlassProvider, ConcentricBox, GlassSurface, Button } from "@liquid-glass/react";

export function App() {
  return (
    <LiquidGlassProvider defaultTheme="dark" defaultWallpaper="tahoe">
      <ConcentricBox radius={26} padding={10}>
        <GlassSurface material="regular" specular>
          <Button variant="primary">Launch Liquid Glass</Button>
        </GlassSurface>
      </ConcentricBox>
    </LiquidGlassProvider>
  );
}
```

## License

MIT © 2218342221
