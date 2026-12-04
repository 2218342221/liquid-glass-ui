import React, { useEffect, useState } from "react";
import { Alert, Badge, Breadcrumb, CodeBlock, Table, Tabs, useToast } from "@liquid-glass/react";
import { COMPONENT_CATALOG, type ComponentDoc } from "../data/catalog";

type DetailTab = "overview" | "specs" | "guidelines" | "accessibility";

export function ComponentsOverviewPage({ onSelectComponent }: { onSelectComponent: (id: string) => void }) {
  return (
    <div className="docs-container">
      <section className="docs-hero-split">
        <div className="docs-hero-text">
          <div style={{ marginBottom: 14 }}>
            <Badge tone="accent">{COMPONENT_CATALOG.length} Components</Badge>
          </div>
          <h1>Components</h1>
          <p>
            Interactive Liquid Glass building blocks for React 19 — complete with design specs, optical anatomy diagrams, live playgrounds, and accessibility guarantees.
          </p>
        </div>
        <div className="docs-hero-stage stage-bg-tahoe">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 420, width: "100%" }}>
            {COMPONENT_CATALOG.slice(0, 4).map((c) => (
              <div
                key={c.id}
                onClick={() => onSelectComponent(c.id)}
                style={{
                  cursor: "pointer",
                  padding: 16,
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.22)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.38)",
                  color: "#fff",
                }}
              >
                <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 4 }}>{c.category}</div>
                <strong style={{ fontSize: 15 }}>{c.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2 className="docs-section-title">All {COMPONENT_CATALOG.length} components</h2>
        <div className="docs-bento-3">
          {COMPONENT_CATALOG.map((item) => (
            <button key={item.id} type="button" className="docs-editorial-card" onClick={() => onSelectComponent(item.id)}>
              <div className={`docs-card-media ${item.stageBg}`}>
                <div style={{ pointerEvents: "none", transform: "scale(0.84)" }}>{item.renderHero()}</div>
              </div>
              <div className="docs-card-body">
                <div className="docs-card-meta">{item.category}</div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ComponentDetailPage({
  doc,
  onNavigate,
}: {
  doc: ComponentDoc;
  onNavigate: (section: string, componentId?: string) => void;
}) {
  const { toast } = useToast();
  const [tab, setTab] = useState<DetailTab>("overview");
  const [stageBg, setStageBg] = useState(doc.stageBg);

  useEffect(() => {
    setTab("overview");
    setStageBg(doc.stageBg);
  }, [doc.id, doc.stageBg]);

  const availabilityRows = [
    { type: "React Package", resource: `@liquid-glass/react (${doc.name})`, status: "Available", tone: "success" as const },
    { type: "Design Tokens", resource: "@liquid-glass/tokens/styles.css", status: "Available", tone: "success" as const },
    { type: "Zero UI Deps", resource: "Pure CSS Variables + WAI-ARIA React", status: "Verified", tone: "accent" as const },
  ];

  return (
    <div className="docs-container">
      <div style={{ marginBottom: 12 }}>
        <Breadcrumb
          items={[
            { id: "home", label: "Home", onClick: () => onNavigate("home") },
            { id: "components", label: "Components", onClick: () => onNavigate("components", "overview") },
            { id: doc.id, label: doc.name },
          ]}
        />
      </div>

      {/* 50/50 Split Hero */}
      <section className="docs-hero-split">
        <div className="docs-hero-text">
          <h1>{doc.name}</h1>
          <p>{doc.summary}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Badge tone="accent">React 19</Badge>
            <Badge tone="success">Zero Deps</Badge>
            <Badge>{doc.category}</Badge>
          </div>
        </div>
        <div className={`docs-hero-stage ${stageBg}`}>
          {doc.renderHero()}
        </div>
      </section>

      {/* Full-Width 4-Tab Bar */}
      <Tabs<DetailTab>
        value={tab}
        onChange={setTab}
        items={[
          { id: "overview", label: "Overview" },
          { id: "specs", label: "Specs" },
          { id: "guidelines", label: "Guidelines" },
          { id: "accessibility", label: "Accessibility" },
        ]}
      />

      {/* Editorial Body + Right-Side Sticky "On this page" TOC */}
      <div className="docs-doc-grid">
        <div>
          {tab === "overview" && (
            <>
              <section id="sec-principles">
                <ul className="docs-bullets">
                  {doc.bullets.map((b, i) => (
                    <li key={i}>
                      <span className="docs-bullet-icon" aria-hidden="true">
                        <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2.8 7.3l2.7 2.7 5.7-6" />
                        </svg>
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="sec-anatomy">
                <div className="docs-anatomy-card">
                  <div className="docs-anatomy-callout-row">
                    {doc.anatomy.map((part) => (
                      <div key={part.num} className="docs-anatomy-item">
                        {part.visual}
                        <span className="docs-callout-num">{part.num}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="docs-legend">
                  {doc.anatomy.map((part) => (
                    <div key={part.num} className="docs-legend-row">
                      <span className="docs-callout-num">{part.num}</span>
                      <span>{part.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section id="sec-playground" style={{ marginBottom: 42 }}>
                <h2 className="docs-section-title">Interactive Playground</h2>
                <div className="docs-playground-frame">
                  <div className={`docs-playground-stage ${stageBg}`}>
                    {doc.renderPlayground()}
                    <div className="docs-playground-dock" role="group" aria-label="Stage wallpaper">
                      {(
                        [
                          { bg: "stage-bg-tahoe", name: "Tahoe", swatch: "linear-gradient(135deg,#4ec5ff,#ff8b78)" },
                          { bg: "stage-bg-sierra", name: "Sierra", swatch: "linear-gradient(135deg,#ff7a59,#c454ff)" },
                          { bg: "stage-bg-pacific", name: "Pacific", swatch: "linear-gradient(135deg,#34e8c4,#185eb6)" },
                          { bg: "stage-bg-aurora", name: "Aurora", swatch: "linear-gradient(135deg,#161d46,#31d2ff)" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.bg}
                          type="button"
                          title={opt.name}
                          aria-label={`${opt.name} backdrop`}
                          className="docs-wp-orb"
                          data-active={stageBg === opt.bg ? "true" : "false"}
                          style={{ background: opt.swatch }}
                          onClick={() => setStageBg(opt.bg)}
                        />
                      ))}
                    </div>
                  </div>
                  <div style={{ ["--lg-radius" as string]: "18px" }}>
                    <CodeBlock
                      title={`${doc.name}.tsx`}
                      code={doc.code}
                      onCopy={() => toast(`Copied ${doc.name} TSX snippet`)}
                    />
                  </div>
                </div>
              </section>

              <section id="sec-resources">
                <h2 className="docs-section-title">Availability &amp; resources</h2>
                <Table
                  rows={availabilityRows}
                  columns={[
                    { key: "type", header: "Type", render: (r) => <strong style={{ fontWeight: 550, color: "var(--lg-text-primary)" }}>{r.type}</strong> },
                    { key: "res", header: "Resource", render: (r) => <code>{r.resource}</code> },
                    {
                      key: "st",
                      header: "Status",
                      render: (r) => (
                        <Badge>
                          <span className={`docs-status-dot ${r.tone}`} aria-hidden="true" />
                          <span>{r.status}</span>
                        </Badge>
                      ),
                    },
                  ]}
                />
              </section>
            </>
          )}

          {tab === "specs" && (
            <section>
              <h2 className="docs-section-title">Optical tokens &amp; measurements</h2>
              <Table
                rows={[
                  ...doc.specs,
                  { token: "--lg-fresnel-rim", value: "135deg masked 1px rim", role: "Directional optical edge refraction" },
                ]}
                columns={[
                  { key: "token", header: "Token / Property", render: (r) => <code>{r.token}</code> },
                  { key: "value", header: "Specification", render: (r) => <code>{r.value}</code> },
                  { key: "role", header: "Role", render: (r) => r.role },
                ]}
              />
            </section>
          )}

          {tab === "guidelines" && (
            <section>
              <h2 className="docs-section-title">Usage guidelines</h2>
              <div className="docs-dodont-grid">
                <Alert tone="success" title="Do">
                  {doc.doText}
                </Alert>
                <Alert tone="danger" title="Don't">
                  {doc.dontText}
                </Alert>
              </div>
            </section>
          )}

          {tab === "accessibility" && (
            <section>
              <h2 className="docs-section-title">Keyboard &amp; assistive tech</h2>
              <Table
                rows={doc.a11y}
                columns={[
                  { key: "k", header: "Key / Attribute", render: (r) => <code>{r.keyOrAttr}</code> },
                  { key: "b", header: "Expected Behavior", render: (r) => r.behavior },
                ]}
              />
            </section>
          )}
        </div>

        <aside className="docs-toc" aria-label="On this page">
          <div className="docs-toc-label">On this page</div>
          <div className="docs-toc-title">{doc.name}</div>
          {tab === "overview" ? (
            <>
              <a href="#sec-principles">Key principles</a>
              <a href="#sec-anatomy">Anatomy</a>
              <a href="#sec-playground">Interactive playground</a>
              <a href="#sec-resources">Availability &amp; resources</a>
            </>
          ) : (
            <span style={{ fontSize: 12.5, color: "var(--lg-text-tertiary)", padding: "4px 8px" }}>Viewing {tab} specification</span>
          )}
        </aside>
      </div>
    </div>
  );
}
