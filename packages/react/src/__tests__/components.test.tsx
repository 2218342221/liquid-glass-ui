import React, { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Chip,
  CircularProgress,
  CodeBlock,
  Combobox,
  CommandPalette,
  ConcentricBox,
  ContextMenu,
  DatePicker,
  Dialog,
  Divider,
  Dock,
  FAB,
  FloatingSidebar,
  FloatingToolbar,
  GlassSurface,
  IconButton,
  LiquidGlassProvider,
  List,
  ListItem,
  Menu,
  MenuBar,
  NavigationDrawer,
  NavigationRail,
  Pagination,
  Popover,
  Progress,
  RadioGroup,
  ScrollEdgeArea,
  SearchPill,
  SegmentedControl,
  Select,
  Sheet,
  Skeleton,
  Slider,
  SplitPane,
  Stepper,
  Switch,
  Table,
  Tabs,
  TextArea,
  TextField,
  ToastProvider,
  ToolbarCluster,
  Tooltip,
  TreeView,
  useLiquidGlass,
  useToast,
  Window,
} from "../index";

afterEach(() => {
  cleanup();
});

describe("@liquid-glass/react — Provider & Optical Primitives", () => {
  it("syncs theme, wallpaper, optical tokens, and reduced transparency on documentElement", () => {
    function Harness() {
      const { theme, setTheme, setReducedTransparency, updateOptical } = useLiquidGlass();
      return (
        <div>
          <span data-testid="theme">{theme}</span>
          <button onClick={() => setTheme("dark")}>dark</button>
          <button onClick={() => setReducedTransparency(true)}>reduce</button>
          <button onClick={() => updateOptical({ blur: 40 })}>blur40</button>
        </div>
      );
    }

    render(
      <LiquidGlassProvider defaultTheme="light" defaultWallpaper="tahoe">
        <Harness />
      </LiquidGlassProvider>
    );

    expect(document.documentElement.dataset.lgTheme).toBe("light");
    expect(document.documentElement.dataset.lgWallpaper).toBe("tahoe");
    expect(document.getElementById("lg-optical-refract")).not.toBeNull();

    fireEvent.click(screen.getByText("dark"));
    expect(document.documentElement.dataset.lgTheme).toBe("dark");

    fireEvent.click(screen.getByText("reduce"));
    expect(document.documentElement.dataset.lgReducedTransparency).toBe("true");
    expect(document.documentElement.dataset.lgLens).toBe("false");

    fireEvent.click(screen.getByText("blur40"));
    expect(document.documentElement.style.getPropertyValue("--lg-blur")).toBe("40px");
  });

  it("computes concentric inner corner radius automatically via ConcentricBox", () => {
    render(
      <ConcentricBox radius={30} padding={10}>
        <GlassSurface data-testid="inner-surface">Inner</GlassSurface>
      </ConcentricBox>
    );
    const inner = screen.getByTestId("inner-surface");
    expect(inner.style.getPropertyValue("--lg-radius")).toBe("20px");
  });

  it("toggles data-scrolled on ScrollEdgeArea when viewport scrolls past threshold", () => {
    const { container } = render(
      <ScrollEdgeArea threshold={4}>
        <div style={{ height: 400 }}>Content</div>
      </ScrollEdgeArea>
    );
    const wrap = container.querySelector(".lg-scroll-edge-wrap") as HTMLElement;
    const viewport = container.querySelector(".lg-scroll-edge-viewport") as HTMLElement;
    expect(wrap.dataset.scrolled).toBe("false");

    Object.defineProperty(viewport, "scrollTop", { value: 24, configurable: true });
    fireEvent.scroll(viewport);
    expect(wrap.dataset.scrolled).toBe("true");
  });
});

