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
        <Alert tone="info" title="Contextual Inspector">
          Slide-over sheets adapt seamlessly for side inspectors, filter panels, and mobile drawers.
        </Alert>
      </Sheet>
    </div>
  );
}

function InteractiveNavRail() {
  const [id, setId] = useState("home");
  return (
    <div style={{ height: 248, display: "flex", alignItems: "center" }}>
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
    <div style={{ height: 230, display: "flex", alignItems: "center" }}>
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
    <Breadcrumb
      items={[
        { id: "home", label: "Design System", onClick: () => toast("Clicked Design System") },
        { id: "comp", label: "Components", onClick: () => toast("Clicked Components") },
        { id: "cur", label: "Breadcrumb" },
      ]}
    />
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
    summary: "Inline Liquid Glass status callouts featuring soft optical radial tinting, Fresnel rims, and circular semantic icons.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Four semantic tones: info, success, warning, and danger", "20px frosted glass container with soft radial glow from the circular icon", "Clean uniform contour with 135° directional Fresnel edge"],
    anatomy: [
      { num: 1, label: "28px circular glass semantic icon badge", visual: <Badge tone="success">✓</Badge> },
      { num: 2, label: "Tinted optical Liquid Glass container", visual: <Alert tone="info" title="Status">Inline optical callout</Alert> },
    ],
    code: `import { Alert } from "@liquid-glass/react";\n\n<Alert tone="success" title="Tokens synced">All CSS variables updated across Light, Dark, and Tinted themes.</Alert>`,
    specs: [{ token: "border-radius", value: "20px", role: "Inline callout container radius" }],
    doText: "Use circular semantic icons and concise titles to communicate status cleanly.",
    dontText: "Avoid stacking dense multi-paragraph forms inside an inline Alert.",
    a11y: [{ keyOrAttr: "role=\"note\"", behavior: "Provides semantic inline status context without disrupting focus" }],
    renderHero: () => (
      <div style={{ width: "100%", maxWidth: 320, display: "flex", flexDirection: "column", gap: 10 }}>
        <Alert tone="info" title="Optical Engine Ready">Single shared SVG lens filter mounted at provider root.</Alert>
        <Alert tone="success" title="Zero Build Errors">All 47 Liquid Glass components passed strict typecheck.</Alert>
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
    summary: "Adaptive Xcode 27 style Liquid Glass code canvas with floating filename & copy pills, line numbers, and syntax highlighting.",
    stageBg: "stage-bg-aurora",
    bullets: ["Built-in Copy pill button with instant 'Copied ✓' state feedback", "Adaptive Xcode Light & Dark syntax highlighting palettes", "Optional tabular line numbers with SF Mono typography"],
    anatomy: [
      { num: 1, label: "Floating filename & Copy glass capsules", visual: <Badge tone="accent">Copied ✓</Badge> },
      { num: 2, label: "Line-numbered monospace code canvas", visual: <Badge>SF Mono</Badge> },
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
    summary: "Floating 24px Liquid Glass sidebar drawer island with grouped sections, locked Fresnel rim, and frosted active rows.",
    stageBg: "stage-bg-pacific",
    bullets: ["Supports grouped section headers and optional item count badges", "Inner scroll container keeps the outer 135° Fresnel glass rim locked while scrolling", "Pairs seamlessly beside a floating NavigationRail"],
    anatomy: [{ num: 1, label: "236px floating rounded glass drawer island", visual: <InteractiveNavDrawer /> }],
    code: `import { NavigationDrawer } from "@liquid-glass/react";\n\n<NavigationDrawer sections={sections} activeId={active} onSelect={setActive} />`,
    specs: [{ token: "width / radius", value: "236px / 24px", role: "Floating glass drawer geometry" }],
    doText: "Pair NavigationDrawer beside a NavigationRail for structured multi-section workspaces.",
    dontText: "Don't nest more than 2 hierarchy levels inside a single drawer.",
    a11y: [{ keyOrAttr: "aria-current=\"page\"", behavior: "Announces active drawer destination" }],
    renderHero: () => <InteractiveNavDrawer />,
    renderPlayground: () => <InteractiveNavDrawer />,
  },
  {
    id: "navigation-rail",
    name: "Navigation Rail",
    category: "Navigation",
    summary: "64px pure-icon floating macOS 27 / visionOS Liquid Glass ornament rail with a circular spring-gliding selection droplet and hover tooltips.",
    stageBg: "stage-bg-tahoe",
    bullets: ["Detached 64px floating glass capsule with 135° Fresnel specular rim", "46px circular glass droplet glides vertically with spring physics", "Supports topSlot (Search) and footerSlot (Theme/Settings) circular orbs"],
    anatomy: [{ num: 1, label: "64px floating glass rail with gliding circular droplet", visual: <InteractiveNavRail /> }],
    code: `import { NavigationRail } from "@liquid-glass/react";\n\n<NavigationRail items={railItems} activeId={section} onSelect={setSection} />`,
    specs: [{ token: "width / radius", value: "64px / 32px", role: "Floating vertical ornament rail geometry" }],
    doText: "Keep top-level Rail destinations between 3 and 7 distinct SF icons.",
    dontText: "Don't crowd long multi-word text labels inside a compact floating rail.",
    a11y: [{ keyOrAttr: "aria-current=\"page\" + aria-label", behavior: "Identifies active section and exposes full label to assistive tech" }],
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
    summary: "Typed Liquid Glass data table with column sorting, subtle hover rows, and 135° Fresnel glass framing.",
    stageBg: "stage-bg-aurora",
    bullets: ["Strongly typed generic <Table<Row>> columns API with optional sortValue sorting", "Airy transparent header row with subtle hairline dividers", "Hoverable rows and inline monospace token styling"],
    anatomy: [{ num: 1, label: "22px frosted glass table with sortable column headers", visual: <Badge tone="accent">aria-sort</Badge> }],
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
            { pkg: "@liquid-glass/tokens", modules: 4, status: "Available" },
            { pkg: "@liquid-glass/react", modules: 50, status: "Available" },
            { pkg: "@liquid-glass/docs", modules: 12, status: "Live" },
          ]}
          columns={[
            { key: "p", header: "Package", sortValue: (r) => r.pkg, render: (r) => <code>{r.pkg}</code> },
            { key: "m", header: "Modules", sortValue: (r) => r.modules, render: (r) => r.modules },
            { key: "s", header: "Status", sortValue: (r) => r.status, render: (r) => <Badge tone="success">{r.status}</Badge> },
          ]}
        />
      </div>
    ),
  },
];
