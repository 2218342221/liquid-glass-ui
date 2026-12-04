import React, { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  CircularProgress,
  Combobox,
  DatePicker,
  FAB,
  GlassSurface,
  IconButton,
  List,
  ListItem,
  Menu,
  MenuBar,
  Pagination,
  SplitPane,
  Stepper,
  Switch,
  TextArea,
  TreeView,
  useToast,
  Window,
} from "@liquid-glass/react";
import type { ComponentDoc } from "./catalog";

function InteractiveIconButtons() {
  const [liked, setLiked] = useState(true);
  const [pinned, setPinned] = useState(false);
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <IconButton selected={liked} aria-label="Favorite" onClick={() => setLiked(!liked)}>♥</IconButton>
      <IconButton selected={pinned} aria-label="Pin" onClick={() => setPinned(!pinned)}>★</IconButton>
      <IconButton size="sm" aria-label="Small">＋</IconButton>
      <IconButton size="lg" aria-label="Large">⌘</IconButton>
    </div>
  );
}

function InteractiveButtonGroup() {
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  return (
    <ButtonGroup ariaLabel="Text alignment">
      {(["left", "center", "right"] as const).map((a) => (
        <Button key={a} size="sm" data-active={align === a ? "true" : "false"} onClick={() => setAlign(a)}>
          {a[0].toUpperCase() + a.slice(1)}
        </Button>
      ))}
    </ButtonGroup>
  );
}

function InteractiveList() {
  const [wifi, setWifi] = useState(true);
  const [airdrop, setAirdrop] = useState(true);
  return (
    <div style={{ width: 340 }}>
      <List>
        <ListItem
          leading={<Avatar initials="WF" size={32} gradient="linear-gradient(135deg,#38bdf8,#007aff)" />}
          headline="Wi-Fi"
          supportingText="Liquid-Glass-5G"
          trailing={<Switch checked={wifi} onCheckedChange={setWifi} />}
        />
        <ListItem
          leading={<Avatar initials="AD" size={32} gradient="linear-gradient(135deg,#34d399,#0d9488)" />}
          headline="AirDrop"
          supportingText="Contacts Only"
          trailing={<Switch checked={airdrop} onCheckedChange={setAirdrop} />}
        />
        <ListItem
          leading={<Avatar initials="BT" size={32} gradient="linear-gradient(135deg,#818cf8,#4f46e5)" />}
          headline="Bluetooth"
          supportingText="AirPods Max Connected"
          trailing={<Badge tone="success">On</Badge>}
        />
      </List>
    </div>
  );
}

function InteractiveMenu() {
  const [checked, setChecked] = useState(true);
  const { toast } = useToast();
  return (
    <Menu
      trigger={<Button variant="primary">Actions ▾</Button>}
      items={[
        { id: "new", label: "New Glass Window", shortcut: "⌘N", onSelect: () => toast("New Window") },
        { id: "dup", label: "Duplicate View", shortcut: "⌘D", onSelect: () => toast("Duplicated") },
        { id: "sep", separator: true },
        { id: "spec", label: "Show Specular Rim", checked, onSelect: () => setChecked(!checked) },
      ]}
    />
  );
}

function InteractiveDatePicker() {
  const [date, setDate] = useState(() => new Date());
  return <DatePicker label="Release Date" value={date} onChange={setDate} />;
}

function InteractivePagination() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} totalPages={5} onChange={setPage} />;
}

function InteractiveStepper() {
  const [val, setVal] = useState(28);
  return <Stepper value={val} min={8} max={64} step={2} onChange={setVal} label="Blur radius px" />;
}

function InteractiveTextArea() {
  const [txt, setTxt] = useState("macOS 27 Liquid Glass combines optical refraction, concentric corner radii, and tactile spring motion.");
  return (
    <GlassSurface radius={20} style={{ padding: 18, width: 340 }}>
      <TextArea label="Release Notes" value={txt} onValueChange={setTxt} hint="Markdown supported" />
    </GlassSurface>
  );
}

function InteractiveCombobox() {
  const [val, setVal] = useState("tahoe");
  return (
    <GlassSurface radius={20} style={{ padding: 20, width: 320 }}>
      <Combobox
        label="Search Wallpaper"
        value={val}
        onChange={setVal}
        options={[
          { value: "tahoe", label: "Tahoe Dawn", hint: "Alpine" },
          { value: "sierra", label: "Sierra Dusk", hint: "Warm" },
          { value: "pacific", label: "Pacific Emerald", hint: "Ocean" },
          { value: "aurora", label: "Midnight Aurora", hint: "Dark" },
        ]}
      />
    </GlassSurface>
  );
}

