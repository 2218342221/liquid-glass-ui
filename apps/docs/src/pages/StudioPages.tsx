import React, { useMemo, useState } from "react";
import {
  ACCENT_PRESETS,
  Badge,
  Button,
  ConcentricBox,
  formatTokensCss,
  GlassSurface,
  SegmentedControl,
  Slider,
  Switch,
  useLiquidGlass,
  useToast,
  WALLPAPER_PRESETS,
  type LiquidTheme,
} from "@liquid-glass/react";

export function GetStartedPage() {
  const { toast } = useToast();
  const installCmd = "pnpm add @liquid-glass/react @liquid-glass/tokens";
  const usageCode = `import "@liquid-glass/tokens/styles.css";
import {
  LiquidGlassProvider,
  ConcentricBox,
  GlassSurface,
  Button,
} from "@liquid-glass/react";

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
}`;

  return (
    <div className="m3-container">
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <h1>Get started</h1>
          <p>Install @liquid-glass/react and @liquid-glass/tokens to build macOS 27 Liquid Glass web applications in minutes.</p>
          <div style={{ display: "flex", gap: 10 }}>
            <Button
              variant="primary"
              onClick={() => {
                navigator.clipboard?.writeText(installCmd).catch(() => {});
                toast("Copied install command");
              }}
            >
              Copy install command
            </Button>
          </div>
        </div>
        <div className="m3-hero-stage stage-bg-pacific">
          <GlassSurface radius={22} specular style={{ padding: 22, width: "100%", maxWidth: 420 }}>
            <Badge tone="accent" style={{ marginBottom: 10 }}>Terminal</Badge>
            <pre className="m3-code-box" style={{ fontSize: 12 }}>{`$ ${installCmd}\n\n# Start local docs & playground\n$ pnpm dev`}</pre>
          </GlassSurface>
        </div>
      </section>

      <section className="m3-section">
        <h2 className="m3-section-title">Quick start integration</h2>
        <pre className="m3-code-box">{usageCode}</pre>
      </section>
    </div>
  );
}

