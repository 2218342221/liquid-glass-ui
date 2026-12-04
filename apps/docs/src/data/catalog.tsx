import React, { useState } from "react";
import { EXTRA_COMPONENTS } from "./catalogExtra";
import { M3_MAC_COMPONENTS } from "./catalogM3Mac";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  CommandPalette,
  ConcentricBox,
  ContextMenu,
  Dialog,
  Divider,
  Dock,
  FloatingSidebar,
  FloatingToolbar,
  GlassSurface,
  Popover,
  Progress,
  Radio,
  ScrollEdgeArea,
  SearchPill,
  SegmentedControl,
  Slider,
  Switch,
  Tabs,
  TextField,
  ToolbarCluster,
  Tooltip,
  useToast,
} from "@liquid-glass/react";

export interface ComponentSpecRow {
  token: string;
  value: string;
  role: string;
}

export interface A11yRow {
  keyOrAttr: string;
  behavior: string;
}

export interface AnatomyPart {
  num: number;
  label: string;
  visual: React.ReactNode;
}

export interface ComponentDoc {
  id: string;
  name: string;
  category: "Actions" | "Selection" | "Containment" | "Navigation" | "Overlays" | "Communication";
  summary: string;
  stageBg: "stage-bg-tahoe" | "stage-bg-sierra" | "stage-bg-pacific" | "stage-bg-aurora";
  bullets: string[];
  anatomy: AnatomyPart[];
  code: string;
  specs: ComponentSpecRow[];
  doText: string;
  dontText: string;
  a11y: A11yRow[];
  renderHero: () => React.ReactNode;
  renderPlayground: () => React.ReactNode;
}

function InteractiveButtons() {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <Button variant="primary" onClick={() => toast("Primary Liquid Button")}>Primary</Button>
      <Button variant="glass" onClick={() => toast("Regular Glass Button")}>Glass</Button>
      <Button variant="tinted" onClick={() => toast("Tinted Semantic Button")}>Tinted</Button>
      <Button variant="ghost" onClick={() => toast("Ghost Action")}>Ghost</Button>
      <Button
        variant="primary"
        loading={busy}
        onClick={() => {
          setBusy(true);
          window.setTimeout(() => setBusy(false), 1200);
        }}
      >
        {busy ? "Saving…" : "Test Loading"}
      </Button>
    </div>
  );
}

function InteractiveSegmented() {
  const [val, setVal] = useState<"all" | "glass" | "clear">("glass");
  return (
    <SegmentedControl
      value={val}
      onChange={setVal}
      options={[
        { value: "all", label: "Overview" },
        { value: "glass", label: "Liquid Glass" },
        { value: "clear", label: "Clear Mode" },
      ]}
    />
  );
}

function InteractiveSwitch() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <GlassSurface radius={18} style={{ padding: 18, width: 280, display: "flex", flexDirection: "column", gap: 12 }}>
      <Switch label="Spatial Audio" checked={a} onCheckedChange={setA} />
      <Switch label="Clear Glass Mode" checked={b} onCheckedChange={setB} />
    </GlassSurface>
  );
}

function InteractiveSlider() {
  const [v, setV] = useState(64);
  return (
    <GlassSurface radius={18} style={{ padding: 20, width: 310 }}>
      <Slider label="Display Brightness" value={v} valueLabel={`${v}%`} onChange={setV} />
    </GlassSurface>
  );
}

function InteractiveCheckbox() {
  const [c1, setC1] = useState(true);
  const [c2, setC2] = useState(false);
  return (
    <GlassSurface radius={18} style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, width: 270 }}>
      <Checkbox checked={c1 && c2} indeterminate={c1 !== c2} onCheckedChange={(v) => { setC1(v); setC2(v); }} label="Select all (Indeterminate)" />
      <Checkbox checked={c1} onCheckedChange={setC1} label="Enable Fresnel Rim" />
      <Checkbox checked={c2} onCheckedChange={setC2} label="Reduced Transparency" />
    </GlassSurface>
  );
}

function InteractiveRadio() {
  const [v, setV] = useState("regular");
  return (
    <GlassSurface radius={18} style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, width: 260 }} role="radiogroup">
      <Radio checked={v === "regular"} onSelect={() => setV("regular")} label="Regular Glass" />
      <Radio checked={v === "clear"} onSelect={() => setV("clear")} label="Clear Glass" />
      <Radio checked={v === "tinted"} onSelect={() => setV("tinted")} label="Tinted Glass" />
    </GlassSurface>
  );
}

function InteractiveChips() {
  const [sel, setSel] = useState<string[]>(["Liquid", "React 19"]);
  const toggle = (k: string) => setSel((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {["Liquid", "React 19", "Zero Deps", "Fresnel", "A11y"].map((tag) => (
        <Chip key={tag} selected={sel.includes(tag)} onClick={() => toggle(tag)}>
          {tag}
        </Chip>
      ))}
    </div>
  );
}

function InteractiveTextField() {
  const [txt, setTxt] = useState("Tahoe Dawn");
  return (
    <GlassSurface radius={20} style={{ padding: 20, width: 320 }}>
      <TextField
        label="Workspace Name"
        value={txt}
        onValueChange={setTxt}
        error={txt.trim().length < 2 ? "Name must be at least 2 characters" : undefined}
        hint="Synced across iCloud Glass"
        placeholder="Enter name…"
      />
    </GlassSurface>
  );
}

function InteractiveSearch() {
  const [q, setQ] = useState("");
  return <SearchPill value={q} onValueChange={setQ} placeholder="Search components…" shortcut="⌘K" style={{ width: 260 }} />;
}

function InteractiveTabs() {
  const [t, setT] = useState<"overview" | "specs" | "code">("overview");
  return (
    <div style={{ width: 360 }}>
      <Tabs
        value={t}
        onChange={setT}
        items={[
          { id: "overview", label: "Overview" },
          { id: "specs", label: "Specs" },
          { id: "code", label: "Code" },
        ]}
      />
    </div>
  );
}

function InteractiveDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Open Liquid Dialog</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Confirm optical preset"
        description="Dialog renders via React Portal with backdrop blur, Escape dismissal, and automatic focus restoration."
        footer={
          <>
            <Button variant="glass" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      />
    </>
  );
}

