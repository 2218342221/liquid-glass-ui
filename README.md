# Liquid Glass UI (`@liquid-glass/react`)

An Apple macOS 27 (Liquid Glass) inspired Design System & React UI Library — engineered with zero external UI dependencies, pure CSS Variables, directional Fresnel specular rims, automatic concentric corner radii, progressive scroll-edge blur, and an M3-style interactive Design System documentation site.

## Packages

- **`@liquid-glass/tokens`** (`packages/tokens`): Design Tokens (Light / Dark / Tinted / Clear / Reduced Transparency), Fresnel rims, concentric radius variables, dynamic wallpapers, and base `.lg-*` stylesheets.
- **`@liquid-glass/react`** (`packages/react`): Zero-dependency accessible React 18/19 primitives & components (`LiquidGlassProvider`, `GlassSurface`, `ConcentricBox`, `ScrollEdgeArea`, `Button`, `SegmentedControl`, `Switch`, `Slider`, `SearchPill`, `Card`, `Badge`, `Dialog`, `Popover`, `ContextMenu`, `CommandPalette`, `Toast`, `FloatingSidebar`, `FloatingToolbar`, `Dock`).
- **`@liquid-glass/docs`** (`apps/docs`): Material 3 (`m3.material.io`) inspired Design System documentation, interactive component playgrounds, and live Liquid Glass Material Studio.

## Quick Start

```bash
pnpm install
pnpm dev       # Start interactive docs & playground (Vite)
pnpm typecheck # Strict TypeScript check across all packages
pnpm build     # Build tokens, react library, and docs site
```

## Usage

```tsx
import '@liquid-glass/tokens/styles.css';
import { LiquidGlassProvider, GlassSurface, ConcentricBox, Button } from '@liquid-glass/react';

export function App() {
  return (
    <LiquidGlassProvider defaultTheme="light" defaultWallpaper="tahoe">
      <ConcentricBox radius={26} padding={10}>
        <GlassSurface material="regular" specular>
          <Button variant="primary">Liquid Action</Button>
        </GlassSurface>
      </ConcentricBox>
    </LiquidGlassProvider>
  );
}
```