export function FoundationsPage() {
  const { reducedTransparency, setReducedTransparency, lensEnabled, setLensEnabled, specularEnabled, setSpecularEnabled } = useLiquidGlass();
  const [outerR, setOuterR] = useState(28);
  const [pad, setPad] = useState(10);

  return (
    <div className="m3-container">
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <h1>Foundations</h1>
          <p>Optical physics, concentric corner geometry, scroll-edge progressive blur, and accessibility guardrails that define Liquid Glass 27.</p>
        </div>
        <div className="m3-hero-stage stage-bg-tahoe">
          <ConcentricBox radius={outerR} padding={pad} style={{ background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.58)", width: 310 }}>
            <ConcentricBox padding={pad} style={{ background: "rgba(255,255,255,0.24)", border: "1.5px dashed rgba(255,255,255,0.8)", color: "#fff", textAlign: "center", fontWeight: 650 }}>
              <div style={{ fontSize: 14 }}>Outer {outerR}px → Inner {Math.max(8, outerR - pad)}px</div>
              <div style={{ fontSize: 12, opacity: 0.88, marginTop: 4 }}>Nested pad = {pad}px</div>
            </ConcentricBox>
          </ConcentricBox>
        </div>
      </section>

      <section className="m3-section">
        <h2 className="m3-section-title">Interactive geometry &amp; accessibility</h2>
        <div className="m3-bento-grid">
          <div className="m3-editorial-card" style={{ cursor: "default", padding: 26, gap: 16 }}>
            <h3 style={{ fontSize: 18 }}>ConcentricBox Formula</h3>
            <p style={{ fontSize: 13.5, color: "var(--site-text-2)" }}>Nested glass layers always satisfy R_inner = max(8, R_outer - padding).</p>
            <Slider label="Outer Radius" min={16} max={42} value={outerR} valueLabel={`${outerR}px`} onChange={setOuterR} />
            <Slider label="Inset Padding" min={6} max={20} value={pad} valueLabel={`${pad}px`} onChange={setPad} />
          </div>

          <div className="m3-editorial-card" style={{ cursor: "default", padding: 26, gap: 16 }}>
            <h3 style={{ fontSize: 18 }}>Accessibility &amp; Optical Toggles</h3>
            <p style={{ fontSize: 13.5, color: "var(--site-text-2)" }}>Built-in support for Reduced Transparency and progressive SVG optical lensing.</p>
            <Switch label="Reduced Transparency fallback" checked={reducedTransparency} onCheckedChange={setReducedTransparency} />
            <Switch label="SVG Convex Lens Refraction (Chromium)" checked={lensEnabled} onCheckedChange={setLensEnabled} />
            <Switch label="Cursor Specular Glint Tracking" checked={specularEnabled} onCheckedChange={setSpecularEnabled} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function StylesPage() {
  return (
    <div className="m3-container">
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <h1>Styles &amp; Materials</h1>
          <p>Four optical glass tiers, directional 135° Fresnel specular rims, spring physics curves, and SF typography scale.</p>
        </div>
        <div className="m3-hero-stage stage-bg-aurora">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%", maxWidth: 420 }}>
            {(["regular", "clear", "tinted", "recessed"] as const).map((m) => (
              <GlassSurface key={m} material={m} radius={18} specular style={{ padding: 18 }}>
                <Badge tone="accent" style={{ marginBottom: 8 }}>{m}</Badge>
                <div style={{ fontSize: 13, fontWeight: 600, textTransform: "capitalize" }}>{m} Glass</div>
              </GlassSurface>
            ))}
          </div>
        </div>
      </section>

      <section className="m3-section">
        <h2 className="m3-section-title">Design Token Reference</h2>
        <div className="m3-table-wrap">
          <table className="m3-table">
            <thead>
              <tr>
                <th>CSS Token</th>
                <th>Default Value</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code>--lg-blur</code></td><td><code>28px</code></td><td>Backdrop optical blur radius</td></tr>
              <tr><td><code>--lg-sat</code></td><td><code>190%</code></td><td>High-saturation color transmission through glass</td></tr>
              <tr><td><code>--lg-fresnel-rim</code></td><td><code>135deg gradient</code></td><td>Directional 1px masked specular light entry/exit rim</td></tr>
              <tr><td><code>--lg-spring-snappy</code></td><td><code>cubic-bezier(0.22, 1.28, 0.36, 1)</code></td><td>Spring curve for popovers, switches, and segmented pills</td></tr>
              <tr><td><code>--lg-radius-window</code></td><td><code>26px</code></td><td>Root window concentric corner radius</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function MaterialStudioPage() {
  const { theme, setTheme, wallpaper, setWallpaper, optical, updateOptical, resetOptical } = useLiquidGlass();
  const { toast } = useToast();
  const cssOut = useMemo(() => formatTokensCss(optical, theme), [optical, theme]);

  return (
    <div className="m3-container">
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <h1>Material Studio</h1>
          <p>Tune optical blur, saturation, specular highlights, accent color, and concentric radii in real time. Export clean CSS variables directly to your app.</p>
          <SegmentedControl<LiquidTheme>
            value={theme}
            onChange={setTheme}
            options={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark Obsidian" },
              { value: "tinted", label: "Tinted Glass" },
            ]}
          />
        </div>
        <div className={`m3-hero-stage stage-bg-${wallpaper === "none" ? "tahoe" : wallpaper}`}>
          <GlassSurface radius={optical.windowRadius} specular style={{ padding: 24, width: "100%", maxWidth: 420 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <strong style={{ fontSize: 16 }}>Live Glass Specimen</strong>
              <Badge tone="accent">{theme}</Badge>
            </div>
            <p style={{ fontSize: 13, color: "var(--lg-text-secondary)", marginBottom: 16, lineHeight: 1.5 }}>
              Drag any slider below to observe real-time optical changes across Fresnel rims, translucency, and concentric geometry.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="primary" size="sm">Primary Action</Button>
              <Button variant="glass" size="sm">Secondary</Button>
            </div>
          </GlassSurface>
        </div>
      </section>

      <section className="m3-section">
        <div className="m3-bento-grid">
          <div className="m3-editorial-card" style={{ cursor: "default", padding: 26, gap: 15 }}>
            <h3 style={{ fontSize: 18 }}>Optical Parameters</h3>
            <Slider label="Backdrop Blur" min={4} max={52} value={optical.blur} valueLabel={`${optical.blur}px`} onChange={(v) => updateOptical({ blur: v })} />
            <Slider label="Saturation" min={100} max={260} value={optical.saturation} valueLabel={`${optical.saturation}%`} onChange={(v) => updateOptical({ saturation: v })} />
            <Slider label="Substrate Opacity" min={16} max={76} value={Math.round(optical.opacity * 100)} valueLabel={optical.opacity.toFixed(2)} onChange={(v) => updateOptical({ opacity: v / 100 })} />
            <Slider label="Fresnel Specular" min={15} max={100} value={Math.round(optical.specular * 100)} valueLabel={optical.specular.toFixed(2)} onChange={(v) => updateOptical({ specular: v / 100 })} />
            <Slider label="Window Radius" min={16} max={36} value={optical.windowRadius} valueLabel={`${optical.windowRadius}px`} onChange={(v) => updateOptical({ windowRadius: v })} />

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>Accent Color</div>
              <div style={{ display: "flex", gap: 8 }}>
                {ACCENT_PRESETS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    onClick={() => updateOptical({ accent: c.hex })}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: c.hex,
                      border: optical.accent === c.hex ? "2px solid #fff" : "2px solid transparent",
                      boxShadow: optical.accent === c.hex ? "0 0 0 2px var(--lg-accent)" : "none",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}>Stage Wallpaper</div>
              <div style={{ display: "flex", gap: 8 }}>
                {WALLPAPER_PRESETS.map((wp) => (
                  <button
                    key={wp.id}
                    type="button"
                    title={wp.name}
                    onClick={() => setWallpaper(wp.id)}
                    style={{
                      flex: 1,
                      height: 30,
                      borderRadius: 9,
                      background: wp.swatch,
                      border: wallpaper === wp.id ? "2px solid #fff" : "2px solid transparent",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="m3-editorial-card" style={{ cursor: "default", padding: 26, justifyContent: "space-between", gap: 16 }}>
            <div>
              <h3 style={{ fontSize: 18, marginBottom: 6 }}>Generated CSS Tokens</h3>
              <p style={{ fontSize: 13, color: "var(--site-text-2)", marginBottom: 14 }}>Paste into your global stylesheet to theme your entire React app.</p>
              <pre className="m3-code-box">{cssOut}</pre>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Button
                variant="primary"
                onClick={() => {
                  navigator.clipboard?.writeText(cssOut).catch(() => {});
                  toast("Copied CSS design tokens");
                }}
              >
                Copy CSS Tokens
              </Button>
              <Button
                variant="glass"
                onClick={() => {
                  resetOptical();
                  toast("Reset to macOS 27 defaults");
                }}
              >
                Reset defaults
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