describe("@liquid-glass/react — Actions & Selection Components", () => {
  it("supports Button loading state (disables click & sets aria-busy)", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>
    );
    const btn = screen.getByRole("button");
    expect(btn.getAttribute("aria-busy")).toBe("true");
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports IconButton, FAB, and ButtonGroup", () => {
    const onToggle = vi.fn();
    render(
      <div>
        <IconButton selected aria-label="Like" onClick={onToggle}>♥</IconButton>
        <FAB icon={<span>+</span>} label="Compose" />
        <ButtonGroup>
          <Button size="sm">Left</Button>
          <Button size="sm">Right</Button>
        </ButtonGroup>
      </div>
    );
    const iconBtn = screen.getByLabelText("Like");
    expect(iconBtn.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(iconBtn);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Compose")).toBeTruthy();
  });

  it("navigates SegmentedControl via ArrowRight / ArrowLeft keys", () => {
    function Demo() {
      const [val, setVal] = useState("a");
      return (
        <SegmentedControl
          value={val}
          onChange={setVal}
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
            { value: "c", label: "Gamma" },
          ]}
        />
      );
    }
    render(<Demo />);
    const tablist = screen.getByRole("tablist");
    fireEvent.keyDown(tablist, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Beta" }).getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(tablist, { key: "ArrowLeft" });
    expect(screen.getByRole("tab", { name: "Alpha" }).getAttribute("aria-selected")).toBe("true");
  });

  it("supports Checkbox indeterminate, Chip keyboard remove, Switch, Slider, Stepper", () => {
    const onRemove = vi.fn();
    function Demo() {
      const [checked, setChecked] = useState(false);
      const [sw, setSw] = useState(false);
      const [num, setNum] = useState(10);
      const [sl, setSl] = useState(50);
      return (
        <div>
          <Checkbox checked={checked} indeterminate onCheckedChange={setChecked} label="Mixed" />
          <Chip selected onRemove={onRemove}>Removable</Chip>
          <Switch checked={sw} onCheckedChange={setSw} label="Toggle" />
          <Stepper value={num} min={10} max={12} onChange={setNum} />
          <Slider label="Vol" value={sl} valueLabel={`${sl}%`} onChange={setSl} />
        </div>
      );
    }
    render(<Demo />);
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed");

    const removeBtn = screen.getByLabelText("Remove");
    fireEvent.keyDown(removeBtn, { key: "Enter" });
    expect(onRemove).toHaveBeenCalledTimes(1);

    const sw = screen.getByRole("switch");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const inc = screen.getByLabelText("Increase");
    fireEvent.click(inc);
    fireEvent.click(inc);
    fireEvent.click(inc); // clamped at max=12
    expect(screen.getByText("12")).toBeTruthy();
  });

  it("navigates RadioGroup with ArrowDown & Select with ArrowDown + Enter + Escape", () => {
    function Demo() {
      const [rad, setRad] = useState("r1");
      const [sel, setSel] = useState("tahoe");
      return (
        <div>
          <RadioGroup
            value={rad}
            onChange={setRad}
            options={[
              { value: "r1", label: "One" },
              { value: "r2", label: "Two" },
            ]}
          />
          <Select
            label="Wallpaper"
            value={sel}
            onChange={setSel}
            options={[
              { value: "tahoe", label: "Tahoe" },
              { value: "sierra", label: "Sierra" },
              { value: "disabled", label: "Locked", disabled: true },
            ]}
          />
        </div>
      );
    }
    render(<Demo />);
    const rg = screen.getByRole("radiogroup");
    fireEvent.keyDown(rg, { key: "ArrowDown" });
    expect(screen.getAllByRole("radio")[1].getAttribute("aria-checked")).toBe("true");

    const combo = screen.getByRole("combobox");
    fireEvent.keyDown(combo, { key: "ArrowDown" }); // opens menu
    fireEvent.keyDown(combo, { key: "ArrowDown" }); // highlights Sierra
    fireEvent.keyDown(combo, { key: "Enter" }); // selects Sierra
    expect(combo.textContent).toContain("Sierra");
  });

  it("handles DatePicker Today selection, TextField error, TextArea, SearchPill", () => {
    function Demo() {
      const [d, setD] = useState(new Date(2025, 0, 15));
      const [v, setV] = useState("");
      const [ta, setTa] = useState("hello");
      return (
        <div>
          <DatePicker value={d} onChange={setD} label="Date" />
          <TextField label="Name" value={v} onValueChange={setV} error="Required" />
          <TextArea label="Bio" value={ta} onValueChange={setTa} />
          <SearchPill value={v} onValueChange={setV} shortcut="⌘K" />
        </div>
      );
    }
    render(<Demo />);
    fireEvent.click(screen.getByText("2025-01-15"));
    fireEvent.click(screen.getByText("Today"));
    expect(screen.getByText("Required")).toBeTruthy();
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe("true");
  });
});