function InteractiveTree() {
  const [sel, setSel] = useState("tokens");
  return (
    <div style={{ width: 300 }}>
      <TreeView
        selectedId={sel}
        onSelect={setSel}
        defaultExpandedIds={["pkg", "react"]}
        nodes={[
          {
            id: "pkg",
            label: "packages",
            badge: "2",
            children: [
              { id: "tokens", label: "tokens.css", badge: "CSS" },
              {
                id: "react",
                label: "react",
                children: [
                  { id: "btn", label: "Button.tsx" },
                  { id: "win", label: "Window.tsx" },
                ],
              },
            ],
          },
        ]}
      />
    </div>
  );
}

function InteractiveSplitPane() {
  return (
    <div style={{ width: 420 }}>
      <SplitPane
        defaultRatio={42}
        leading={<div style={{ fontSize: 12.5 }}><strong>Sidebar</strong><p style={{ opacity: 0.72, marginTop: 6 }}>Drag center handle →</p></div>}
        trailing={<div style={{ fontSize: 12.5 }}><strong>Canvas</strong><p style={{ opacity: 0.72, marginTop: 6 }}>Keyboard ← / → also resizes.</p></div>}
      />
    </div>
  );
}

export const M3_MAC_COMPONENTS: ReadonlyArray<ComponentDoc> = [
  {
    id: "button-group",
    name: "Button Group",
    category: "Actions",
    summary: "Connected capsule Liquid Glass pill cluster for tightly related toolbar or formatting controls.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Matches Material 3 connected ButtonGroup & macOS capsule tool clusters", "Shared translucent pill frame with spring active state"],
    anatomy: [{ num: 1, label: "Connected capsule cluster with active highlight", visual: <InteractiveButtonGroup /> }],
    code: `import { ButtonGroup, Button } from "@liquid-glass/react";\n\n<ButtonGroup>\n  <Button size="sm">Left</Button>\n  <Button size="sm" data-active="true">Center</Button>\n  <Button size="sm">Right</Button>\n</ButtonGroup>`,
    specs: [{ token: "--lg-radius-pill", value: "9999px", role: "Unified outer capsule" }],
    doText: "Group 2–4 related icon or short-word actions inside one ButtonGroup.",
    dontText: "Don't place unrelated global actions inside a single connected group.",
    a11y: [{ keyOrAttr: "role=\"group\"", behavior: "Groups related controls with descriptive aria-label" }],
    renderHero: () => <InteractiveButtonGroup />,
    renderPlayground: () => <InteractiveButtonGroup />,
  },
  {
    id: "circular-progress",
    name: "Circular Progress",
    category: "Communication",
    summary: "Crisp SVG arc progress indicator supporting both determinate percentage arcs and smooth indeterminate spinning.",
    stageBg: "stage-bg-aurora",
    bullets: ["Determinate value arc with smooth spring stroke transition", "Indeterminate continuous spinner mode", "Accessible role=\"progressbar\""],
    anatomy: [
      { num: 1, label: "Determinate 75% glowing arc", visual: <CircularProgress value={75} /> },
      { num: 2, label: "Indeterminate spinner", visual: <CircularProgress indeterminate /> },
    ],
    code: `import { CircularProgress } from "@liquid-glass/react";\n\n<CircularProgress value={75} />\n<CircularProgress indeterminate />`,
    specs: [{ token: "size / stroke", value: "38px / 3.5px", role: "Default ring proportions" }],
    doText: "Use indeterminate mode when task duration cannot be estimated, and determinate when percentage is known.",
    dontText: "Don't place multiple competing spinners inside the same small card.",
    a11y: [{ keyOrAttr: "role=\"progressbar\"", behavior: "Exposes aria-valuenow for determinate rings" }],
    renderHero: () => (
      <GlassSurface radius={22} style={{ padding: 24, display: "flex", alignItems: "center", gap: 22 }}>
        <CircularProgress value={78} size={46} />
        <CircularProgress indeterminate size={46} />
      </GlassSurface>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <CircularProgress value={35} size={42} />
        <CircularProgress value={82} size={42} />
        <CircularProgress indeterminate size={42} />
      </div>
    ),
  },
  {
    id: "date-picker",
    name: "Date Picker",
    category: "Selection",
    summary: "Interactive Liquid Glass calendar popover with month navigation, today ring, and selected date accent pill.",
    stageBg: "stage-bg-pacific",
    bullets: ["Zero-dependency interactive month calendar grid", "Tabular numerals keep calendar columns strictly aligned", "Closes smoothly on date selection, Escape, or outside click"],
    anatomy: [{ num: 1, label: "Glass trigger pill + 7-column calendar popover", visual: <Badge tone="accent">Calendar Grid</Badge> }],
    code: `import { DatePicker } from "@liquid-glass/react";\n\n<DatePicker label="Release Date" value={date} onChange={setDate} />`,
    specs: [{ token: "panel width", value: "288px", role: "7-column calendar popover width" }],
    doText: "Highlight today's date with a subtle accent ring distinct from the solid selected date fill.",
    dontText: "Don't omit month navigation buttons when picking dates across quarters.",
    a11y: [{ keyOrAttr: "Tabular numerals + Escape", behavior: "Keyboard accessible month switching and popover dismissal" }],
    renderHero: () => <InteractiveDatePicker />,
    renderPlayground: () => <InteractiveDatePicker />,
  },
  {
    id: "fab",
    name: "FAB",
    category: "Actions",
    summary: "Floating Action Button (standard squircle or extended glass capsule) for the primary creative action on a screen.",
    stageBg: "stage-bg-sierra",
    bullets: ["Supports compact 54px squircle or extended pill with label", "Primary accent gradient and frosted glass variants", "Spring hover elevation and press compression"],
    anatomy: [
      { num: 1, label: "Standard 54px FAB", visual: <FAB icon={<span>＋</span>} aria-label="Create" /> },
      { num: 2, label: "Extended glass capsule FAB", visual: <FAB icon={<span>✦</span>} label="Compose" variant="glass" /> },
    ],
    code: `import { FAB } from "@liquid-glass/react";\n\n<FAB icon={<span>＋</span>} aria-label="New" />\n<FAB icon={<span>✦</span>} label="Compose" variant="glass" />`,
    specs: [{ token: "height", value: "54px", role: "Prominent floating action target" }],
    doText: "Reserve FAB for the single most constructive action on a screen (Compose, New Note, Create).",
    dontText: "Don't place multiple competing Primary FABs in the same corner.",
    a11y: [{ keyOrAttr: "aria-label", behavior: "Always supply aria-label on icon-only FABs" }],
    renderHero: () => (
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <FAB icon={<span style={{ fontSize: 20 }}>＋</span>} aria-label="Create" />
        <FAB icon={<span>✦</span>} label="New Document" variant="glass" />
      </div>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <FAB icon={<span style={{ fontSize: 20 }}>＋</span>} aria-label="Add" />
        <FAB icon={<span>✎</span>} label="Compose" />
        <FAB icon={<span>✦</span>} label="Glass FAB" variant="glass" />
      </div>
    ),
  },
  {
    id: "icon-button",
    name: "Icon Button",
    category: "Actions",
    summary: "Circular Liquid Glass icon buttons with optional toggleable selected state (aria-pressed).",
    stageBg: "stage-bg-tahoe",
    bullets: ["Three circular sizes: sm 30px, md 36px, lg 44px", "Built-in toggleable selected state with glowing accent fill", "Pairs cleanly with Tooltip for accessible hover/focus labels"],
    anatomy: [{ num: 1, label: "Circular glass button + active toggle state", visual: <InteractiveIconButtons /> }],
    code: `import { IconButton } from "@liquid-glass/react";\n\n<IconButton selected={liked} aria-label="Favorite" onClick={toggle}>♥</IconButton>`,
    specs: [{ token: "sizes (sm/md/lg)", value: "30px / 36px / 44px", role: "Circular icon button diameters" }],
    doText: "Always pair IconButton with an aria-label and Tooltip so its meaning is unambiguous.",
    dontText: "Don't place long text inside an IconButton (use Button instead).",
    a11y: [{ keyOrAttr: "aria-label / aria-pressed", behavior: "Announces icon action and toggle state cleanly" }],
    renderHero: () => <InteractiveIconButtons />,
    renderPlayground: () => <InteractiveIconButtons />,
  },
  {
    id: "list",
    name: "List",
    category: "Containment",
    summary: "macOS Settings & Material 3 grouped inset glass list rows with leading media, headline, supporting text, and trailing controls.",
    stageBg: "stage-bg-pacific",
    bullets: ["Automatically inherits concentric corner radius inside ConcentricBox", "Supports interactive clickable rows or static preference rows with Switch/Badge", "Crisp 1px translucent hairline dividers between items"],
    anatomy: [{ num: 1, label: "Grouped 18px glass list with leading avatar & trailing Switch", visual: <Badge tone="accent">role=&quot;list&quot;</Badge> }],
    code: `import { List, ListItem, Switch } from "@liquid-glass/react";\n\n<List>\n  <ListItem headline="Wi-Fi" supportingText="Liquid-5G" trailing={<Switch checked={on} onCheckedChange={setOn} />} />\n</List>`,
    specs: [{ token: "row padding", value: "12px 16px", role: "Comfortable macOS Settings row rhythm" }],
    doText: "Keep supportingText to one concise line so grouped rows scan rhythmically.",
    dontText: "Don't put full nested tables inside a ListItem.",
    a11y: [{ keyOrAttr: "role=\"list\" / role=\"listitem\"", behavior: "Preserves semantic list navigation" }],
    renderHero: () => <InteractiveList />,
    renderPlayground: () => <InteractiveList />,
  },
  {
    id: "menu",
    name: "Menu",
    category: "Overlays",
    summary: "Click-triggered anchored Liquid Glass dropdown menu supporting checkable items, keyboard shortcuts, and separators.",
    stageBg: "stage-bg-aurora",
    bullets: ["Supports role=\"menuitem\" and role=\"menuitemcheckbox\" with checkmark indicator", "Displays trailing keyboard shortcuts", "Closes cleanly on item select, Escape, or outside click"],
    anatomy: [{ num: 1, label: "15px Fresnel floating dropdown menu sheet", visual: <InteractiveMenu /> }],
    code: `import { Menu, Button } from "@liquid-glass/react";\n\n<Menu trigger={<Button>Actions ▾</Button>} items={[{ id: "new", label: "New Window", shortcut: "⌘N" }]} />`,
    specs: [{ token: "min-width / radius", value: "210px / 15px", role: "Dropdown menu geometry" }],
    doText: "Use Menu for click-triggered dropdown actions and ContextMenu for right-click menus.",
    dontText: "Don't put more than 12 ungrouped items in a single Menu without separators.",
    a11y: [{ keyOrAttr: "role=\"menu\" / Escape", behavior: "Exposes menu semantics and closes cleanly on Escape" }],
    renderHero: () => <InteractiveMenu />,
    renderPlayground: () => <InteractiveMenu />,
  },
  {
    id: "menu-bar",
    name: "Menu Bar",
    category: "Navigation",
    summary: "Unified translucent macOS 27 top system MenuBar with crisp shadowed typography and trailing status indicators.",
    stageBg: "stage-bg-tahoe",
    bullets: ["30px slim unified macOS top bar with backdrop blur", "Bold active application title + menu items + trailing status slot"],
    anatomy: [{ num: 1, label: "30px translucent macOS system bar", visual: <Badge tone="accent">role=&quot;banner&quot;</Badge> }],
    code: `import { MenuBar } from "@liquid-glass/react";\n\n<MenuBar appName="Liquid Studio" menus={["File", "Edit", "View"]} trailing={<span>17:55</span>} />`,
    specs: [{ token: "height", value: "30px", role: "macOS native menu bar height" }],
    doText: "Keep MenuBar items concise and reserve trailing space for live status/clock widgets.",
    dontText: "Don't stack heavy multi-line toolbars inside a 30px MenuBar.",
    a11y: [{ keyOrAttr: "role=\"banner\"", behavior: "Landmark header for desktop web apps" }],
    renderHero: () => <div style={{ width: 420 }}><MenuBar appName="Liquid Studio" menus={["File", "Edit", "View", "Window"]} trailing={<span className="lg-tabular">Fri 17:55</span>} /></div>,
    renderPlayground: () => <div style={{ width: 460 }}><MenuBar appName="Finder" menus={["File", "Edit", "View", "Go", "Window"]} trailing={<span className="lg-tabular">100% · Fri 17:55</span>} /></div>,
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "Navigation",
    summary: "Capsule Liquid Glass page switcher for paginated tables, galleries, and search results.",
    stageBg: "stage-bg-sierra",
    bullets: ["Tabular page numbers with circular accent active state", "Automatic disabled states on first and last page"],
    anatomy: [{ num: 1, label: "Capsule pagination tray with aria-current=\"page\"", visual: <InteractivePagination /> }],
    code: `import { Pagination } from "@liquid-glass/react";\n\n<Pagination page={page} totalPages={5} onChange={setPage} />`,
    specs: [{ token: "button size", value: "30px × 30px", role: "Compact capsule page target" }],
    doText: "Place Pagination centered beneath data Tables or Galleries.",
    dontText: "Don't render 50 individual page pills at once without condensing.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Identifies active page number cleanly" }],
    renderHero: () => <InteractivePagination />,
    renderPlayground: () => <InteractivePagination />,
  },
  {
    id: "stepper",
    name: "Stepper",
    category: "Selection",
    summary: "Classic macOS numeric increment/decrement glass capsule stepper with tabular readout and min/max clamping.",
    stageBg: "stage-bg-pacific",
    bullets: ["Compact 34px glass pill with minus, tabular value, and plus buttons", "Respects min, max, and custom step increments"],
    anatomy: [{ num: 1, label: "34px capsule numeric stepper", visual: <InteractiveStepper /> }],
    code: `import { Stepper } from "@liquid-glass/react";\n\n<Stepper value={blur} min={8} max={64} step={2} onChange={setBlur} />`,
    specs: [{ token: "height", value: "34px", role: "Matches SearchPill and Button md height" }],
    doText: "Use Stepper for precise small-step numeric adjustments like radius, blur, or quantity.",
    dontText: "Don't use Stepper for huge ranges like 0–10,000 without a direct input.",
    a11y: [{ keyOrAttr: "role=\"group\" + aria-label", behavior: "Exposes Increase/Decrease controls cleanly" }],
    renderHero: () => <InteractiveStepper />,
    renderPlayground: () => <InteractiveStepper />,
  },
  {
    id: "text-area",
    name: "Text Area",
    category: "Selection",
    summary: "Multi-line recessed Liquid Glass text editor with label, hint, validation error state, and smooth accent focus ring.",
    stageBg: "stage-bg-tahoe",
    bullets: ["14px rounded translucent substrate", "Supports error validation message with aria-invalid styling", "Clean vertical resize handle"],
    anatomy: [{ num: 1, label: "Multi-line recessed glass editor", visual: <Badge tone="accent">textarea</Badge> }],
    code: `import { TextArea } from "@liquid-glass/react";\n\n<TextArea label="Notes" value={val} onValueChange={setVal} hint="Auto-saved" />`,
    specs: [{ token: "min-height / radius", value: "92px / 14px", role: "Multi-line input geometry" }],
    doText: "Pair TextArea with a concise label and helper hint or character guidance.",
    dontText: "Don't use TextArea for single-line names or emails (use TextField).",
    a11y: [{ keyOrAttr: "<label> + error text", behavior: "Associates label cleanly and highlights invalid state" }],
    renderHero: () => <InteractiveTextArea />,
    renderPlayground: () => <InteractiveTextArea />,
  },
  {
    id: "window",
    name: "Window",
    category: "Containment",
    summary: "Authentic macOS 27 Liquid Glass desktop window frame with concentric shell, Fresnel rim, and interactive Traffic Lights.",
    stageBg: "stage-bg-aurora",
    bullets: ["Built-in ConcentricBox + GlassSurface Fresnel rim", "Red/Yellow/Green traffic lights that desaturate automatically when inactive={true}", "Optional trailing toolbar slot"],
    anatomy: [
      { num: 1, label: "Traffic Lights (close/minimize/zoom)", visual: <Badge tone="accent">macOS 27 Chrome</Badge> },
      { num: 2, label: "Concentric Fresnel glass frame", visual: <Badge>specular</Badge> },
    ],
    code: `import { Window, Badge } from "@liquid-glass/react";\n\n<Window title="Inspector" trailing={<Badge tone="accent">macOS 27</Badge>}>\n  Window content\n</Window>`,
    specs: [{ token: "default radius", value: "24px", role: "macOS window corner geometry" }],
    doText: "Use Window for pro desktop web apps, studios, and floating inspector panels.",
    dontText: "Don't wrap full-page marketing sites inside a tiny Window box.",
    a11y: [{ keyOrAttr: "aria-label on traffic lights", behavior: "Close, Minimize, and Zoom buttons are keyboard accessible" }],
    renderHero: () => (
      <Window title="Liquid Inspector" trailing={<Badge tone="accent">27.0</Badge>} style={{ width: 340 }}>
        <p style={{ fontSize: 13, color: "var(--lg-text-secondary)", lineHeight: 1.5 }}>
          Concentric glass window frame with directional 135° Fresnel specular rim and adaptive dark obsidian substrate.
        </p>
      </Window>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <Window draggable resizable title="Drag & Resize Me" trailing={<Badge tone="success">Live</Badge>} style={{ width: 270 }}>
          <span style={{ fontSize: 12.5, color: "var(--lg-text-secondary)" }}>Drag titlebar, double-click to zoom, or drag bottom-right corner.</span>
        </Window>
        <Window title="Inactive Window" inactive style={{ width: 250 }}>
          <span style={{ fontSize: 12.5, color: "var(--lg-text-secondary)" }}>Desaturated traffic lights</span>
        </Window>
      </div>
    ),
  },
  {
    id: "combobox",
    name: "Combobox",
    category: "Selection",
    summary: "Filterable searchable Liquid Glass dropdown input with keyboard Arrow/Enter/Escape navigation.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Type-to-filter instant matching on both label and hint", "Full ArrowDown / ArrowUp / Enter / Escape keyboard support", "Clean recessed glass input well + floating Fresnel listbox"],
    anatomy: [{ num: 1, label: "Searchable combobox input with floating listbox", visual: <InteractiveCombobox /> }],
    code: `import { Combobox } from "@liquid-glass/react";\n\n<Combobox label="Wallpaper" value={val} onChange={setVal} options={options} />`,
    specs: [{ token: "input height", value: "38px", role: "Aligned with TextField & Select" }],
    doText: "Use Combobox when users need to search through 8 or more structured options.",
    dontText: "Don't use Combobox for 2–3 static options (use SegmentedControl or Select).",
    a11y: [{ keyOrAttr: "role=\"combobox\" aria-autocomplete=\"list\"", behavior: "Full keyboard filtering and option selection" }],
    renderHero: () => <InteractiveCombobox />,
    renderPlayground: () => <InteractiveCombobox />,
  },
  {
    id: "split-pane",
    name: "Split Pane",
    category: "Containment",
    summary: "macOS draggable two-pane glass splitter with smooth pointer resizing and keyboard ArrowLeft/ArrowRight adjustment.",
    stageBg: "stage-bg-pacific",
    bullets: ["Pointer drag handle with accent hover expansion", "Accessible role=\"separator\" supporting ArrowLeft & ArrowRight keys", "Configurable defaultRatio, minRatio, and maxRatio bounds"],
    anatomy: [{ num: 1, label: "Two-pane glass frame with draggable central pill splitter", visual: <InteractiveSplitPane /> }],
    code: `import { SplitPane } from "@liquid-glass/react";\n\n<SplitPane defaultRatio={38} leading={<Sidebar />} trailing={<Canvas />} />`,
    specs: [{ token: "handle width", value: "9px", role: "Comfortable pointer resize hit target" }],
    doText: "Set reasonable minRatio and maxRatio limits so neither pane collapses unreadable.",
    dontText: "Don't nest more than two SplitPanes inside small mobile screens.",
    a11y: [{ keyOrAttr: "role=\"separator\" aria-valuenow", behavior: "Keyboard resizable with Left/Right arrow keys" }],
    renderHero: () => <InteractiveSplitPane />,
    renderPlayground: () => <InteractiveSplitPane />,
  },
  {
    id: "tree-view",
    name: "Tree View",
    category: "Navigation",
    summary: "macOS Finder-style collapsible hierarchical folder & file tree with smooth chevron rotation and frosted active pill.",
    stageBg: "stage-bg-aurora",
    bullets: ["Supports arbitrarily nested folders, files, and count badges", "Accessible role=\"tree\", role=\"treeitem\", and aria-expanded", "Frosted glass elevated active row highlight"],
    anatomy: [{ num: 1, label: "Collapsible Finder folder & file tree", visual: <InteractiveTree /> }],
    code: `import { TreeView } from "@liquid-glass/react";\n\n<TreeView nodes={nodes} selectedId={id} onSelect={setId} defaultExpandedIds={["pkg"]} />`,
    specs: [{ token: "indent step", value: "18px / depth", role: "Clear visual hierarchy per nesting level" }],
    doText: "Expand top-level folders by default via defaultExpandedIds when the tree is short.",
    dontText: "Don't omit folder vs file visual distinction in deep trees.",
    a11y: [{ keyOrAttr: "role=\"tree\" / aria-expanded", behavior: "Communicates hierarchical expand/collapse states" }],
    renderHero: () => <InteractiveTree />,
    renderPlayground: () => <InteractiveTree />,
  },
];
