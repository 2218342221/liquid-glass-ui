import React, { useEffect, useState } from "react";
import { Badge, Button, Tabs, useToast } from "@liquid-glass/react";
import { COMPONENT_CATALOG, type ComponentDoc } from "../data/catalog";

type DetailTab = "overview" | "specs" | "guidelines" | "accessibility";

export function ComponentsOverviewPage({ onSelectComponent }: { onSelectComponent: (id: string) => void }) {
  return (
    <div className="m3-container">
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <div style={{ marginBottom: 14 }}>
            <Badge tone="accent">{COMPONENT_CATALOG.length} Components</Badge>
          </div>
          <h1>Components</h1>
          <p>
            Interactive Liquid Glass building blocks for React 19 — complete with design specs, optical anatomy diagrams, live playgrounds, and accessibility guarantees.
          </p>
        </div>
        <div className="m3-hero-stage stage-bg-tahoe">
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

      <section className="m3-section">
        <h2 className="m3-section-title">All components</h2>
        <div className="m3-bento-3">
          {COMPONENT_CATALOG.map((item) => (
            <button key={item.id} type="button" className="m3-editorial-card" onClick={() => onSelectComponent(item.id)}>
              <div className={`m3-card-media ${item.stageBg}`}>
                <div style={{ pointerEvents: "none", transform: "scale(0.88)" }}>{item.renderHero()}</div>
              </div>
              <div className="m3-card-body">
                <div className="m3-card-meta">{item.category}</div>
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

export function ComponentDetailPage({ doc }: { doc: ComponentDoc }) {
  const { toast } = useToast();
  const [tab, setTab] = useState<DetailTab>("overview");
  const [stageBg, setStageBg] = useState(doc.stageBg);

  useEffect(() => {
    setTab("overview");
    setStageBg(doc.stageBg);
  }, [doc.id, doc.stageBg]);

  return (
    <div className="m3-container">
      {/* 50/50 Split Hero — Matches m3.material.io Component Header */}
      <section className="m3-hero-split">
        <div className="m3-hero-text">
          <h1>{doc.name}</h1>
          <p>{doc.summary}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Badge tone="accent">React 19</Badge>
            <Badge tone="success">Zero Deps</Badge>
            <Badge>{doc.category}</Badge>
          </div>
        </div>
        <div className={`m3-hero-stage ${stageBg}`}>
          {doc.renderHero()}
        </div>
      </section>

      {/* Full-Width 4-Tab Bar (Overview / Specs / Guidelines / Accessibility) */}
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
      <div className="m3-doc-grid">
        <div>
          {tab === "overview" && (
            <>
              <section id="sec-principles">
                <ul className="m3-bullets">
                  {doc.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </section>

              {/* M3 Numbered Anatomy Diagram */}
              <section id="sec-anatomy">
                <div className="m3-anatomy-card">
                  <div className="m3-anatomy-callout-row">
                    {doc.anatomy.map((part) => (
                      <div key={part.num} className="m3-anatomy-item">
                        {part.visual}
                        <span className="m3-callout-num">{part.num}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="m3-legend">
                  {doc.anatomy.map((part) => (
                    <div key={part.num} className="m3-legend-row">
                      <span className="m3-callout-num">{part.num}</span>
                      <span>{part.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Live Interactive Playground */}
              <section id="sec-playground" style={{ marginBottom: 42 }}>
                <h2 className="m3-section-title">Interactive Playground</h2>
                <div className="m3-playground">
                  <div className={`m3-playground-stage ${stageBg}`}>
                    {doc.renderPlayground()}
                  </div>
                  <div className="m3-playground-bar">
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, color: "var(--site-text-3)" }}>Backdrop:</span>
                      {(["stage-bg-tahoe", "stage-bg-sierra", "stage-bg-pacific", "stage-bg-aurora"] as const).map((bg) => (
                        <Button
                          key={bg}
                          size="sm"
                          variant={stageBg === bg ? "primary" : "glass"}
                          onClick={() => setStageBg(bg)}
                        >
                          {bg.replace("stage-bg-", "")}
                        </Button>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      variant="tinted"
                      onClick={() => {
                        navigator.clipboard?.writeText(doc.code).catch(() => {});
                        toast(`Copied ${doc.name} TSX snippet`);
                      }}
                    >
                      Copy TSX
                    </Button>
                  </div>
                </div>
                <pre className="m3-code-box">{doc.code}</pre>
              </section>

              {/* Availability & Resources Table (Exact M3 Bottom Table) */}
              <section id="sec-resources">
                <h2 className="m3-section-title">Availability &amp; resources</h2>
                <div className="m3-table-wrap">
                  <table className="m3-table">
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>Resource</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>React Package</td>
                        <td><code>@liquid-glass/react</code> ({doc.name})</td>
                        <td><Badge tone="success">Available</Badge></td>
                      </tr>
                      <tr>
                        <td>Design Tokens</td>
                        <td><code>@liquid-glass/tokens/styles.css</code></td>
                        <td><Badge tone="success">Available</Badge></td>
                      </tr>
                      <tr>
                        <td>Zero External UI Deps</td>
                        <td>Pure CSS Variables + WAI-ARIA React</td>
                        <td><Badge tone="accent">Verified</Badge></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {tab === "specs" && (
            <section>
              <h2 className="m3-section-title">Optical tokens &amp; measurements</h2>
              <div className="m3-table-wrap">
                <table className="m3-table">
                  <thead>
                    <tr>
                      <th>Token / Property</th>
                      <th>Specification</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.specs.map((row) => (
                      <tr key={row.token}>
                        <td><code>{row.token}</code></td>
                        <td><code>{row.value}</code></td>
                        <td>{row.role}</td>
                      </tr>
                    ))}
                    <tr>
                      <td><code>--lg-fresnel-rim</code></td>
                      <td><code>135deg masked 1px rim</code></td>
                      <td>Directional optical edge refraction</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {tab === "guidelines" && (
            <section>
              <h2 className="m3-section-title">Usage guidelines</h2>
              <div className="m3-dodont-grid">
                <div className="m3-guideline-card">
                  <div className="m3-guideline-head">
                    <span className="m3-guideline-icon do" aria-hidden="true">
                      <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.6 7.4l2.8 2.8 6-6.2" />
                      </svg>
                    </span>
                    <span>Do</span>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--site-text-2)" }}>{doc.doText}</p>
                </div>
                <div className="m3-guideline-card">
                  <div className="m3-guideline-head">
                    <span className="m3-guideline-icon dont" aria-hidden="true">
                      <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M3.2 3.2l7.6 7.6M10.8 3.2l-7.6 7.6" />
                      </svg>
                    </span>
                    <span>Don&apos;t</span>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--site-text-2)" }}>{doc.dontText}</p>
                </div>
              </div>
            </section>
          )}

          {tab === "accessibility" && (
            <section>
              <h2 className="m3-section-title">Keyboard &amp; assistive tech</h2>
              <div className="m3-table-wrap">
                <table className="m3-table">
                  <thead>
                    <tr>
                      <th>Key / Attribute</th>
                      <th>Expected Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.a11y.map((row) => (
                      <tr key={row.keyOrAttr}>
                        <td><code>{row.keyOrAttr}</code></td>
                        <td>{row.behavior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        {/* Right Sticky "On this page" TOC */}
        <aside className="m3-toc" aria-label="On this page">
          <div className="m3-toc-label">On this page</div>
          <strong style={{ fontSize: 14, marginBottom: 4 }}>{doc.name}</strong>
          {tab === "overview" ? (
            <>
              <a href="#sec-principles">Key principles</a>
              <a href="#sec-anatomy">Anatomy</a>
              <a href="#sec-playground">Interactive playground</a>
              <a href="#sec-resources">Availability &amp; resources</a>
            </>
          ) : (
            <span style={{ fontSize: 12.5, color: "var(--site-text-3)" }}>Viewing {tab} specification</span>
          )}
        </aside>
      </div>
    </div>
  );
}
