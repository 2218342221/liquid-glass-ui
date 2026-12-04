import React, { useState } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  CodeBlock,
  GlassSurface,
  NavigationDrawer,
  NavigationRail,
  Select,
  Sheet,
  Skeleton,
  Table,
  useToast,
} from "@liquid-glass/react";
import type { ComponentDoc } from "./catalog";

function InteractiveSelect() {
  const [val, setVal] = useState("tahoe");
  return (
    <GlassSurface radius={20} style={{ padding: 20, width: 300 }}>
      <Select
        label="Wallpaper Preset"
        value={val}
        onChange={setVal}
        options={[
          { value: "tahoe", label: "Tahoe Dawn", hint: "Default" },
          { value: "sierra", label: "Sierra Dusk", hint: "Warm" },
          { value: "pacific", label: "Pacific Emerald", hint: "Cool" },
          { value: "aurora", label: "Midnight Aurora", hint: "Dark" },
        ]}
      />
    </GlassSurface>
  );
}

function InteractiveSheet() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"right" | "bottom">("right");
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Button
        variant="primary"
        onClick={() => {
          setSide("right");
          setOpen(true);
        }}
      >
        Open Side Sheet
      </Button>
      <Button
        variant="glass"
        onClick={() => {
          setSide("bottom");
          setOpen(true);
        }}
      >
        Open Bottom Sheet
      </Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        side={side}
        title="Optical Inspector Sheet"
        description="Slide-over Liquid Glass sheet with Portal rendering, Escape dismissal, and focus restoration."
        footer={<Button variant="primary" onClick={() => setOpen(false)}>Done</Button>}
      >
        <Alert tone="info" title="Dogfooded in Docs">
          This exact Sheet component can also serve as a mobile navigation drawer or settings inspector.
        </Alert>
      </Sheet>
    </div>
  );
}

function InteractiveNavRail() {
  const [id, setId] = useState("home");
  return (
    <div style={{ height: 220, borderRadius: 20, overflow: "hidden", border: "1px solid var(--lg-border-subtle)" }}>
      <NavigationRail
        activeId={id}
        onSelect={setId}
        items={[
          { id: "home", label: "Home", icon: <span>⌂</span> },
          { id: "lab", label: "Studio", icon: <span>✦</span> },
          { id: "kit", label: "Kit", icon: <span>⊞</span> },
        ]}
      />
    </div>
  );
}

function InteractiveNavDrawer() {
  const [id, setId] = useState("buttons");
  return (
    <div style={{ height: 220, borderRadius: 20, overflow: "hidden", border: "1px solid var(--lg-border-subtle)" }}>
      <NavigationDrawer
        activeId={id}
        onSelect={setId}
        sections={[
          {
            title: "Components",
            items: [
              { id: "buttons", label: "Buttons", badge: "4" },
              { id: "select", label: "Select" },
              { id: "sheet", label: "Sheet" },
            ],
          },
        ]}
      />
    </div>
  );
}

function InteractiveBreadcrumb() {
  const { toast } = useToast();
  return (
    <GlassSurface elevation="pill" style={{ padding: "8px 14px" }}>
      <Breadcrumb
        items={[
          { id: "home", label: "Design System", onClick: () => toast("Clicked Design System") },
          { id: "comp", label: "Components", onClick: () => toast("Clicked Components") },
          { id: "cur", label: "Breadcrumb" },
        ]}
      />
    </GlassSurface>
  );
}

