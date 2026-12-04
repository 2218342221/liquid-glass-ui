import React, { useMemo, useRef, useState } from "react";
import {
  Button,
  CommandPalette,
  ContextMenu,
  LiquidGlassProvider,
  NavigationDrawer,
  NavigationRail,
  SegmentedControl,
  Select,
  Sheet,
  Switch,
  ToastProvider,
  Tooltip,
  useLiquidGlass,
  useToast,
  WALLPAPER_PRESETS,
  type CommandItem,
  type ContextMenuItem,
  type LiquidTheme,
  type LiquidWallpaper,
  type NavigationDrawerSection,
  type NavigationRailItem,
} from "@liquid-glass/react";
import { COMPONENT_CATALOG } from "./data/catalog";
import { ComponentDetailPage, ComponentsOverviewPage } from "./pages/ComponentPage";
import { HomePage } from "./pages/HomePage";
import { FoundationsPage, GetStartedPage, MaterialStudioPage, StylesPage } from "./pages/StudioPages";

type SectionId = "home" | "get-started" | "foundations" | "styles" | "components" | "studio";

function DocsShell() {
  const {
    theme,
    setTheme,
    wallpaper,
    setWallpaper,
    reducedTransparency,
    setReducedTransparency,
    lensEnabled,
    setLensEnabled,
    specularEnabled,
    setSpecularEnabled,
  } = useLiquidGlass();
  const { toast } = useToast();
  const mainRef = useRef<HTMLDivElement | null>(null);

  const [section, setSection] = useState<SectionId>("home");
  const [activeCompId, setActiveCompId] = useState<string>("overview");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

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

  const drawerSections: ReadonlyArray<NavigationDrawerSection> = useMemo(() => {
    const categories = ["Actions", "Selection", "Containment", "Navigation", "Overlays", "Communication"] as const;
    return [
      {
        items: [{ id: "overview", label: "Components overview", badge: String(COMPONENT_CATALOG.length) }],
      },
      ...categories.map((cat) => ({
        title: cat,
        items: COMPONENT_CATALOG.filter((c) => c.category === cat).map((c) => ({ id: c.id, label: c.name })),
      })),
    ];
  }, []);

  const commands: ReadonlyArray<CommandItem> = useMemo(
    () => [
      { id: "home", label: "Home — Liquid Glass 27", hint: "Section", onSelect: () => navigate("home") },
      { id: "start", label: "Get Started — Installation", hint: "Section", onSelect: () => navigate("get-started") },
      { id: "found", label: "Foundations — Concentric Geometry", hint: "Section", onSelect: () => navigate("foundations") },
      { id: "styles", label: "Styles — Optical Material Tokens", hint: "Section", onSelect: () => navigate("styles") },
      { id: "studio", label: "Material Studio — Live Theme Builder", hint: "Tool", onSelect: () => navigate("studio") },
      { id: "settings", label: "Open Optical Settings Sheet", hint: "Sheet", onSelect: () => setSettingsOpen(true) },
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
    { id: "c-settings", label: "Optical Settings Sheet", onSelect: () => setSettingsOpen(true) },
    { id: "c-studio", label: "Open Material Studio", onSelect: () => navigate("studio") },
    { id: "sep1", separator: true },
    { id: "c-dark", label: "Dark Obsidian Theme", onSelect: () => setTheme("dark") },
    { id: "c-light", label: "Light Liquid Theme", onSelect: () => setTheme("light") },
    { id: "c-tinted", label: "Tinted Glass Theme", onSelect: () => setTheme("tinted") },
  ];

  const railItems: ReadonlyArray<NavigationRailItem> = [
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
        {/* Dogfooded @liquid-glass/react NavigationRail */}
        <NavigationRail
          items={railItems}
          activeId={section}
          onSelect={(id) => navigate(id, id === "components" ? activeCompId : undefined)}
          topSlot={
            <Tooltip content="Spotlight Search (⌘K)" placement="right">
              <Button
                variant="glass"
                iconOnly
                aria-label="Search"
                style={{ width: 42, height: 42, marginBottom: 4 }}
                onClick={() => setCmdOpen(true)}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </Button>
            </Tooltip>
          }
          footerSlot={
            <>
              <Tooltip content="Optical Settings Sheet" placement="right">
                <Button variant="glass" iconOnly aria-label="Optical settings" onClick={() => setSettingsOpen(true)}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M4 8h16M4 16h16" />
                    <circle cx="9" cy="8" r="2" fill="currentColor" />
                    <circle cx="15" cy="16" r="2" fill="currentColor" />
                  </svg>
                </Button>
              </Tooltip>
              <Tooltip content={`Theme: ${theme}`} placement="right">
                <Button variant="glass" iconOnly aria-label="Switch theme" onClick={cycleTheme}>
                  {theme === "light" ? (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
                  )}
                </Button>
              </Tooltip>
            </>
          }
        />

        {/* Dogfooded @liquid-glass/react NavigationDrawer */}
        {section === "components" && (
          <NavigationDrawer
            sections={drawerSections}
            activeId={activeCompId}
            onSelect={(id) => navigate("components", id)}
            ariaLabel="Components navigation"
          />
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
              <ComponentDetailPage doc={activeComponent} onNavigate={navigate} />
            ) : (
              <ComponentsOverviewPage onSelectComponent={(id) => navigate("components", id)} />
            ))}
        </main>

        {/* Dogfooded @liquid-glass/react Sheet for Live Optical Controls */}
        <Sheet
          open={settingsOpen}
          onOpenChange={setSettingsOpen}
          side="right"
          title="Optical System Settings"
          description="Live global settings controlled by LiquidGlassProvider."
          footer={<Button variant="primary" onClick={() => setSettingsOpen(false)}>Done</Button>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8, color: "var(--lg-text-secondary)" }}>Appearance Theme</div>
              <SegmentedControl<LiquidTheme>
                value={theme}
                onChange={setTheme}
                options={[
                  { value: "dark", label: "Dark" },
                  { value: "light", label: "Light" },
                  { value: "tinted", label: "Tinted" },
                ]}
              />
            </div>
            <Select<Exclude<LiquidWallpaper, "none">>
              label="Stage Wallpaper Preset"
              value={wallpaper === "none" ? "tahoe" : wallpaper}
              onChange={(w) => setWallpaper(w)}
              options={WALLPAPER_PRESETS.map((wp) => ({ value: wp.id, label: wp.name, hint: wp.subtitle }))}
            />
            <Switch label="Reduced Transparency (A11y)" checked={reducedTransparency} onCheckedChange={setReducedTransparency} />
            <Switch label="SVG Convex Lens Refraction" checked={lensEnabled} onCheckedChange={setLensEnabled} />
            <Switch label="Cursor Specular Glint" checked={specularEnabled} onCheckedChange={setSpecularEnabled} />
          </div>
        </Sheet>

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