function InteractiveCommand() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>Launch Spotlight (⌘K)</Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        enableShortcut={false}
        items={[
          { id: "1", label: "Switch to Obsidian Dark", hint: "Theme", onSelect: () => toast("Selected Obsidian Dark") },
          { id: "2", label: "Export CSS Design Tokens", hint: "Studio", onSelect: () => toast("Exported Tokens") },
          { id: "3", label: "Inspect ConcentricBox", hint: "Primitive", onSelect: () => toast("Opened ConcentricBox") },
        ]}
      />
    </>
  );
}

function InteractiveToast() {
  const { toast } = useToast();
  return <Button variant="primary" onClick={() => toast("Liquid Glass HUD Notification")}>Trigger Toast HUD</Button>;
}

function InteractiveProgress() {
  const [val, setVal] = useState(72);
  return (
    <GlassSurface radius={18} style={{ padding: 20, width: 320, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
        <span>Rendering shaders…</span>
        <strong>{val}%</strong>
      </div>
      <Progress value={val} />
      <div style={{ display: "flex", gap: 8 }}>
        <Button size="sm" onClick={() => setVal((v) => Math.max(10, v - 18))}>-18%</Button>
        <Button size="sm" variant="primary" onClick={() => setVal((v) => Math.min(100, v + 18))}>+18%</Button>
      </div>
    </GlassSurface>
  );
}

function InteractiveSidebarDemo() {
  const [active, setActive] = useState("inbox");
  return (
    <ConcentricBox radius={24} padding={8}>
      <GlassSurface radius={24} style={{ padding: 8 }}>
        <FloatingSidebar
          width={210}
          activeId={active}
          onSelect={setActive}
          sections={[
            {
              title: "Favorites",
              items: [
                { id: "inbox", label: "Inbox", badge: "4" },
                { id: "gallery", label: "Refraction" },
                { id: "lab", label: "Material Lab" },
              ],
            },
          ]}
        />
      </GlassSurface>
    </ConcentricBox>
  );
}

function InteractiveDockDemo() {
  const { toast } = useToast();
  return (
    <Dock
      items={[
        { id: "finder", label: "Finder", active: true, background: "linear-gradient(145deg,#47b2ff,#0a68ff)", darkTint: "#58b4ff", icon: <span>F</span>, onClick: () => toast("Finder") },
        { id: "music", label: "Music", active: true, background: "linear-gradient(145deg,#ff678b,#ff2e55)", darkTint: "#ff6b8b", icon: <span>♪</span>, onClick: () => toast("Music") },
        { id: "notes", label: "Notes", background: "linear-gradient(145deg,#ffd659,#f79e00)", darkTint: "#ffd659", icon: <span>✎</span>, onClick: () => toast("Notes") },
        { id: "studio", label: "Studio", background: "linear-gradient(145deg,#9370ff,#4f36eb)", darkTint: "#b290ff", icon: <span>✦</span>, onClick: () => toast("Studio") },
      ]}
    />
  );
}

const DEFAULT_A11Y: A11yRow[] = [
  { keyOrAttr: "Tab / Shift+Tab", behavior: "Moves keyboard focus sequentially with a 2px accent focus ring" },
  { keyOrAttr: "Enter / Space", behavior: "Activates focused interactive controls cleanly" },
  { keyOrAttr: "prefers-reduced-transparency", behavior: "Automatically falls back to high-contrast opaque substrates" },
];

export const BASE_COMPONENTS: ReadonlyArray<ComponentDoc> = [
  {
    id: "badges",
    name: "Badges",
    category: "Communication",
    summary: "Badges show notifications, counts, or semantic status inside navigation items, cards, and liquid pills.",
    stageBg: "stage-bg-sierra",
    bullets: [
      "Can contain concise status labels, version numbers, or counts",
      "Three semantic tones: neutral, accent, and success with Dark/Tinted luminance adaptation",
      "Capsule geometry (9999px) harmonizes cleanly with macOS 27 toolbar pills",
      "Keep labels brief (1–3 words or ≤4 numeric characters)",
    ],
    anatomy: [
      { num: 1, label: "Neutral translucent pill badge", visual: <Badge>v0.1</Badge> },
      { num: 2, label: "Accent semantic badge", visual: <Badge tone="accent">macOS 27</Badge> },
      { num: 3, label: "Success status indicator badge", visual: <Badge tone="success">60fps GPU</Badge> },
    ],
    code: `import { Badge } from "@liquid-glass/react";\n\n<Badge>Neutral</Badge>\n<Badge tone="accent">macOS 27</Badge>\n<Badge tone="success">Online</Badge>`,
    specs: [
      { token: "--lg-radius-pill", value: "9999px", role: "Capsule corner radius" },
      { token: "padding", value: "3px 9px", role: "Optical pill breathing room" },
      { token: "font-size", value: "11px / 600", role: "Compact status typography" },
    ],
    doText: "Use concise 1–2 word status tags or short numeric counters so badges never wrap onto two lines.",
    dontText: "Don't place full sentences or interactive multi-action controls inside a static Badge (use Chip or Button instead).",
    a11y: [
      { keyOrAttr: "role / text", behavior: "Screen readers announce badge text inline; add aria-label when conveying numeric unread counts" },
      { keyOrAttr: "Contrast", behavior: "Dark & Tinted modes boost foreground luminance (#8cc4ff / #63e688) for WCAG AA legibility" },
    ],
    renderHero: () => (
      <GlassSurface radius={22} specular style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14, width: 320 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <strong>Liquid Mail</strong>
          <Badge tone="accent">99+</Badge>
        </div>
        <Divider />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Optical Engine</span>
          <Badge tone="success">Active</Badge>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Design System</span>
          <Badge>v0.1.0</Badge>
        </div>
      </GlassSurface>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Badge>Neutral</Badge>
        <Badge tone="accent">Liquid Glass</Badge>
        <Badge tone="success">Available</Badge>
      </div>
    ),
  },
  {
    id: "buttons",
    name: "Buttons",
    category: "Actions",
    summary: "Capsule Liquid Glass buttons communicate primary and secondary actions with spring press feedback and Fresnel top highlights.",
    stageBg: "stage-bg-tahoe",
    bullets: [
      "Four optical variants: primary, glass, tinted, and ghost",
      "Three density sizes (sm 28px, md 34px, lg 40px) plus iconOnly circular mode",
      "Spring press compression (scale 0.95) using --lg-spring-snappy",
      "Full keyboard focus ring and native disabled semantics",
    ],
    anatomy: [
      { num: 1, label: "Primary accent gradient pill with specular top catchlight", visual: <Button variant="primary">Primary</Button> },
      { num: 2, label: "Regular translucent Liquid Glass pill", visual: <Button variant="glass">Glass</Button> },
      { num: 3, label: "Tinted semantic low-emphasis pill", visual: <Button variant="tinted">Tinted</Button> },
    ],
    code: `import { Button } from "@liquid-glass/react";\n\n<Button variant="primary">Save changes</Button>\n<Button variant="glass">Cancel</Button>\n<Button variant="tinted" size="sm">Preview</Button>`,
    specs: [
      { token: "height (sm / md / lg)", value: "28px / 34px / 40px", role: "Control height scale" },
      { token: "--lg-radius-pill", value: "9999px", role: "Full capsule silhouette" },
      { token: "--lg-spring-snappy", value: "cubic-bezier(0.22, 1.28, 0.36, 1)", role: "Hover lift & active press curve" },
    ],
    doText: "Use a single Primary button per dialog or toolbar cluster to establish an unmistakable focal action.",
    dontText: "Don't place four Primary buttons side by side; pair one Primary button with Glass or Ghost secondary actions.",
    a11y: DEFAULT_A11Y,
    renderHero: () => <InteractiveButtons />,
    renderPlayground: () => <InteractiveButtons />,
  },
  {
    id: "cards",
    name: "Cards",
    category: "Containment",
    summary: "Concentric translucent cards group related information with subtle elevated luminance and cursor-reactive specular sheen.",
    stageBg: "stage-bg-pacific",
    bullets: [
      "Inherits exact concentric corner radius automatically when nested inside <ConcentricBox>",
      "Uses elevated luminance in Dark Mode without boxy double borders",
      "Optional cursor-reactive specular glint (specular={true})",
    ],
    anatomy: [
      { num: 1, label: "Elevated glass substrate with subtle hairline border", visual: <Card style={{ width: 160 }}>Card Surface</Card> },
      { num: 2, label: "Concentric inherited radius from parent container", visual: <Badge tone="accent">var(--lg-radius)</Badge> },
    ],
    code: `import { Card } from "@liquid-glass/react";\n\n<Card specular>\n  <h3>Optical Spec</h3>\n  <p>Concentric translucent card surface.</p>\n</Card>`,
    specs: [
      { token: "--lg-radius-card", value: "18px (or inherited)", role: "Concentric corner radius" },
      { token: "--lg-glass-elevated", value: "Adaptive light/dark", role: "Card elevation substrate" },
    ],
    doText: "Nest Cards inside <ConcentricBox> so card corners align mathematically with outer window frames.",
    dontText: "Don't stack more than two backdrop-blurred cards directly atop each other on dense scrolling lists.",
    a11y: DEFAULT_A11Y,
    renderHero: () => (
      <Card style={{ width: 320 }}>
        <Badge tone="accent" style={{ marginBottom: 8 }}>Concentric Card</Badge>
        <strong style={{ display: "block", fontSize: 16, marginBottom: 4 }}>Spatial Workspace</strong>
        <p style={{ fontSize: 13, color: "var(--lg-text-secondary)" }}>Adapts automatically across Light, Obsidian Dark, and Tinted Glass themes.</p>
      </Card>
    ),
    renderPlayground: () => (
      <Card style={{ width: 340 }}>
        <strong style={{ display: "block", marginBottom: 6 }}>Hover for Specular Glint</strong>
        <p style={{ fontSize: 13, color: "var(--lg-text-secondary)" }}>Move your cursor across this glass card to see directional light response.</p>
      </Card>
    ),
  },
  {
    id: "checkbox",
    name: "Checkbox",
    category: "Selection",
    summary: "Checkboxes let users toggle one or more independent options with crisp spring checkmark feedback.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Supports role=\"checkbox\" and aria-checked", "Rounded 6px macOS squircle box", "Accent glow fill when checked"],
    anatomy: [
      { num: 1, label: "Checked accent squircle with vector tick", visual: <Checkbox checked onCheckedChange={() => {}} label="Checked" /> },
      { num: 2, label: "Unchecked translucent glass well", visual: <Checkbox checked={false} onCheckedChange={() => {}} label="Unchecked" /> },
    ],
    code: `import { Checkbox } from "@liquid-glass/react";\n\n<Checkbox checked={enabled} onCheckedChange={setEnabled} label="Enable Fresnel Rim" />`,
    specs: [
      { token: "size", value: "18px × 18px", role: "Checkbox control bounding box" },
      { token: "border-radius", value: "6px", role: "macOS squircle radius" },
    ],
    doText: "Use Checkboxes when users can select multiple independent preferences in a list.",
    dontText: "Don't use Checkboxes for mutually exclusive choices (use Radio or SegmentedControl instead).",
    a11y: [{ keyOrAttr: "role=\"checkbox\"", behavior: "Toggles via Space key and announces checked state" }],
    renderHero: () => <InteractiveCheckbox />,
    renderPlayground: () => <InteractiveCheckbox />,
  },
  {
    id: "chips",
    name: "Chips",
    category: "Selection",
    summary: "Compact glass filter pills for tagging, filtering collections, and multi-select attributes.",
    stageBg: "stage-bg-aurora",
    bullets: ["Supports selected toggle state via aria-pressed", "Capsule shape matches SearchPill and Toolbar clusters", "Spring scale on press"],
    anatomy: [
      { num: 1, label: "Selected tinted filter chip", visual: <Chip selected>Liquid Glass</Chip> },
      { num: 2, label: "Unselected regular glass chip", visual: <Chip>Zero Deps</Chip> },
    ],
    code: `import { Chip } from "@liquid-glass/react";\n\n<Chip selected={active} onClick={() => setActive(!active)}>Liquid Glass</Chip>`,
    specs: [{ token: "height", value: "30px", role: "Compact filter chip height" }],
    doText: "Group related filter chips horizontally with 8px gap for rapid scanning.",
    dontText: "Don't mix Chips with full-size Primary action buttons inside the same row.",
    a11y: [{ keyOrAttr: "aria-pressed", behavior: "Exposes toggle selection state to assistive tech" }],
    renderHero: () => <InteractiveChips />,
    renderPlayground: () => <InteractiveChips />,
  },
  {
    id: "command-palette",
    name: "Command Palette",
    category: "Overlays",
    summary: "macOS Spotlight-inspired floating glass command launcher triggered globally with ⌘K / Ctrl+K.",
    stageBg: "stage-bg-aurora",
    bullets: ["Global ⌘K / Ctrl+K shortcut support", "Instant keyboard filtering with ArrowUp, ArrowDown, Enter, and Escape", "Renders in React Portal above all application chrome"],
    anatomy: [
      { num: 1, label: "Floating 22px glass search box", visual: <Badge tone="accent">⌘K Spotlight</Badge> },
      { num: 2, label: "Highlighted keyboard active option row", visual: <Badge>Arrow + Enter</Badge> },
    ],
    code: `import { CommandPalette } from "@liquid-glass/react";\n\n<CommandPalette open={open} onOpenChange={setOpen} items={commands} />`,
    specs: [{ token: "max-width", value: "560px", role: "Centered Spotlight panel width" }],
    doText: "Include keyboard hints on the trailing edge of each command item.",
    dontText: "Don't nest heavy forms inside CommandPalette; keep it focused on instant jump & execute actions.",
    a11y: [{ keyOrAttr: "ArrowUp / ArrowDown / Enter / Esc", behavior: "Complete keyboard-only operation without touching the mouse" }],
    renderHero: () => <InteractiveCommand />,
    renderPlayground: () => <InteractiveCommand />,
  },
  {
    id: "context-menu",
    name: "Context Menu",
    category: "Overlays",
    summary: "Native right-click Liquid Glass context menu with automatic viewport edge clamping and keyboard shortcuts.",
    stageBg: "stage-bg-sierra",
    bullets: ["Right-click anywhere inside wrapped region to summon", "Automatically clamps within viewport bounds", "Supports separators, shortcuts, and Escape dismissal"],
    anatomy: [
      { num: 1, label: "15px rounded floating glass menu sheet", visual: <Badge tone="accent">role=&quot;menu&quot;</Badge> },
      { num: 2, label: "Accent highlight on hovered menuitem", visual: <Badge>Viewport Clamped</Badge> },
    ],
    code: `import { ContextMenu } from "@liquid-glass/react";\n\n<ContextMenu items={[{ id: "copy", label: "Copy", shortcut: "⌘C", onSelect }]}>\n  <div>Right-click me</div>\n</ContextMenu>`,
    specs: [{ token: "border-radius", value: "15px", role: "macOS menu sheet corner radius" }],
    doText: "Group destructive or secondary commands below a subtle separator line.",
    dontText: "Don't override native text-selection context menus inside <input> or <textarea> (handled automatically).",
    a11y: [{ keyOrAttr: "role=\"menu\" / Escape", behavior: "Dismisses cleanly on Escape or outside click" }],
    renderHero: () => (
      <ContextMenu items={[{ id: "a", label: "Switch Wallpaper", shortcut: "⇧W" }, { id: "s", separator: true }, { id: "b", label: "Inspect Glass" }]}>
        <GlassSurface radius={18} style={{ padding: "22px 28px", cursor: "context-menu" }}>Right-click this glass surface</GlassSurface>
      </ContextMenu>
    ),
    renderPlayground: () => (
      <ContextMenu items={[{ id: "a", label: "Quick Look", shortcut: "Space" }, { id: "b", label: "Copy Tokens", shortcut: "⌘C" }]}>
        <GlassSurface radius={18} style={{ padding: "24px 32px", cursor: "context-menu" }}>Right-click anywhere on this box</GlassSurface>
      </ContextMenu>
    ),
  },
  {
    id: "dialogs",
    name: "Dialogs",
    category: "Overlays",
    summary: "Modal Liquid Glass sheets present critical decisions or focused tasks above a subtly blurred scrim.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Renders in document.body Portal with aria-modal=\"true\"", "Restores keyboard focus to trigger element upon close", "Dismisses on Escape key or backdrop click"],
    anatomy: [
      { num: 1, label: "24px rounded Fresnel modal surface", visual: <Badge tone="accent">aria-modal=&quot;true&quot;</Badge> },
      { num: 2, label: "Trailing primary & secondary action footer", visual: <Button variant="primary" size="sm">Confirm</Button> },
    ],
    code: `import { Dialog, Button } from "@liquid-glass/react";\n\n<Dialog open={open} onOpenChange={setOpen} title="Delete file?" footer={<Button variant="primary">Delete</Button>} />`,
    specs: [{ token: "border-radius", value: "24px", role: "Modal sheet corner radius" }],
    doText: "Place the primary confirmation action on the trailing right edge of the footer.",
    dontText: "Don't open stacked modals on top of other modals.",
    a11y: [{ keyOrAttr: "Focus Restore + Escape", behavior: "Returns focus to the opener button when closed" }],
    renderHero: () => <InteractiveDialog />,
    renderPlayground: () => <InteractiveDialog />,
  },
  {
    id: "divider",
    name: "Divider",
    category: "Containment",
    summary: "Hairline translucent dividers softly separate sections without visual noise.",
    stageBg: "stage-bg-pacific",
    bullets: ["Uses adaptive --lg-divider hairline opacity", "1px clean horizontal separator"],
    anatomy: [{ num: 1, label: "1px adaptive translucent hairline", visual: <div style={{ width: 160 }}><Divider /></div> }],
    code: `import { Divider } from "@liquid-glass/react";\n\n<Divider />`,
    specs: [{ token: "--lg-divider", value: "rgba(255,255,255,0.09) dark", role: "Subtle section rule" }],
    doText: "Use generous whitespace first and reserve Dividers for genuinely distinct groups.",
    dontText: "Don't put a Divider between every single row of a dense card grid.",
    a11y: [{ keyOrAttr: "<hr>", behavior: "Semantic thematic break element" }],
    renderHero: () => <GlassSurface radius={18} style={{ padding: 20, width: 280 }}><div>Section A</div><Divider style={{ margin: "12px 0" }} /><div>Section B</div></GlassSurface>,
    renderPlayground: () => <GlassSurface radius={18} style={{ padding: 20, width: 320 }}><div>Above Divider</div><Divider style={{ margin: "14px 0" }} /><div>Below Divider</div></GlassSurface>,
  },
  {
    id: "dock",
    name: "Dock",
    category: "Navigation",
    summary: "Floating macOS 27 Liquid Glass Dock with parabolic cursor magnification and adaptive Dark/Tinted glass icons.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Smooth parabolic magnification as cursor glides horizontally", "Icons automatically switch to smoked obsidian glass badges in Dark Mode", "Running indicator dots and floating glass tooltips"],
    anatomy: [
      {
        num: 1,
        label: "24px Liquid Glass capsule tray with Fresnel rim and adaptive squircle icons",
        visual: <InteractiveDockDemo />,
      },
    ],
    code: `import { Dock } from "@liquid-glass/react";\n\n<Dock items={[{ id: "app", label: "Studio", icon: <Icon />, background: "linear-gradient(...)" }]} />`,
    specs: [{ token: "height", value: "66px", role: "Floating Dock tray height" }],
    doText: "Keep Dock items concise (4–8 top-level destinations) with distinct silhouettes.",
    dontText: "Don't crowd 20+ items into a web Dock where magnification loses clarity.",
    a11y: [{ keyOrAttr: "role=\"navigation\"", behavior: "Each dock button is keyboard focusable and clickable" }],
    renderHero: () => <InteractiveDockDemo />,
    renderPlayground: () => <InteractiveDockDemo />,
  },
  {
    id: "floating-sidebar",
    name: "Floating Sidebar",
    category: "Navigation",
    summary: "Inset floating glass navigation island that inherits concentric corner radii from its enclosing window.",
    stageBg: "stage-bg-pacific",
    bullets: ["Detached inset floating geometry instead of edge-to-edge rigid panes", "Inherits concentric radius automatically via ConcentricBox", "Supports section headers, icons, badges, and aria-current=\"page\""],
    anatomy: [
      { num: 1, label: "Recessed glass sidebar container", visual: <Badge tone="accent">Concentric Radius</Badge> },
      { num: 2, label: "Elevated active nav pill", visual: <Badge>aria-current=&quot;page&quot;</Badge> },
    ],
    code: `import { FloatingSidebar } from "@liquid-glass/react";\n\n<FloatingSidebar sections={sections} activeId={id} onSelect={setId} />`,
    specs: [{ token: "width", value: "228px default", role: "Sidebar column width" }],
    doText: "Pair FloatingSidebar inside a ConcentricBox with 10px padding so outer & inner curves match.",
    dontText: "Don't add heavy opaque borders around the sidebar in Dark Mode.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Indicates active navigation destination" }],
    renderHero: () => <InteractiveSidebarDemo />,
    renderPlayground: () => <InteractiveSidebarDemo />,
  },
  {
    id: "floating-toolbar",
    name: "Floating Toolbar",
    category: "Navigation",
    summary: "Detached capsule glass toolbar clusters that hover above scrolling content with ScrollEdgeArea progressive blur.",
    stageBg: "stage-bg-sierra",
    bullets: ["Splits leading, center, and trailing pill clusters cleanly", "Works seamlessly with ScrollEdgeArea scroll-under blur", "Supports optional Chromium SVG optical lens refraction"],
    anatomy: [
      { num: 1, label: "Capsule ToolbarCluster pill", visual: <ToolbarCluster><Button size="sm" variant="ghost">Back</Button><Button size="sm" variant="ghost">Next</Button></ToolbarCluster> },
    ],
    code: `import { FloatingToolbar, ToolbarCluster, Button } from "@liquid-glass/react";\n\n<FloatingToolbar leading={<ToolbarCluster><Button size="sm">Back</Button></ToolbarCluster>} />`,
    specs: [{ token: "--lg-glass-pill", value: "Elevated capsule", role: "Floating pill surface" }],
    doText: "Group related icon actions inside compact ToolbarCluster pills rather than one solid bar.",
    dontText: "Don't block pointer events across empty gaps between floating clusters.",
    a11y: DEFAULT_A11Y,
    renderHero: () => (
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <ToolbarCluster><Button size="sm" variant="ghost">‹</Button><Button size="sm" variant="ghost">›</Button></ToolbarCluster>
        <ToolbarCluster><Button size="sm" variant="primary">Share</Button></ToolbarCluster>
      </div>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <ToolbarCluster><Button size="sm" variant="ghost">Files</Button><Button size="sm" variant="ghost">Lab</Button></ToolbarCluster>
        <ToolbarCluster><Button size="sm" variant="primary">Publish</Button></ToolbarCluster>
      </div>
    ),
  },
  {
    id: "popovers",
    name: "Popovers",
    category: "Overlays",
    summary: "Anchored Liquid Glass popovers display contextual controls like Control Center sheets or quick pickers.",
    stageBg: "stage-bg-aurora",
    bullets: ["Aligns to start or end of its trigger", "Closes automatically on outside click or Escape", "Spring pop-in animation with Fresnel rim"],
    anatomy: [{ num: 1, label: "18px rounded anchored glass panel", visual: <Badge tone="accent">align=&quot;end&quot;</Badge> }],
    code: `import { Popover, Button } from "@liquid-glass/react";\n\n<Popover trigger={<Button>Options</Button>}><div>Popover content</div></Popover>`,
    specs: [{ token: "border-radius", value: "18px", role: "Popover sheet corner radius" }],
    doText: "Keep Popover content focused on lightweight contextual settings or pickers.",
    dontText: "Don't use Popover for critical destructive confirmations (use Dialog instead).",
    a11y: [{ keyOrAttr: "Escape + Outside Click", behavior: "Closes popover immediately without trapping scroll" }],
    renderHero: () => (
      <Popover trigger={<Button variant="primary">Open Popover</Button>} align="start">
        <strong style={{ display: "block", marginBottom: 6 }}>Quick Controls</strong>
        <p style={{ fontSize: 12.5, color: "var(--lg-text-secondary)" }}>Anchored floating Liquid Glass sheet.</p>
      </Popover>
    ),
    renderPlayground: () => (
      <Popover trigger={<Button variant="primary">Toggle Glass Popover</Button>} align="start">
        <strong style={{ display: "block", marginBottom: 6 }}>Control Center Tile</strong>
        <p style={{ fontSize: 12.5, color: "var(--lg-text-secondary)" }}>Press Esc or click outside to close.</p>
      </Popover>
    ),
  },
  {
    id: "progress",
    name: "Progress",
    category: "Communication",
    summary: "Luminous linear progress indicators communicate determinate task completion.",
    stageBg: "stage-bg-pacific",
    bullets: ["Accessible role=\"progressbar\" with valuemin/valuemax/valuenow", "Smooth spring width transition"],
    anatomy: [{ num: 1, label: "7px capsule track with accent gradient fill", visual: <div style={{ width: 160 }}><Progress value={68} /></div> }],
    code: `import { Progress } from "@liquid-glass/react";\n\n<Progress value={72} label="Upload progress" />`,
    specs: [{ token: "height", value: "7px", role: "Linear bar thickness" }],
    doText: "Pair determinate progress bars with a concise tabular percentage readout.",
    dontText: "Don't animate progress bars erratically without reflecting real state.",
    a11y: [{ keyOrAttr: "role=\"progressbar\"", behavior: "Exposes aria-valuenow to screen readers" }],
    renderHero: () => <InteractiveProgress />,
    renderPlayground: () => <InteractiveProgress />,
  },
  {
    id: "radio",
    name: "Radio",
    category: "Selection",
    summary: "Radio buttons let users pick exactly one option from a mutually exclusive set.",
    stageBg: "stage-bg-sierra",
    bullets: ["Accessible role=\"radio\" and aria-checked", "Crisp white center dot over glowing accent ring"],
    anatomy: [
      { num: 1, label: "Selected radio indicator", visual: <Radio checked onSelect={() => {}} label="Selected" /> },
      { num: 2, label: "Unselected glass well", visual: <Radio checked={false} onSelect={() => {}} label="Unselected" /> },
    ],
    code: `import { Radio } from "@liquid-glass/react";\n\n<Radio checked={mode === "dark"} onSelect={() => setMode("dark")} label="Dark Mode" />`,
    specs: [{ token: "size", value: "18px × 18px", role: "Circular radio diameter" }],
    doText: "Wrap related Radio options inside a container with role=\"radiogroup\".",
    dontText: "Don't use Radio buttons when 2–3 short labels fit cleanly in a SegmentedControl.",
    a11y: [{ keyOrAttr: "role=\"radio\"", behavior: "Announces exclusive selection state" }],
    renderHero: () => <InteractiveRadio />,
    renderPlayground: () => <InteractiveRadio />,
  },
  {
    id: "scroll-edge",
    name: "Scroll Edge Area",
    category: "Containment",
    summary: "macOS 27 progressive scroll-edge blur container that dissolves scrolled content cleanly beneath floating toolbars.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Completely invisible (opacity 0) when scrolled to top", "Fades in progressive masked blur smoothly once scrollTop exceeds threshold", "Eliminates harsh header clipping lines"],
    anatomy: [{ num: 1, label: "76px masked progressive blur veil", visual: <Badge tone="accent">data-scrolled=&quot;true&quot;</Badge> }],
    code: `import { ScrollEdgeArea, FloatingToolbar } from "@liquid-glass/react";\n\n<ScrollEdgeArea floatingHeader={<FloatingToolbar ... />}>{children}</ScrollEdgeArea>`,
    specs: [{ token: "veil height", value: "76px", role: "Top progressive blur zone" }],
    doText: "Always pair FloatingToolbar with ScrollEdgeArea so scrolled items stay legible behind pills.",
    dontText: "Don't keep a permanent opaque bar when content is resting at scrollTop 0.",
    a11y: DEFAULT_A11Y,
    renderHero: () => (
      <GlassSurface radius={20} style={{ width: 320, height: 190, overflow: "hidden" }}>
        <ScrollEdgeArea
          style={{ height: "100%" }}
          headerOffset={54}
          floatingHeader={<FloatingToolbar center={<ToolbarCluster><Badge tone="accent">Scroll inside me ↓</Badge></ToolbarCluster>} />}
        >
          <div style={{ padding: "0 14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
            {["Solar Prism", "Tahoe Dawn", "Sierra Dusk", "Aurora Mist"].map((n) => (
              <div key={n} style={{ padding: 14, borderRadius: 12, background: "rgba(var(--lg-accent-rgb), 0.22)", fontWeight: 600 }}>{n}</div>
            ))}
          </div>
        </ScrollEdgeArea>
      </GlassSurface>
    ),
    renderPlayground: () => (
      <GlassSurface radius={20} style={{ width: 360, height: 210, overflow: "hidden" }}>
        <ScrollEdgeArea
          style={{ height: "100%" }}
          headerOffset={56}
          floatingHeader={<FloatingToolbar center={<ToolbarCluster><Badge tone="accent">Scroll to activate blur</Badge></ToolbarCluster>} />}
        >
          <div style={{ padding: "0 16px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
            {["Row 1 — Alpine Sky", "Row 2 — Glacial Cyan", "Row 3 — Velvet Dusk", "Row 4 — Midnight Obsidian", "Row 5 — Fresnel Sheen"].map((n) => (
              <div key={n} style={{ padding: 14, borderRadius: 12, background: "var(--lg-control-fill)", fontWeight: 550 }}>{n}</div>
            ))}
          </div>
        </ScrollEdgeArea>
      </GlassSurface>
    ),
  },
  {
    id: "search",
    name: "Search Pill",
    category: "Selection",
    summary: "Capsule translucent search input with integrated glyph and optional keyboard shortcut hint.",
    stageBg: "stage-bg-aurora",
    bullets: ["Capsule 9999px Liquid Glass geometry", "Displays ⌘K shortcut badge automatically when empty"],
    anatomy: [{ num: 1, label: "34px frosted pill input with kbd hint", visual: <SearchPill value="" onValueChange={() => {}} shortcut="⌘K" style={{ width: 200 }} /> }],
    code: `import { SearchPill } from "@liquid-glass/react";\n\n<SearchPill value={query} onValueChange={setQuery} shortcut="⌘K" />`,
    specs: [{ token: "height", value: "34px", role: "Toolbar-aligned search pill height" }],
    doText: "Place SearchPill in the trailing cluster of a FloatingToolbar.",
    dontText: "Don't crowd multiple search bars inside the same viewport.",
    a11y: [{ keyOrAttr: "type=\"search\"", behavior: "Native search semantics and clear support" }],
    renderHero: () => <InteractiveSearch />,
    renderPlayground: () => <InteractiveSearch />,
  },
  {
    id: "segmented-control",
    name: "Segmented Control",
    category: "Actions",
    summary: "Morphing liquid droplet pill switcher for 2–4 mutually exclusive views or appearance modes.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Spring-animated sliding glass thumb with transient droplet brightness swell", "Full ArrowLeft / ArrowRight roving keyboard support", "Automatically re-measures on window resize"],
    anatomy: [
      {
        num: 1,
        label: "Translucent capsule track (role=\"tablist\")",
        visual: (
          <div className="lg-segmented" style={{ pointerEvents: "none" }}>
            <span className="lg-segmented-item">Overview</span>
            <span className="lg-segmented-item">Specs</span>
          </div>
        ),
      },
      {
        num: 2,
        label: "Spring morphing liquid glass thumb with top specular highlight",
        visual: (
          <div style={{ padding: "5px 16px", borderRadius: 9999, background: "var(--lg-thumb-bg)", boxShadow: "0 4px 14px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.65)", fontSize: 12.5, fontWeight: 600 }}>
            Liquid Glass
          </div>
        ),
      },
      {
        num: 3,
        label: "Complete interactive capsule switcher",
        visual: <InteractiveSegmented />,
      },
    ],
    code: `import { SegmentedControl } from "@liquid-glass/react";\n\n<SegmentedControl value={mode} onChange={setMode} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />`,
    specs: [
      { token: "item height", value: "28px", role: "Compact capsule tab height" },
      { token: "transition", value: "0.34s var(--lg-spring-snappy)", role: "Sliding droplet physics" },
    ],
    doText: "Limit SegmentedControl to 2–4 concise labels that switch views immediately.",
    dontText: "Don't put 6+ verbose options in a SegmentedControl (use Tabs or FloatingSidebar instead).",
    a11y: [{ keyOrAttr: "ArrowLeft / ArrowRight", behavior: "Moves selection and focus across tabs smoothly" }],
    renderHero: () => <InteractiveSegmented />,
    renderPlayground: () => <InteractiveSegmented />,
  },
  {
    id: "sliders",
    name: "Sliders",
    category: "Selection",
    summary: "Tactile filled-track Liquid Glass sliders for continuous adjustments like brightness, volume, or optical blur.",
    stageBg: "stage-bg-sierra",
    bullets: ["Dynamic accent-filled left track synced via --lg-pct", "Capsule white thumb with spring hover expansion", "Tabular-nums value readout prevents layout jitter"],
    anatomy: [{ num: 1, label: "Filled accent track + 22×16px pill thumb", visual: <div style={{ width: 200 }}><Slider value={70} onChange={() => {}} /></div> }],
    code: `import { Slider } from "@liquid-glass/react";\n\n<Slider label="Blur" min={4} max={52} value={blur} valueLabel={\`\${blur}px\`} onChange={setBlur} />`,
    specs: [{ token: "track height", value: "7px", role: "Recessed glass slider track" }],
    doText: "Display a live tabular valueLabel when precise numeric feedback helps the user.",
    dontText: "Don't use a Slider for binary on/off choices (use Switch instead).",
    a11y: [{ keyOrAttr: "Arrow keys / Home / End", behavior: "Native range input stepping and announcements" }],
    renderHero: () => <InteractiveSlider />,
    renderPlayground: () => <InteractiveSlider />,
  },
  {
    id: "switch",
    name: "Switch",
    category: "Selection",
    summary: "Instant macOS tactile toggle switch with spring knob glide and vibrant green active state.",
    stageBg: "stage-bg-pacific",
    bullets: ["42×24px pill track with 20px elevated white thumb", "Uses role=\"switch\" and aria-checked", "Applies changes immediately without a Submit button"],
    anatomy: [
      { num: 1, label: "Active green switch", visual: <Switch checked onCheckedChange={() => {}} /> },
      { num: 2, label: "Inactive frosted switch", visual: <Switch checked={false} onCheckedChange={() => {}} /> },
    ],
    code: `import { Switch } from "@liquid-glass/react";\n\n<Switch label="Spatial Audio" checked={on} onCheckedChange={setOn} />`,
    specs: [{ token: "dimensions", value: "42px × 24px", role: "macOS standard toggle size" }],
    doText: "Use Switch for immediate system or feature toggles that take effect right away.",
    dontText: "Don't require clicking a separate Save button after flipping a Switch.",
    a11y: [{ keyOrAttr: "role=\"switch\"", behavior: "Toggles with Space or Enter" }],
    renderHero: () => <InteractiveSwitch />,
    renderPlayground: () => <InteractiveSwitch />,
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "Navigation",
    summary: "Full-width capsule pill tab bar for switching structured documentation or content sections.",
    stageBg: "stage-bg-aurora",
    bullets: ["Used right here across every Component page (Overview / Specs / Guidelines / Accessibility)", "Equal-width flexible pill items with accent highlight"],
    anatomy: [
      {
        num: 1,
        label: "Full-width capsule tab bar with gliding glass indicator",
        visual: <InteractiveTabs />,
      },
    ],
    code: `import { Tabs } from "@liquid-glass/react";\n\n<Tabs value={tab} onChange={setTab} items={[{ id: "overview", label: "Overview" }, { id: "specs", label: "Specs" }]} />`,
    specs: [{ token: "tab height", value: "40px", role: "Comfortable desktop click target" }],
    doText: "Use Tabs for peer views of the same subject (like Overview, Specs, Guidelines, Accessibility).",
    dontText: "Don't nest Tabs inside Tabs.",
    a11y: [{ keyOrAttr: "role=\"tab\" / aria-selected", behavior: "Exposes selected tab state clearly" }],
    renderHero: () => <InteractiveTabs />,
    renderPlayground: () => <InteractiveTabs />,
  },
  {
    id: "text-fields",
    name: "Text Fields",
    category: "Selection",
    summary: "Recessed translucent text inputs with crisp accent focus halos and optional label & helper text.",
    stageBg: "stage-bg-tahoe",
    bullets: ["12px concentric control radius", "3px translucent accent focus ring on focus-within", "Supports leadingIcon, label, and helper hint"],
    anatomy: [{ num: 1, label: "38px glass input field with focus halo", visual: <div style={{ width: 220 }}><TextField placeholder="Enter value…" /></div> }],
    code: `import { TextField } from "@liquid-glass/react";\n\n<TextField label="Project Name" value={val} onValueChange={setVal} hint="Visible to team" />`,
    specs: [{ token: "height / radius", value: "38px / 12px", role: "Form input geometry" }],
    doText: "Always include a clear visible label above the field rather than relying solely on placeholder text.",
    dontText: "Don't use SearchPill for multi-field forms; use TextField.",
    a11y: [{ keyOrAttr: "<label> association", behavior: "Clicking the label automatically focuses the input" }],
    renderHero: () => <InteractiveTextField />,
    renderPlayground: () => <InteractiveTextField />,
  },
  {
    id: "toasts",
    name: "Toasts & HUD",
    category: "Communication",
    summary: "Transient floating Liquid Glass HUD pills that confirm actions without interrupting workflow.",
    stageBg: "stage-bg-sierra",
    bullets: ["Imperative useToast() hook backed by ToastProvider", "Auto-dismisses smoothly after 2.4s with polite aria-live announcement", "Non-blocking pointer-events container"],
    anatomy: [{ num: 1, label: "Floating elevated capsule HUD pill", visual: <GlassSurface elevation="pill" style={{ padding: "8px 14px", fontSize: 12.5 }}>Copied CSS Tokens</GlassSurface> }],
    code: `import { useToast } from "@liquid-glass/react";\n\nconst { toast } = useToast();\ntoast("Saved optical preset");`,
    specs: [{ token: "duration", value: "2400ms", role: "Auto-dismiss timeout" }],
    doText: "Keep Toast copy under 6 words so users can read it at a glance.",
    dontText: "Don't put critical error messages that require user recovery inside an auto-dismissing Toast.",
    a11y: [{ keyOrAttr: "role=\"status\" aria-live=\"polite\"", behavior: "Announces notifications without stealing focus" }],
    renderHero: () => <InteractiveToast />,
    renderPlayground: () => <InteractiveToast />,
  },
  {
    id: "tooltips",
    name: "Tooltips",
    category: "Communication",
    summary: "Compact floating glass labels that clarify icon-only buttons on hover or keyboard focus.",
    stageBg: "stage-bg-pacific",
    bullets: ["Activates on both mouse hover and keyboard focus", "Renders with role=\"tooltip\" and spring pop-in"],
    anatomy: [{ num: 1, label: "9px frosted tooltip pill above anchor", visual: <Tooltip content="Liquid Glass Tooltip"><Button size="sm">Hover or Focus</Button></Tooltip> }],
    code: `import { Tooltip, Button } from "@liquid-glass/react";\n\n<Tooltip content="Toggle Dark Glass"><Button iconOnly>☾</Button></Tooltip>`,
    specs: [{ token: "border-radius", value: "9px", role: "Compact tooltip geometry" }],
    doText: "Use Tooltips to provide short descriptive labels for icon-only toolbar controls.",
    dontText: "Don't put interactive buttons or links inside a Tooltip (use Popover instead).",
    a11y: [{ keyOrAttr: "role=\"tooltip\" + onFocus", behavior: "Accessible to both keyboard and mouse users" }],
    renderHero: () => <Tooltip content="⌘K to open Spotlight"><Button variant="primary">Hover or Focus me</Button></Tooltip>,
    renderPlayground: () => <Tooltip content="Fresnel specular edge active"><Button variant="glass">Hover for Glass Tooltip</Button></Tooltip>,
  },
];

export const COMPONENT_CATALOG: ReadonlyArray<ComponentDoc> = [
  ...BASE_COMPONENTS,
  ...EXTRA_COMPONENTS,
  ...M3_MAC_COMPONENTS,
].sort((a, b) => a.name.localeCompare(b.name));