export const EXTRA_COMPONENTS: ReadonlyArray<ComponentDoc> = [
  {
    id: "accordion",
    name: "Accordion",
    category: "Containment",
    summary: "Expandable glass disclosure panels for FAQs, nested inspectors, and progressive specification details.",
    stageBg: "stage-bg-pacific",
    bullets: ["Supports single or multiple simultaneous expanded items", "Spring chevron rotation and aria-expanded semantics", "Clean uniform rounded glass cards with zero harsh stripes"],
    anatomy: [{ num: 1, label: "16px rounded glass disclosure row with rotating chevron", visual: <Badge tone="accent">aria-expanded</Badge> }],
    code: `import { Accordion } from "@liquid-glass/react";\n\n<Accordion defaultOpenIds={["a"]} items={[{ id: "a", title: "Optical Blur", content: "28px blur + 190% saturation." }]} />`,
    specs: [{ token: "border-radius", value: "16px", role: "Disclosure panel corner radius" }],
    doText: "Use Accordion for secondary or FAQ information that doesn't need to be visible all at once.",
    dontText: "Don't hide critical form errors inside a collapsed Accordion item.",
    a11y: [{ keyOrAttr: "aria-expanded", behavior: "Announces open/collapsed disclosure state on button activation" }],
    renderHero: () => (
      <div style={{ width: 340 }}>
        <Accordion
          defaultOpenIds={["1"]}
          items={[
            { id: "1", title: "How does Fresnel rim work?", content: "A 135° masked 1px gradient renders bright light entry & exit edges without flat borders." },
            { id: "2", title: "Is it SSR & Next.js safe?", content: "Yes — zero CSS-in-JS runtime and all Portal APIs guard against undefined document." },
          ]}
        />
      </div>
    ),
    renderPlayground: () => (
      <div style={{ width: 420 }}>
        <Accordion
          multiple
          defaultOpenIds={["a"]}
          items={[
            { id: "a", title: "Zero External UI Dependencies", content: "Every component is written in clean TypeScript + React 19 + CSS Variables." },
            { id: "b", title: "Automatic Reduced Transparency", content: "Gracefully degrades blur to solid high-contrast surfaces when requested." },
          ]}
        />
      </div>
    ),
  },
  {
    id: "alert",
    name: "Alert",
    category: "Communication",
    summary: "Inline Liquid Glass status callouts using clean uniform contours and circular semantic icons — zero single-side stripes.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Four semantic tones: info, success, warning, danger", "Uniform 16px glass contour paired with circular semantic icon badge", "Respects Apple HIG restraint without heavy colored border bars"],
    anatomy: [
      { num: 1, label: "26px circular semantic icon badge", visual: <Badge tone="success">✓</Badge> },
      { num: 2, label: "Clean uniform 16px glass container", visual: <Badge tone="accent">Zero Side Stripe</Badge> },
    ],
    code: `import { Alert } from "@liquid-glass/react";\n\n<Alert tone="success" title="Tokens synced">All CSS variables updated across Light, Dark, and Tinted themes.</Alert>`,
    specs: [{ token: "border-radius", value: "16px", role: "Inline callout container radius" }],
    doText: "Use circular semantic icons and concise titles to communicate status cleanly.",
    dontText: "Never add thick colored left or top accent stripes onto glass alert cards.",
    a11y: [{ keyOrAttr: "role=\"note\"", behavior: "Provides semantic inline status context without disrupting focus" }],
    renderHero: () => (
      <div style={{ width: 360, display: "flex", flexDirection: "column", gap: 10 }}>
        <Alert tone="info" title="Optical Engine Ready">Single shared SVG lens filter mounted at provider root.</Alert>
        <Alert tone="success" title="Zero Build Errors">All 34 React components passed strict typecheck.</Alert>
      </div>
    ),
    renderPlayground: () => (
      <div style={{ width: 440, display: "flex", flexDirection: "column", gap: 10 }}>
        <Alert tone="info" title="Info">Informational glass callout.</Alert>
        <Alert tone="success" title="Success">Design tokens exported cleanly.</Alert>
        <Alert tone="warning" title="Warning">High blur counts may affect low-power mobile GPUs.</Alert>
        <Alert tone="danger" title="Error">Unable to write preset to clipboard.</Alert>
      </div>
    ),
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "Communication",
    summary: "Glass-rimmed circular identity badges with image support, crisp initials fallback, status dots, and overlapping AvatarGroup.",
    stageBg: "stage-bg-sierra",
    bullets: ["Supports custom size, photo src, or 2-letter initials", "Optional online/busy/offline status indicator", "AvatarGroup stacks avatars neatly with -10px overlap"],
    anatomy: [
      { num: 1, label: "Single avatar with status indicator", visual: <Avatar initials="SN" status="online" /> },
      { num: 2, label: "Overlapping AvatarGroup stack", visual: <AvatarGroup><Avatar initials="AL" /><Avatar initials="MK" gradient="linear-gradient(135deg,#ff5e84,#ff9a5b)" /><Avatar initials="JD" gradient="linear-gradient(135deg,#2dd4bf,#0284c7)" /></AvatarGroup> },
    ],
    code: `import { Avatar, AvatarGroup } from "@liquid-glass/react";\n\n<AvatarGroup>\n  <Avatar initials="SN" status="online" />\n  <Avatar initials="AL" />\n</AvatarGroup>`,
    specs: [{ token: "default size", value: "38px", role: "Standard avatar diameter" }],
    doText: "Always provide meaningful alt text describing the person or team.",
    dontText: "Don't stack more than 5 avatars in an AvatarGroup without a '+N' overflow badge.",
    a11y: [{ keyOrAttr: "aria-label / alt", behavior: "Exposes user identity to assistive tech" }],
    renderHero: () => (
      <GlassSurface radius={22} style={{ padding: 22, display: "flex", alignItems: "center", gap: 16 }}>
        <Avatar initials="SN" size={48} status="online" />
        <AvatarGroup>
          <Avatar initials="AL" gradient="linear-gradient(135deg,#47b2ff,#0a68ff)" />
          <Avatar initials="MK" gradient="linear-gradient(135deg,#ff678b,#ff2e55)" />
          <Avatar initials="JD" gradient="linear-gradient(135deg,#34d399,#0d9488)" />
        </AvatarGroup>
      </GlassSurface>
    ),
    renderPlayground: () => (
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Avatar initials="LG" size={44} status="online" />
        <Avatar initials="UI" size={44} status="busy" gradient="linear-gradient(135deg,#f59e0b,#ef4444)" />
        <AvatarGroup>
          <Avatar initials="A1" />
          <Avatar initials="B2" gradient="linear-gradient(135deg,#ec4899,#8b5cf6)" />
          <Avatar initials="C3" gradient="linear-gradient(135deg,#14b8a6,#2563eb)" />
        </AvatarGroup>
      </div>
    ),
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "Navigation",
    summary: "Hierarchical path navigation used in docs headers, Finder views, and nested workspaces.",
    stageBg: "stage-bg-aurora",
    bullets: ["Used directly at the top of every component page in this docs site", "Semantic <nav aria-label=\"Breadcrumb\"> with aria-current=\"page\""],
    anatomy: [{ num: 1, label: "Interactive path links + bold current leaf", visual: <Breadcrumb items={[{ id: "1", label: "Docs" }, { id: "2", label: "Breadcrumb" }]} /> }],
    code: `import { Breadcrumb } from "@liquid-glass/react";\n\n<Breadcrumb items={[{ id: "home", label: "Home", onClick }, { id: "cur", label: "Buttons" }]} />`,
    specs: [{ token: "font-size", value: "12.5px", role: "Compact path hierarchy" }],
    doText: "Keep breadcrumb trails to 2–4 concise levels above page headings.",
    dontText: "Don't replace primary sidebar or rail navigation with Breadcrumbs alone.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Marks current location on the final breadcrumb item" }],
    renderHero: () => <InteractiveBreadcrumb />,
    renderPlayground: () => <InteractiveBreadcrumb />,
  },
  {
    id: "code-block",
    name: "Code Block",
    category: "Containment",
    summary: "Dark obsidian code display with filename/language bar and built-in one-click Copy button — dogfooded across this entire docs site.",
    stageBg: "stage-bg-aurora",
    bullets: ["Built-in Copy button with instant 'Copied ✓' state feedback", "Monospace SF Mono typography with horizontal scroll overflow", "Powers every code example on this documentation site"],
    anatomy: [
      { num: 1, label: "Header strip with language label & copy pill", visual: <Badge tone="accent">Copied ✓</Badge> },
      { num: 2, label: "Selectable monospace code canvas", visual: <Badge>SF Mono</Badge> },
    ],
    code: `import { CodeBlock } from "@liquid-glass/react";\n\n<CodeBlock title="App.tsx" code={"<Button variant=\\"primary\\">Hello</Button>"} />`,
    specs: [{ token: "border-radius", value: "18px", role: "Code viewer frame radius" }],
    doText: "Include a clear title or language tag in the CodeBlock header.",
    dontText: "Don't disable text selection inside code snippets.",
    a11y: [{ keyOrAttr: "<pre><code>", behavior: "Preserves code semantics and keyboard copy button access" }],
    renderHero: () => <div style={{ width: 380 }}><CodeBlock title="LiquidDemo.tsx" code={`import { GlassSurface } from "@liquid-glass/react";\n\n<GlassSurface material="regular" specular />`} /></div>,
    renderPlayground: () => <div style={{ width: 440 }}><CodeBlock title="tokens.css" language="css" code={`:root {\n  --lg-blur: 28px;\n  --lg-sat: 190%;\n}`} /></div>,
  },
  {
    id: "navigation-drawer",
    name: "Navigation Drawer",
    category: "Navigation",
    summary: "Grouped capsule-item secondary navigation drawer — the exact component powering this docs site's 34-component sidebar.",
    stageBg: "stage-bg-pacific",
    bullets: ["Supports grouped uppercase section headers and pill active highlights", "Dogfooded directly as this docs site's Components drawer", "Optional count badges on items"],
    anatomy: [{ num: 1, label: "244px grouped capsule list with active highlight", visual: <Badge tone="accent">Dogfooded in Docs</Badge> }],
    code: `import { NavigationDrawer } from "@liquid-glass/react";\n\n<NavigationDrawer sections={sections} activeId={active} onSelect={setActive} />`,
    specs: [{ token: "width", value: "244px", role: "Standard drawer width" }],
    doText: "Pair NavigationDrawer beside a NavigationRail for deep documentation or pro desktop apps.",
    dontText: "Don't nest more than 2 hierarchy levels inside a single drawer.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Announces active drawer destination" }],
    renderHero: () => <InteractiveNavDrawer />,
    renderPlayground: () => <InteractiveNavDrawer />,
  },
  {
    id: "navigation-rail",
    name: "Navigation Rail",
    category: "Navigation",
    summary: "82px slim vertical icon + label rail with top search slot and bottom utility slot — powering the left rail of this docs site.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Matches Material 3's iconic 82px vertical rail architecture with Liquid Glass translucency", "Supports topSlot (Search) and footerSlot (Theme/A11y toggles)", "Dogfooded directly in this website's AppShell"],
    anatomy: [{ num: 1, label: "56×32px capsule icon indicator + compact label", visual: <Badge tone="accent">Dogfooded in Docs</Badge> }],
    code: `import { NavigationRail } from "@liquid-glass/react";\n\n<NavigationRail items={railItems} activeId={section} onSelect={setSection} />`,
    specs: [{ token: "width", value: "82px", role: "Vertical navigation rail width" }],
    doText: "Keep top-level Rail destinations between 3 and 7 items with concise 1–2 word labels.",
    dontText: "Don't place long multi-word labels underneath Rail icons.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Identifies active section in primary navigation" }],
    renderHero: () => <InteractiveNavRail />,
    renderPlayground: () => <InteractiveNavRail />,
  },
  {
    id: "select",
    name: "Select",
    category: "Selection",
    summary: "Accessible Liquid Glass dropdown selector with floating Fresnel menu sheet and Escape / outside-click dismissal.",
    stageBg: "stage-bg-sierra",
    bullets: ["Uses role=\"combobox\", aria-expanded, and role=\"listbox\"", "Floating 14px GlassSurface options menu with hint labels", "Closes smoothly on selection, Escape, or outside click"],
    anatomy: [{ num: 1, label: "38px glass combobox trigger + floating listbox", visual: <Badge tone="accent">role=&quot;combobox&quot;</Badge> }],
    code: `import { Select } from "@liquid-glass/react";\n\n<Select label="Wallpaper" value={wp} onChange={setWp} options={options} />`,
    specs: [{ token: "trigger height", value: "38px", role: "Aligned with TextField height" }],
    doText: "Use Select when choosing 1 option from 4 or more choices.",
    dontText: "Don't use Select for 2–3 instant view modes (use SegmentedControl instead).",
    a11y: [{ keyOrAttr: "aria-expanded / Escape", behavior: "Announces menu state and dismisses cleanly on Escape" }],
    renderHero: () => <InteractiveSelect />,
    renderPlayground: () => <InteractiveSelect />,
  },
  {
    id: "sheet",
    name: "Sheet",
    category: "Overlays",
    summary: "Slide-over Liquid Glass side or bottom drawer sheet for inspectors, filters, and mobile navigation.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Supports side=\"right\" (inspector drawer) and side=\"bottom\" (mobile sheet)", "Portal rendered with Escape dismissal and focus restoration", "Smooth spring slide-in animation"],
    anatomy: [
      { num: 1, label: "24px rounded Fresnel slide-over surface", visual: <Badge tone="accent">side=&quot;right | bottom&quot;</Badge> },
    ],
    code: `import { Sheet, Button } from "@liquid-glass/react";\n\n<Sheet open={open} onOpenChange={setOpen} side="right" title="Inspector">...</Sheet>`,
    specs: [{ token: "right width", value: "min(420px, 100%)", role: "Side sheet panel width" }],
    doText: "Use Sheet when presenting rich inspector controls or multi-step forms without leaving the current page.",
    dontText: "Don't use Sheet for brief 1-line confirmations (use Dialog or Toast).",
    a11y: [{ keyOrAttr: "aria-modal=\"true\" + Escape", behavior: "Restores focus to trigger on close" }],
    renderHero: () => <InteractiveSheet />,
    renderPlayground: () => <InteractiveSheet />,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "Communication",
    summary: "Subtle translucent glass shimmer placeholders that preserve layout geometry while async data loads.",
    stageBg: "stage-bg-pacific",
    bullets: ["Supports arbitrary width, height, radius, and circle avatar mode", "Gentle 1.5s glass light sweep animation"],
    anatomy: [{ num: 1, label: "Circle avatar + rounded text skeleton stack", visual: <div style={{ display: "flex", gap: 10, alignItems: "center", width: 180 }}><Skeleton width={36} height={36} circle /><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}><Skeleton height={12} /><Skeleton width="65%" height={10} /></div></div> }],
    code: `import { Skeleton } from "@liquid-glass/react";\n\n<Skeleton width={40} height={40} circle />\n<Skeleton width="80%" height={14} />`,
    specs: [{ token: "animation", value: "1.5s shimmer", role: "Subtle loading light sweep" }],
    doText: "Match Skeleton dimensions closely to the real content to avoid cumulative layout shift.",
    dontText: "Don't show Skeletons for synchronous local state transitions.",
    a11y: [{ keyOrAttr: "aria-hidden=\"true\"", behavior: "Decorative placeholder hidden from screen readers" }],
    renderHero: () => (
      <GlassSurface radius={20} style={{ padding: 20, width: 320, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Skeleton width={44} height={44} circle />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            <Skeleton width="70%" height={13} />
            <Skeleton width="45%" height={10} />
          </div>
        </div>
        <Skeleton height={54} radius={12} />
      </GlassSurface>
    ),
    renderPlayground: () => (
      <GlassSurface radius={20} style={{ padding: 20, width: 360, display: "flex", flexDirection: "column", gap: 10 }}>
        <Skeleton width="40%" height={16} />
        <Skeleton width="100%" height={12} />
        <Skeleton width="86%" height={12} />
      </GlassSurface>
    ),
  },
  {
    id: "table",
    name: "Table",
    category: "Containment",
    summary: "Typed Liquid Glass data table with hover highlighting and inline code styling — powering every Specs, Resources, and A11y table in this docs site.",
    stageBg: "stage-bg-aurora",
    bullets: ["Strongly typed generic <Table<Row>> columns API", "Powers all Specs, Availability, and Accessibility tables across this docs site", "Hoverable rows and crisp 1px translucent hairlines"],
    anatomy: [{ num: 1, label: "18px rounded table frame with subtle header fill", visual: <Badge tone="accent">Dogfooded in Docs</Badge> }],
    code: `import { Table } from "@liquid-glass/react";\n\n<Table rows={data} columns={[{ key: "name", header: "Token", render: (r) => r.name }]} />`,
    specs: [{ token: "border-radius", value: "18px", role: "Table outer frame radius" }],
    doText: "Keep column headers concise and align numeric or code values cleanly.",
    dontText: "Don't cram 12+ unscrollable columns into a narrow card without responsive wrapping.",
    a11y: [{ keyOrAttr: "<table><thead><th>", behavior: "Native HTML data table semantics for screen-reader cell navigation" }],
    renderHero: () => (
      <div style={{ width: 380 }}>
        <Table
          rows={[
            { token: "--lg-blur", val: "28px", status: "Ready" },
            { token: "--lg-sat", val: "190%", status: "Ready" },
          ]}
          columns={[
            { key: "t", header: "Token", render: (r) => <code>{r.token}</code> },
            { key: "v", header: "Value", render: (r) => r.val },
            { key: "s", header: "Status", render: (r) => <Badge tone="success">{r.status}</Badge> },
          ]}
        />
      </div>
    ),
    renderPlayground: () => (
      <div style={{ width: 440 }}>
        <Table
          rows={[
            { pkg: "@liquid-glass/tokens", deps: "0", status: "Available" },
            { pkg: "@liquid-glass/react", deps: "0", status: "Available" },
          ]}
          columns={[
            { key: "p", header: "Package", render: (r) => <code>{r.pkg}</code> },
            { key: "d", header: "UI Deps", render: (r) => r.deps },
            { key: "s", header: "Status", render: (r) => <Badge tone="success">{r.status}</Badge> },
          ]}
        />
      </div>
    ),
  },
];
