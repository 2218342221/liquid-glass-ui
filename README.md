# Liquid Glass UI (`@liquid-glass/react`)

An Apple **macOS 27 (Liquid Glass)** inspired Design System & React 18/19 UI Library — built with **50 accessible components & optical primitives**, pure CSS Variables, directional 135° Fresnel specular rims, automatic concentric corner radii, adaptive Light / Dark Obsidian / Tinted Glass themes, and a Tailwind CSS v4 preset.

- **Interactive Documentation & Material Studio**: [https://2218342221.github.io/liquid-glass-ui/](https://2218342221.github.io/liquid-glass-ui/)
- **Repository**: [https://github.com/2218342221/liquid-glass-ui](https://github.com/2218342221/liquid-glass-ui)

## Highlights

- **50 Accessible React Components & Optical Primitives** — Covering everyday web controls and desktop chrome (`Button`, `ButtonGroup`, `FAB`, `IconButton`, `SegmentedControl`, `Combobox`, `Select`, `DatePicker`, `Slider`, `Stepper`, `Switch`, `Checkbox`, `RadioGroup`, `TextField`, `TextArea`, `SearchPill`, `Table`, `TreeView`, `SplitPane`, `List`, `Accordion`, `Card`, `CodeBlock`, `Dialog`, `Sheet`, `Popover`, `Menu`, `ContextMenu`, `CommandPalette`, `NavigationRail`, `NavigationDrawer`, `FloatingSidebar`, `FloatingToolbar`, `Dock`, `Window`, `MenuBar`, `Toast`, `Tooltip`, and more).
- **Optical Liquid Glass Engine** — High-saturation `backdrop-filter`, 135° masked Fresnel bevel rims, shared procedural SVG convex lens filter, subtle optical micro-grain, and automatic `prefers-reduced-transparency` / `prefers-reduced-motion` fallbacks.
- **Automatic Concentric Geometry (`<ConcentricBox>`)** — React Context automatically computes nested corner radii (`R_inner = max(min, R_outer - padding)`) across layered glass containers.
- **Tailwind CSS v4 Ready** — Import `@liquid-glass/tokens/tailwind.css` to expose all optical radii, spring curves, and semantic tokens in Tailwind v4 `@theme`.

## Monorepo Packages

| Package | Path | Description |
|---|---|---|
| `@liquid-glass/tokens` | `packages/tokens` | CSS design tokens (Light / Dark / Tinted / Clear / Reduced Transparency), Fresnel rims, dynamic wallpapers, and Tailwind v4 preset |
| `@liquid-glass/react` | `packages/react` | 50 zero-dependency accessible React components & optical primitives with Vitest coverage |
| `@liquid-glass/docs` | `apps/docs` | Interactive documentation, component playgrounds, and Material Studio token builder |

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