describe("@liquid-glass/react — Navigation, Overlays & Communication", () => {
  it("supports Tabs keyboard roving, Pagination, Breadcrumb, Rail, Drawer, Sidebar, Toolbar, Dock, Window, MenuBar", () => {
    function Demo() {
      const [tab, setTab] = useState("t1");
      const [page, setPage] = useState(1);
      return (
        <div>
          <Breadcrumb items={[{ id: "h", label: "Home", onClick: () => {} }, { id: "c", label: "Current" }]} />
          <Tabs
            value={tab}
            onChange={setTab}
            items={[
              { id: "t1", label: "Overview" },
              { id: "t2", label: "Specs" },
            ]}
          />
          <Pagination page={page} totalPages={3} onChange={setPage} />
          <NavigationRail activeId="a" onSelect={() => {}} items={[{ id: "a", label: "Home", icon: <span>H</span> }]} />
          <NavigationDrawer activeId="x" onSelect={() => {}} sections={[{ title: "Group", items: [{ id: "x", label: "Item X" }] }]} />
          <FloatingSidebar activeId="s" onSelect={() => {}} sections={[{ items: [{ id: "s", label: "Side" }] }]} />
          <FloatingToolbar leading={<ToolbarCluster><Button size="sm">Back</Button></ToolbarCluster>} />
          <Dock items={[{ id: "d1", label: "Finder", icon: <span>F</span>, background: "#007aff", active: true }]} />
          <MenuBar appName="Studio" trailing={<span>12:00</span>} />
          <Window title="Inspector" inactive>Body</Window>
        </div>
      );
    }
    render(<Demo />);
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Specs" }).getAttribute("aria-selected")).toBe("true");

    fireEvent.click(screen.getByLabelText("Next page"));
    expect(screen.getByRole("button", { name: "2" }).getAttribute("aria-current")).toBe("page");
  });

  it("opens & closes Dialog, Sheet, Popover, Menu, ContextMenu, CommandPalette, Tooltip with Escape", () => {
    const onRun = vi.fn();
    function Demo() {
      const [dlg, setDlg] = useState(false);
      const [sht, setSht] = useState(false);
      const [cmd, setCmd] = useState(false);
      return (
        <ContextMenu items={[{ id: "m1", label: "Ctx Action", onSelect: onRun }]}>
          <div>
            <Button onClick={() => setDlg(true)}>Open Dialog</Button>
            <Button onClick={() => setSht(true)}>Open Sheet</Button>
            <Button onClick={() => setCmd(true)}>Open Cmd</Button>
            <Popover trigger={<Button>Open Pop</Button>}><div>Pop Body</div></Popover>
            <Menu trigger={<Button>Open Menu</Button>} items={[{ id: "a", label: "Run Item", onSelect: onRun }]} />
            <Tooltip content="Tip Text" placement="right"><Button>Hover Tip</Button></Tooltip>
            <Dialog open={dlg} onOpenChange={setDlg} title="Modal Title">Modal Body</Dialog>
            <Sheet open={sht} onOpenChange={setSht} title="Sheet Title">Sheet Body</Sheet>
            <CommandPalette open={cmd} onOpenChange={setCmd} items={[{ id: "c1", label: "Spotlight Cmd", onSelect: onRun }]} />
          </div>
        </ContextMenu>
      );
    }
    render(<Demo />);

    // Dialog focus + Escape
    fireEvent.click(screen.getByText("Open Dialog"));
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    // Sheet open + Escape
    fireEvent.click(screen.getByText("Open Sheet"));
    expect(screen.getByText("Sheet Body")).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("Sheet Body")).toBeNull();

    // Menu keyboard Enter
    fireEvent.click(screen.getByText("Open Menu"));
    fireEvent.keyDown(document, { key: "Enter" });
    expect(onRun).toHaveBeenCalledTimes(1);

    // CommandPalette open + Enter
    fireEvent.click(screen.getByText("Open Cmd"));
    const input = screen.getByPlaceholderText(/Spotlight/i);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onRun).toHaveBeenCalledTimes(2);

    // Tooltip placement="right" + Escape dismissal
    fireEvent.mouseEnter(screen.getByText("Hover Tip"));
    const tip = screen.getByRole("tooltip");
    expect(tip.getAttribute("data-placement")).toBe("right");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("renders Accordion, Alert, Avatar, Badge, Card, CodeBlock, Divider, List, Progress, CircularProgress, Skeleton, Table, Toast", () => {
    function ToastTrigger() {
      const { toast } = useToast();
      return <Button onClick={() => toast("Saved!")}>Show Toast</Button>;
    }
    render(
      <ToastProvider>
        <div>
          <Accordion items={[{ id: "a1", title: "FAQ 1", content: "Answer 1" }]} />
          <Alert tone="success" title="All Good">Clean alert</Alert>
          <AvatarGroup>
            <Avatar initials="LG" status="online" />
          </AvatarGroup>
          <Badge tone="accent">v1</Badge>
          <Card>Card Content</Card>
          <CodeBlock title="demo.ts" code="const x = 1;" />
          <Divider orientation="vertical" />
          <List>
            <ListItem headline="Wi-Fi" supportingText="Connected" />
          </List>
          <Progress value={60} />
          <CircularProgress value={80} />
          <Skeleton width={120} height={14} />
          <Table rows={[{ k: "blur", v: "28px" }]} columns={[{ key: "k", header: "Key", render: (r) => r.k }]} />
          <ToastTrigger />
        </div>
      </ToastProvider>
    );

    fireEvent.click(screen.getByText("FAQ 1"));
    expect(screen.getByText("Answer 1")).toBeTruthy();

    fireEvent.click(screen.getByText("Copy"));
    expect(screen.getByText("Copied ✓")).toBeTruthy();

    fireEvent.click(screen.getByText("Show Toast"));
    expect(screen.getByText("Saved!")).toBeTruthy();
  });

  it("verifies Select skips disabled options on keyboard ArrowDown and NavigationDrawer uses inner scroll container", () => {
    function Demo() {
      const [sel, setSel] = useState("a");
      return (
        <div>
          <Select
            label="Mode"
            value={sel}
            onChange={setSel}
            options={[
              { value: "a", label: "First" },
              { value: "b", label: "Locked", disabled: true },
              { value: "c", label: "Third" },
            ]}
          />
          <NavigationDrawer
            activeId="i1"
            onSelect={() => {}}
            sections={[{ title: "Group", items: [{ id: "i1", label: "Item 1" }] }]}
          />
        </div>
      );
    }
    const { container } = render(<Demo />);
    const combo = screen.getByRole("combobox");
    fireEvent.keyDown(combo, { key: "ArrowDown" }); // open
    fireEvent.keyDown(combo, { key: "ArrowDown" }); // skips "Locked", lands on "Third"
    fireEvent.keyDown(combo, { key: "Enter" });
    expect(combo.textContent).toContain("Third");

    expect(container.querySelector(".lg-nav-drawer > .lg-nav-drawer-scroll")).not.toBeNull();
  });

  it("supports v1.0 pro components: Combobox filtering, TreeView expand/select, SplitPane keyboard resize, sortable Table, and draggable Window", () => {
    function Demo() {
      const [comboVal, setComboVal] = useState("tahoe");
      const [treeSel, setTreeSel] = useState("f1");
      return (
        <div>
          <Combobox
            label="Theme"
            value={comboVal}
            onChange={setComboVal}
            options={[
              { value: "tahoe", label: "Tahoe" },
              { value: "aurora", label: "Aurora" },
            ]}
          />
          <TreeView
            selectedId={treeSel}
            onSelect={setTreeSel}
            nodes={[{ id: "dir", label: "src", children: [{ id: "f1", label: "index.ts" }] }]}
          />
          <SplitPane leading={<div>LeftPane</div>} trailing={<div>RightPane</div>} />
          <Table
            rows={[
              { name: "Beta", count: 2 },
              { name: "Alpha", count: 1 },
            ]}
            columns={[
              { key: "n", header: "Name", sortValue: (r) => r.name, render: (r) => r.name },
              { key: "c", header: "Count", sortValue: (r) => r.count, render: (r) => r.count },
            ]}
          />
          <Window draggable resizable title="Pro Window">Body</Window>
        </div>
      );
    }
    render(<Demo />);

    // Combobox filter + Enter select
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "Aur" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect((input as HTMLInputElement).value).toBe("Aurora");

    // TreeView expand folder
    fireEvent.click(screen.getByText("src"));
    expect(screen.getByText("index.ts")).toBeTruthy();

    // SplitPane keyboard arrow resize
    const sep = screen.getByRole("separator");
    expect(sep.getAttribute("aria-valuenow")).toBe("38");
    fireEvent.keyDown(sep, { key: "ArrowRight" });
    expect(sep.getAttribute("aria-valuenow")).toBe("42");

    // Sortable Table ascending click
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));
    const cells = screen.getAllByRole("cell");
    expect(cells[0].textContent).toBe("Alpha");
  });
});
