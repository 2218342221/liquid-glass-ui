import React, { useMemo, useRef, useState } from "react";
import {
  CommandPalette,
  ContextMenu,
  LiquidGlassProvider,
  ToastProvider,
  useLiquidGlass,
  useToast,
  type CommandItem,
  type ContextMenuItem,
  type LiquidTheme,
} from "@liquid-glass/react";
import { COMPONENT_CATALOG } from "./data/catalog";
import { ComponentDetailPage, ComponentsOverviewPage } from "./pages/ComponentPage";
import { HomePage } from "./pages/HomePage";
import { FoundationsPage, GetStartedPage, MaterialStudioPage, StylesPage } from "./pages/StudioPages";

type SectionId = "home" | "get-started" | "foundations" | "styles" | "components" | "studio";

function DocsShell() {
  const { theme, setTheme, reducedTransparency, setReducedTransparency } = useLiquidGlass();
  const { toast } = useToast();
  const mainRef = useRef<HTMLDivElement | null>(null);

  const [section, setSection] = useState<SectionId>("home");
  const [activeCompId, setActiveCompId] = useState<string>("overview");
  const [cmdOpen, setCmdOpen] = useState(false);

  const scrollTop = () => mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });

  const navigate = (nextSection: string, componentId?: string) => {
    setSection(nextSection as SectionId);
    if (nextSection === "components") {
      setActiveCompId(componentId ?? "overview");
    }
    scrollTop();
  };

  const activeComponent = useMemo(
    () => COMPONENT_CATALOG.find((c) => c.id === activeCompId) ?? null,
    [activeCompId]
  );

  const cycleTheme = () => {
    const order: LiquidTheme[] = ["dark", "light", "tinted"];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
    toast(`Switched theme: ${next}`);
  };

  const commands: ReadonlyArray<CommandItem> = useMemo(
    () => [
      { id: "home", label: "Home — Liquid Glass 27", hint: "Section", onSelect: () => navigate("home") },
      { id: "start", label: "Get Started — Installation", hint: "Section", onSelect: () => navigate("get-started") },
      { id: "found", label: "Foundations — Concentric Geometry", hint: "Section", onSelect: () => navigate("foundations") },
      { id: "styles", label: "Styles — Optical Material Tokens", hint: "Section", onSelect: () => navigate("styles") },
      { id: "studio", label: "Material Studio — Live Theme Builder", hint: "Tool", onSelect: () => navigate("studio") },
      { id: "theme-dark", label: "Theme: Dark Obsidian Glass", hint: "Appearance", onSelect: () => setTheme("dark") },
      { id: "theme-light", label: "Theme: Light Liquid Glass", hint: "Appearance", onSelect: () => setTheme("light") },
      { id: "theme-tinted", label: "Theme: Tinted Chromatic Glass", hint: "Appearance", onSelect: () => setTheme("tinted") },
      ...COMPONENT_CATALOG.map((c) => ({
        id: `comp-${c.id}`,
        label: c.name,
        hint: `Component · ${c.category}`,
        keywords: c.summary,
        onSelect: () => navigate("components", c.id),
      })),
    ],
    [setTheme]
  );

  const contextItems: ReadonlyArray<ContextMenuItem> = [
    { id: "c-search", label: "Search Docs & Components", shortcut: "⌘K", onSelect: () => setCmdOpen(true) },
    { id: "c-studio", label: "Open Material Studio", onSelect: () => navigate("studio") },
    { id: "sep1", separator: true },
    { id: "c-dark", label: "Dark Obsidian Theme", onSelect: () => setTheme("dark") },
    { id: "c-light", label: "Light Liquid Theme", onSelect: () => setTheme("light") },
    { id: "c-tinted", label: "Tinted Glass Theme", onSelect: () => setTheme("tinted") },
  ];

  const railItems: ReadonlyArray<{ id: SectionId; label: string; icon: React.ReactNode }> = [
    {
      id: "home",
      label: "Home",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" /></svg>,
    },
    {
      id: "get-started",
      label: "Get started",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>,
    },
    {
      id: "foundations",
      label: "Foundations",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="6" /><rect x="8" y="8" width="8" height="8" rx="2.5" /></svg>,
    },
    {
      id: "styles",
      label: "Styles",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.6-1.5-.4-.4-.6-.9-.6-1.5 0-1.2 1-2.2 2.2-2.2H18a3 3 0 0 0 3-3c0-4.2-4-7.6-9-7.6z" /></svg>,
    },
    {
      id: "components",
      label: "Components",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg>,
    },
    {
      id: "studio",
      label: "Studio",
      icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M4 8h16M4 16h16" /><circle cx="9" cy="8" r="2.2" fill="currentColor" /><circle cx="15" cy="16" r="2.2" fill="currentColor" /></svg>,
    },
  ];

  return (
    <ContextMenu items={contextItems}>
      <div className="m3-shell">
        {/* Far-Left 82px Navigation Rail (Exact M3 Pattern) */}
        <aside className="m3-rail" aria-label="Primary navigation">
          <button
            type="button"
            className="m3-rail-search"
            title="Search docs & components (⌘K)"
            aria-label="Search"
            onClick={() => setCmdOpen(true)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>

          <nav className="m3-rail-nav">
            {railItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="m3-rail-item"
                data-active={section === item.id ? "true" : "false"}
                onClick={() => navigate(item.id, item.id === "components" ? activeCompId : undefined)}
              >
                <span className="m3-rail-pill">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="m3-rail-footer">
            <button
              type="button"
              className="m3-rail-circle"
              title={`Reduced Transparency: ${reducedTransparency ? "ON" : "OFF"}`}
              aria-label="Toggle reduced transparency"
              onClick={() => {
                setReducedTransparency(!reducedTransparency);
                toast(!reducedTransparency ? "Reduced Transparency: ON" : "Liquid Glass Transparency: ON");
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <path d="M4 12h16" />
              </svg>
            </button>
            <button
              type="button"
              className="m3-rail-circle"
              title={`Appearance: ${theme} (Click to switch Light / Dark / Tinted)`}
              aria-label="Switch appearance theme"
              onClick={cycleTheme}
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
              )}
            </button>
          </div>
        </aside>

        {/* Secondary Component Drawer (Opens seamlessly when in Components, matching M3 Screenshot 3!) */}
        {section === "components" && (
          <aside className="m3-drawer" aria-label="Components list">
            <button
              type="button"
              className="m3-drawer-item"
              data-active={activeCompId === "overview" ? "true" : "false"}
              onClick={() => navigate("components", "overview")}
            >
              <span>Components overview</span>
            </button>
            <div className="m3-drawer-group">All {COMPONENT_CATALOG.length} Components</div>
            {COMPONENT_CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                className="m3-drawer-item"
                data-active={activeCompId === item.id ? "true" : "false"}
                onClick={() => navigate("components", item.id)}
              >
                <span>{item.name}</span>
              </button>
            ))}
          </aside>
        )}

        {/* Main Editorial Reading & Showcase Canvas */}
        <main ref={mainRef} className="m3-main">
          {section === "home" && <HomePage onNavigate={navigate} />}
          {section === "get-started" && <GetStartedPage />}
          {section === "foundations" && <FoundationsPage />}
          {section === "styles" && <StylesPage />}
          {section === "studio" && <MaterialStudioPage />}
          {section === "components" &&
            (activeComponent ? (
              <ComponentDetailPage doc={activeComponent} />
            ) : (
              <ComponentsOverviewPage onSelectComponent={(id) => navigate("components", id)} />
            ))}
        </main>

        <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} items={commands} />
      </div>
    </ContextMenu>
  );
}

export function App() {
  return (
    <LiquidGlassProvider defaultTheme="dark" defaultWallpaper="tahoe" renderWallpaper={false} renderGrain={false}>
      <ToastProvider>
        <DocsShell />
      </ToastProvider>
    </LiquidGlassProvider>
  );
}
