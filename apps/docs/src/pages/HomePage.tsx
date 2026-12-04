import React, { useState } from "react";
import { COMPONENT_CATALOG } from "../data/catalog";
import {
  Badge,
  Button,
  ConcentricBox,
  GlassSurface,
  Progress,
  SegmentedControl,
  Slider,
  Switch,
} from "@liquid-glass/react";

export interface HomePageProps {
  onNavigate: (section: string, componentId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroSeg, setHeroSeg] = useState<"day" | "night">("day");
  const [heroSwitch, setHeroSwitch] = useState(true);
  const [heroVol, setHeroVol] = useState(74);

  return (
    <div className="m3-container">
      {/* 50/50 Split Hero — Direct M3 Editorial Pattern with Live Liquid Glass Collage */}
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <div style={{ marginBottom: 18 }}>
            <Badge tone="accent">Liquid Glass 27 · React 19</Badge>
          </div>
          <h1>Liquid Glass Design</h1>
          <p>
            Liquid Glass UI is an open-source React design system bringing Apple macOS 27&apos;s optical refraction, concentric geometry, and tactile spring physics to the modern web.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Button variant="primary" size="lg" onClick={() => onNavigate("get-started")}>
              Get started
            </Button>
            <Button variant="glass" size="lg" onClick={() => onNavigate("components", "buttons")}>
              Explore {COMPONENT_CATALOG.length} components
            </Button>
          </div>
        </div>

        {/* Vibrant Interactive Liquid Glass Collage Stage */}
        <div className={`m3-hero-stage ${heroSeg === "day" ? "stage-bg-tahoe" : "stage-bg-aurora"}`}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, width: "100%", maxWidth: 500 }}>
            {/* Live Glass Card 1: Audio Widget */}
            <GlassSurface radius={22} specular style={{ padding: 16, gridColumn: "1 / -1", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: 13, background: "linear-gradient(135deg,#5ce8ff,#7d5cff,#ff6aa8)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)" }} />
                <div>
                  <strong style={{ display: "block", fontSize: 14.5 }}>Tahoe Reflections</strong>
                  <span style={{ fontSize: 12, color: "var(--lg-text-secondary)" }}>Spatial Audio · Lossless</span>
                </div>
              </div>
              <SegmentedControl
                value={heroSeg}
                onChange={setHeroSeg}
                options={[
                  { value: "day", label: "Dawn" },
                  { value: "night", label: "Aurora" },
                ]}
              />
            </GlassSurface>

            {/* Live Glass Card 2: Tactile Controls */}
            <GlassSurface radius={20} specular style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Badge tone="success">60fps GPU</Badge>
                <Badge tone="accent">Zero Deps</Badge>
              </div>
              <Switch label="Fresnel Rim" checked={heroSwitch} onCheckedChange={setHeroSwitch} />
              <Slider label="Optical Blur" value={heroVol} valueLabel={`${heroVol}%`} onChange={setHeroVol} />
            </GlassSurface>

            {/* Live Glass Card 3: Concentric Geometry Preview */}
            <GlassSurface radius={20} material="clear" specular style={{ padding: 14, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 10 }}>
              <ConcentricBox radius={16} padding={8} style={{ background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.35)" }}>
                <div style={{ fontSize: 12, fontWeight: 650, color: "#fff" }}>ConcentricBox</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.82)", marginTop: 2 }}>R_inner = R_outer - pad</div>
              </ConcentricBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "#fff" }}>
                  <span>Optical Saturation</span>
                  <strong>205%</strong>
                </div>
                <Progress value={heroVol} />
              </div>
            </GlassSurface>
          </div>
        </div>
      </section>

      {/* What's New Editorial Bento Grid (Exact M3 Home Section Pattern) */}
      <section className="m3-section">
        <h2 className="m3-section-title">What&apos;s new in Liquid Glass 27</h2>
        <div className="m3-bento-grid">
          <button type="button" className="m3-editorial-card" onClick={() => onNavigate("components", "buttons")}>
            <div className="m3-card-media stage-bg-tahoe">
              <GlassSurface elevation="pill" lens style={{ padding: "10px 14px", display: "flex", gap: 8 }}>
                <Button variant="primary" size="sm">Primary</Button>
                <Button variant="glass" size="sm">Glass</Button>
                <Button variant="tinted" size="sm">Tinted</Button>
              </GlassSurface>
            </div>
            <div className="m3-card-body">
              <div className="m3-card-meta">Components · {COMPONENT_CATALOG.length} Ready · M3 + macOS 27 Complete</div>
              <h3>Complete M3 &amp; macOS 27 React 19 suite</h3>
              <p>Every Material 3 Web component plus macOS 27 desktop chrome — Buttons, FAB, IconButton, DatePicker, List, Menu, Window, MenuBar, Dock, Table, Sheet, Select, Accordion, and more.</p>
            </div>
          </button>

          <button type="button" className="m3-editorial-card" onClick={() => onNavigate("studio")}>
            <div className="m3-card-media stage-bg-sierra">
              <GlassSurface radius={20} specular style={{ padding: "16px 20px", width: 280 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Live Optical Token Export</div>
                <code style={{ fontSize: 11.5, opacity: 0.85 }}>--lg-blur: 28px; --lg-sat: 205%;</code>
              </GlassSurface>
            </div>
            <div className="m3-card-body">
              <div className="m3-card-meta">Tooling · Theme Builder</div>
              <h3>Liquid Glass Material Studio</h3>
              <p>Tune backdrop blur, chromatic saturation, specular rim strength, and concentric radii in real time and export CSS design tokens in one click.</p>
            </div>
          </button>

          <button type="button" className="m3-editorial-card" onClick={() => onNavigate("foundations")}>
            <div className="m3-card-media stage-bg-pacific">
              <ConcentricBox radius={24} padding={10} style={{ background: "rgba(255,255,255,0.22)", border: "1.5px solid rgba(255,255,255,0.5)", width: 220 }}>
                <ConcentricBox padding={10} style={{ background: "rgba(255,255,255,0.26)", border: "1.5px dashed rgba(255,255,255,0.7)", textAlign: "center", color: "#fff", fontWeight: 650, fontSize: 12 }}>
                  24px → 14px → 8px
                </ConcentricBox>
              </ConcentricBox>
            </div>
            <div className="m3-card-body">
              <div className="m3-card-meta">Foundations · Optical Geometry</div>
              <h3>Automatic Concentric Corner Context</h3>
              <p>Nest &lt;ConcentricBox&gt; containers and every child surface automatically inherits mathematically aligned inner radii.</p>
            </div>
          </button>

          <button type="button" className="m3-editorial-card" onClick={() => onNavigate("styles")}>
            <div className="m3-card-media stage-bg-aurora">
              <div style={{ display: "flex", gap: 10 }}>
                <GlassSurface material="regular" radius={16} style={{ width: 82, height: 82, display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 600 }}>Regular</GlassSurface>
                <GlassSurface material="clear" radius={16} style={{ width: 82, height: 82, display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 600 }}>Clear</GlassSurface>
                <GlassSurface material="tinted" radius={16} style={{ width: 82, height: 82, display: "grid", placeItems: "center", fontSize: 11.5, fontWeight: 600 }}>Tinted</GlassSurface>
              </div>
            </div>
            <div className="m3-card-body">
              <div className="m3-card-meta">Styles · Adaptive Materials</div>
              <h3>Light, Obsidian Dark &amp; Tinted Glass</h3>
              <p>Built-in dynamic nocturnal adaptation, 135° Fresnel specular rims, micro-grain texture, and Reduced Transparency accessibility fallback.</p>
            </div>
          </button>
        </div>
      </section>

      {/* Architecture Strip */}
      <section className="m3-section">
        <h2 className="m3-section-title">Design system architecture</h2>
        <div className="m3-bento-3">
          <div className="m3-editorial-card" style={{ cursor: "default", padding: 24 }}>
            <Badge tone="accent" style={{ width: "fit-content", marginBottom: 12 }}>@liquid-glass/tokens</Badge>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Pure CSS Variable Tokens</h3>
            <p style={{ fontSize: 13.5, color: "var(--site-text-2)", lineHeight: 1.55 }}>Zero runtime CSS-in-JS. Works natively in Vite, Next.js App Router, Remix, and alongside Tailwind CSS.</p>
          </div>
          <div className="m3-editorial-card" style={{ cursor: "default", padding: 24 }}>
            <Badge tone="success" style={{ width: "fit-content", marginBottom: 12 }}>@liquid-glass/react</Badge>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Accessible Primitives</h3>
            <p style={{ fontSize: 13.5, color: "var(--site-text-2)", lineHeight: 1.55 }}>Roving keyboard focus, Escape dismissal, Portal layering, and semantic WAI-ARIA attributes out of the box.</p>
          </div>
          <div className="m3-editorial-card" style={{ cursor: "default", padding: 24 }}>
            <Badge style={{ width: "fit-content", marginBottom: 12 }}>Performance Guardrails</Badge>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Single-Filter GPU Discipline</h3>
            <p style={{ fontSize: 13.5, color: "var(--site-text-2)", lineHeight: 1.55 }}>One shared procedural SVG convex lens filter and a single RAF-throttled specular pointer observer at root.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
