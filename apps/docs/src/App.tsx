import React, { useMemo, useState } from "react";
import {
  ACCENT_PRESETS,
  Badge,
  Button,
  Card,
  CommandPalette,
  ConcentricBox,
  ContextMenu,
  Dialog,
  Dock,
  FloatingSidebar,
  FloatingToolbar,
  formatTokensCss,
  GlassSurface,
  LiquidGlassProvider,
  Popover,
  ScrollEdgeArea,
  SearchPill,
  SegmentedControl,
  Slider,
  Switch,
  ToastProvider,
  ToolbarCluster,
  useLiquidGlass,
  useToast,
  WALLPAPER_PRESETS,
  type CommandItem,
  type ContextMenuItem,
  type LiquidTheme,
  type SidebarSection,
} from "@liquid-glass/react";

type PageId = "overview" | "foundations" | "components" | "studio";

function DocsWorkspace() {
  const {
    theme,
    setTheme,
    wallpaper,
    setWallpaper,
    optical,
    updateOptical,
    resetOptical,
    lensEnabled,
    setLensEnabled,
    specularEnabled,
    setSpecularEnabled,
    reducedTransparency,
    setReducedTransparency,
  } = useLiquidGlass();
  const { toast } = useToast();

  const [page, setPage] = useState<PageId>("overview");
  const [search, setSearch] = useState("");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Interactive component states
  const [demoSegment, setDemoSegment] = useState<"all" | "glass" | "clear">("glass");
  const [demoSwitch, setDemoSwitch] = useState(true);
  const [demoVolume, setDemoVolume] = useState(68);
  const [outerRadius, setOuterRadius] = useState(28);
  const [insetPad, setInsetPad] = useState(10);

  const liveCss = useMemo(() => formatTokensCss(optical, theme), [optical, theme]);

  const sidebarSections: ReadonlyArray<SidebarSection> = [
    {
      title: "Design System",
      items: [
        { id: "overview", label: "Get Started", badge: "v0.1" },
        { id: "foundations", label: "光学与同心圆角" },
        { id: "components", label: "核心组件库", badge: "15" },
        { id: "studio", label: "Material Studio" },
      ],
    },
  ];

  const commands: ReadonlyArray<CommandItem> = [
    { id: "go-overview", label: "前往 Get Started 概览", hint: "Overview", onSelect: () => setPage("overview") },
    { id: "go-foundations", label: "前往 光学与同心圆角系统", hint: "Foundations", onSelect: () => setPage("foundations") },
    { id: "go-components", label: "前往 核心组件交互画廊", hint: "15 Components", onSelect: () => setPage("components") },
    { id: "go-studio", label: "打开 Material Studio 材质生成器", hint: "Theme Builder", onSelect: () => setPage("studio") },
    { id: "t-light", label: "切换浅色液态玻璃", hint: "Light", onSelect: () => setTheme("light") },
    { id: "t-dark", label: "切换深色黑曜石玻璃", hint: "Dark", onSelect: () => setTheme("dark") },
    { id: "t-tinted", label: "切换着色液态玻璃", hint: "Tinted", onSelect: () => setTheme("tinted") },
    {
      id: "open-dialog",
      label: "预览模态液态弹窗 (Dialog)",
      hint: "Component",
      onSelect: () => setDialogOpen(true),
    },
  ];

  const contextItems: ReadonlyArray<ContextMenuItem> = [
    { id: "ctx-studio", label: "打开 Material Studio", shortcut: "Studio", onSelect: () => setPage("studio") },
    { id: "ctx-cmd", label: "Spotlight 命令面板", shortcut: "⌘K", onSelect: () => setCmdOpen(true) },
    { id: "sep-1", separator: true },
    { id: "ctx-light", label: "浅色液态玻璃", onSelect: () => setTheme("light") },
    { id: "ctx-dark", label: "深色黑曜石玻璃", onSelect: () => setTheme("dark") },
    { id: "ctx-tinted", label: "着色液态玻璃", onSelect: () => setTheme("tinted") },
    { id: "sep-2", separator: true },
    {
      id: "ctx-reset",
      label: "重置光学材质参数",
      onSelect: () => {
        resetOptical();
        toast("已重置光学参数为 macOS 27 默认值");
      },
    },
  ];

  const copyCss = () => {
    navigator.clipboard?.writeText(liveCss).catch(() => {});
    toast("已复制 @liquid-glass/tokens CSS 变量");
  };

  return (
    <ContextMenu items={contextItems}>
      <div className="docs-stage">
        <ConcentricBox radius={optical.windowRadius} padding={10} style={{ width: "min(1180px, 100%)", height: "100%" }}>
          <GlassSurface radius={optical.windowRadius} className="docs-shell" style={{ padding: 10 }}>
            <FloatingSidebar
              activeId={page}
              onSelect={(id) => setPage(id as PageId)}
              sections={sidebarSections}
              header={
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 6px 6px" }}>
                  <strong style={{ fontSize: 14, letterSpacing: "-0.02em" }}>Liquid Glass UI</strong>
                  <Badge tone="accent">macOS 27</Badge>
                </div>
              }
              footer={
                <div style={{ padding: 10, borderRadius: 12, background: "var(--lg-control-fill)", fontSize: 11.5, color: "var(--lg-text-secondary)", lineHeight: 1.45 }}>
                  <strong style={{ display: "block", color: "var(--lg-text-primary)", marginBottom: 2 }}>按 ⌘K 呼出 Spotlight</strong>
                  右键任意空白区域可呼出液态玻璃菜单。
                </div>
              }
            />

            <ScrollEdgeArea
              className="docs-canvas"
              headerOffset={64}
              floatingHeader={
                <FloatingToolbar
                  leading={
                    <ToolbarCluster>
                      <Button variant="ghost" size="sm" onClick={() => setPage("overview")}>
                        文档
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setPage("studio")}>
                        材质实验室
                      </Button>
                    </ToolbarCluster>
                  }
                  center={
                    <SegmentedControl<LiquidTheme>
                      ariaLabel="主题外观切换"
                      value={theme}
                      onChange={setTheme}
                      options={[
                        { value: "light", label: "浅色" },
                        { value: "dark", label: "深色" },
                        { value: "tinted", label: "着色玻璃" },
                      ]}
                    />
                  }
                  trailing={
                    <>
                      <SearchPill
                        value={search}
                        onValueChange={(v) => {
                          setSearch(v);
                          if (v.trim()) setPage("components");
                        }}
                        placeholder="搜索组件…"
                        shortcut="⌘K"
                        style={{ width: 176 }}
                      />
                      <Popover
                        trigger={
                          <Button variant="glass" size="sm">
                            壁纸
                          </Button>
                        }
                      >
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                          <strong style={{ fontSize: 12.5 }}>动态日夜壁纸</strong>
                          <div className="docs-row">
                            {WALLPAPER_PRESETS.map((wp) => (
                              <button
                                key={wp.id}
                                type="button"
                                className="docs-wp-btn"
                                data-active={wallpaper === wp.id ? "true" : "false"}
                                title={`${wp.name} · ${wp.subtitle}`}
                                style={{ background: wp.swatch, minWidth: 46 }}
                                onClick={() => {
                                  setWallpaper(wp.id);
                                  toast(`已切换动态壁纸：${wp.name}`);
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </Popover>
                    </>
                  }
                />
              }
            >
              <div className="docs-content">
                {page === "overview" && (
                  <>
                    <div className="docs-hero" data-specular="true">
                      <Badge style={{ background: "rgba(255,255,255,0.22)", color: "#fff" }}>
                        @liquid-glass/react · Zero External UI Deps
                      </Badge>
                      <h1>对标 Material 3 的 macOS 27 Liquid Glass React 组件库</h1>
                      <p>
                        基于纯 CSS Variables、135° 对角菲涅尔棱边、自动同心圆角 Context、渐进式滚动模糊与 Chromium SVG 光学凸透镜折射构建。原生支持浅色、黑曜石深色、着色玻璃及无障碍降透明回退。
                      </p>
                      <div className="docs-row" style={{ marginTop: 16 }}>
                        <Button variant="primary" onClick={() => setPage("components")}>
                          浏览 15 个核心组件
                        </Button>
                        <Button
                          variant="glass"
                          style={{ color: "#fff", background: "rgba(255,255,255,0.18)", borderColor: "rgba(255,255,255,0.34)" }}
                          onClick={() => setPage("studio")}
                        >
                          打开 Material Studio
                        </Button>
                      </div>
                    </div>

                    <div className="docs-grid-3">
                      <Card>
                        <div className="docs-card-title">1. Optical Material System</div>
                        <p className="docs-card-sub">Regular / Clear / Tinted / Recessed 四级光学材质，配合对角菲涅尔高光折边与微噪点膜层。</p>
                        <Badge tone="accent">GlassSurface</Badge>
                      </Card>
                      <Card>
                        <div className="docs-card-title">2. Auto Concentric Radii</div>
                        <p className="docs-card-sub">通过 React Context 自动计算嵌套圆角 R_inner = R_outer - padding，彻底告别手工对齐圆角。</p>
                        <Badge tone="success">ConcentricBox</Badge>
                      </Card>
                      <Card>
                        <div className="docs-card-title">3. Production Guardrails</div>
                        <p className="docs-card-sub">全局单 SVG 透镜滤镜、RAF 节流高光追踪、完整键盘导航与 Reduced Transparency 无障碍回退。</p>
                        <Badge>WAI-ARIA</Badge>
                      </Card>
                    </div>

                    <Card>
                      <div className="docs-card-title">Quick Start</div>
                      <p className="docs-card-sub">引入样式令牌与 Provider 即可获得全套液态玻璃材质与动态壁纸体系</p>
                      <pre className="docs-code">{`import "@liquid-glass/tokens/styles.css";
import { LiquidGlassProvider, ConcentricBox, GlassSurface, Button } from "@liquid-glass/react";

export function App() {
  return (
    <LiquidGlassProvider defaultTheme="dark" defaultWallpaper="tahoe">
      <ConcentricBox radius={26} padding={10}>
        <GlassSurface material="regular" specular>
          <Button variant="primary">Launch Liquid Action</Button>
        </GlassSurface>
      </ConcentricBox>
    </LiquidGlassProvider>
  );
}`}</pre>
                    </Card>
                  </>
                )}

                {page === "foundations" && (
                  <>
                    <div className="docs-grid-2">
                      <Card>
                        <div className="docs-card-title">自动同心圆角演示 (&lt;ConcentricBox&gt;)</div>
                        <p className="docs-card-sub">拖动滑块实时观察 R_outer 与 padding 如何通过 Context 自动推导内层圆角</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
                          <Slider label="外层圆角 (R_outer)" min={16} max={40} value={outerRadius} valueLabel={`${outerRadius}px`} onChange={setOuterRadius} />
                          <Slider label="内边距 (padding)" min={6} max={20} value={insetPad} valueLabel={`${insetPad}px`} onChange={setInsetPad} />
                        </div>
                        <ConcentricBox
                          radius={outerRadius}
                          padding={insetPad}
                          style={{ background: "rgba(var(--lg-accent-rgb), 0.14)", border: "1.5px solid rgba(var(--lg-accent-rgb), 0.45)" }}
                        >
                          <ConcentricBox
                            padding={insetPad}
                            style={{ background: "rgba(var(--lg-accent-rgb), 0.18)", border: "1.5px dashed rgba(var(--lg-accent-rgb), 0.65)", textAlign: "center", fontSize: 12, fontWeight: 600 }}
                          >
                            外 {outerRadius}px → 中 {Math.max(8, outerRadius - insetPad)}px → 内 {Math.max(8, outerRadius - insetPad * 2)}px
                          </ConcentricBox>
                        </ConcentricBox>
                      </Card>

                      <Card>
                        <div className="docs-card-title">无障碍与 GPU 光学开关</div>
                        <p className="docs-card-sub">生产环境可随时切换降透明模式与透镜增强</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                          <Switch
                            label="降透明无障碍模式 (Reduced Transparency)"
                            checked={reducedTransparency}
                            onCheckedChange={(v) => {
                              setReducedTransparency(v);
                              toast(v ? "已启用降透明高对比模式" : "已恢复液态玻璃透光材质");
                            }}
                          />
                          <Switch
                            label="SVG 光学凸透镜折射 (Chromium)"
                            checked={lensEnabled}
                            onCheckedChange={setLensEnabled}
                          />
                          <Switch
                            label="全局光标菲涅尔高光追踪"
                            checked={specularEnabled}
                            onCheckedChange={setSpecularEnabled}
                          />
                        </div>
                      </Card>
                    </div>

                    <div className="docs-grid-3">
                      {(["regular", "clear", "tinted"] as const).map((mat) => (
                        <GlassSurface key={mat} material={mat} radius={18} specular style={{ padding: 18 }}>
                          <Badge tone="accent" style={{ marginBottom: 8 }}>material=&quot;{mat}&quot;</Badge>
                          <div className="docs-card-title" style={{ textTransform: "capitalize" }}>{mat} Glass</div>
                          <p className="docs-card-sub" style={{ marginBottom: 0 }}>
                            {mat === "regular"
                              ? "默认窗口与侧边栏标准材质，兼顾通透感与长文可读性。"
                              : mat === "clear"
                              ? "超通透光学玻璃，适合悬浮在图片、视频或高对比画廊上方。"
                              : "融合全局强调色的着色液态玻璃，用于主题一体化界面。"}
                          </p>
                        </GlassSurface>
                      ))}
                    </div>
                  </>
                )}

                {page === "components" && (
                  <>
                    <div className="docs-grid-2">
                      <Card>
                        <div className="docs-card-title">Button & Badge</div>
                        <p className="docs-card-sub">胶囊形态 + 弹簧按压反馈 + 完整焦点环</p>
                        <div className="docs-row" style={{ marginBottom: 12 }}>
                          <Button variant="primary" onClick={() => toast("Primary 按钮触发")}>Primary</Button>
                          <Button variant="glass" onClick={() => toast("Glass 按钮触发")}>Glass</Button>
                          <Button variant="tinted" onClick={() => toast("Tinted 按钮触发")}>Tinted</Button>
                          <Button variant="ghost" onClick={() => toast("Ghost 按钮触发")}>Ghost</Button>
                        </div>
                        <div className="docs-row">
                          <Badge>Neutral</Badge>
                          <Badge tone="accent">Accent Pill</Badge>
                          <Badge tone="success">Online · 60fps</Badge>
                        </div>
                      </Card>

                      <Card>
                        <div className="docs-card-title">SegmentedControl (键盘方向键 + 水滴滑块)</div>
                        <p className="docs-card-sub">支持左右方向键切换，自带瞬时提亮水滴张力</p>
                        <SegmentedControl
                          value={demoSegment}
                          onChange={setDemoSegment}
                          options={[
                            { value: "all", label: "全部" },
                            { value: "glass", label: "液态玻璃" },
                            { value: "clear", label: "超通透" },
                          ]}
                        />
                      </Card>

                      <Card>
                        <div className="docs-card-title">Switch & Filled-Track Slider</div>
                        <p className="docs-card-sub">原生效能左侧填充进度滑块 + 触感开关</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                          <Switch label="空间音频头部追踪" checked={demoSwitch} onCheckedChange={setDemoSwitch} />
                          <Slider label="输出音量" value={demoVolume} valueLabel={`${demoVolume}%`} onChange={setDemoVolume} />
                        </div>
                      </Card>

                      <Card>
                        <div className="docs-card-title">Overlays: Dialog · Popover · Spotlight · Toast</div>
                        <p className="docs-card-sub">零第三方依赖实现 Esc 关闭、焦点恢复与 Portal 渲染</p>
                        <div className="docs-row">
                          <Button variant="primary" onClick={() => setDialogOpen(true)}>打开 Dialog</Button>
                          <Button variant="tinted" onClick={() => setCmdOpen(true)}>呼出 Spotlight (⌘K)</Button>
                          <Button variant="glass" onClick={() => toast("Liquid Glass HUD 通知已弹出")}>弹出 Toast</Button>
                        </div>
                      </Card>
                    </div>

                    <div className="docs-grid-2">
                      <div className="docs-refract-banner" style={{ background: "linear-gradient(135deg,#ff6b6b,#feca57,#48dbfb)" }}>
                        <GlassSurface material="clear" radius={14} style={{ padding: "8px 12px", color: "#fff" }}>
                          <strong>ScrollEdgeArea 滚动测试</strong> — 向上滚动观察顶部渐进模糊自动浮现
                        </GlassSurface>
                      </div>
                      <div className="docs-refract-banner" style={{ background: "linear-gradient(135deg,#5f27cd,#ff9ff3,#54a0ff)" }}>
                        <GlassSurface material="clear" radius={14} style={{ padding: "8px 12px", color: "#fff" }}>
                          <strong>Clear Glass over Vibrant Art</strong> — 高饱和色彩折射验证
                        </GlassSurface>
                      </div>
                    </div>
                  </>
                )}

                {page === "studio" && (
                  <div className="docs-grid-2">
                    <Card>
                      <div className="docs-card-title">Liquid Glass Material Studio</div>
                      <p className="docs-card-sub">对标 Material Theme Builder：实时调节全站光学令牌与强调色</p>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        <Slider label="模糊半径 (blur)" min={4} max={52} value={optical.blur} valueLabel={`${optical.blur}px`} onChange={(v) => updateOptical({ blur: v })} />
                        <Slider label="光学饱和度 (saturate)" min={100} max={260} value={optical.saturation} valueLabel={`${optical.saturation}%`} onChange={(v) => updateOptical({ saturation: v })} />
                        <Slider label="玻璃基底不透明度" min={16} max={76} value={Math.round(optical.opacity * 100)} valueLabel={optical.opacity.toFixed(2)} onChange={(v) => updateOptical({ opacity: v / 100 })} />
                        <Slider label="菲涅尔高光强度" min={15} max={100} value={Math.round(optical.specular * 100)} valueLabel={optical.specular.toFixed(2)} onChange={(v) => updateOptical({ specular: v / 100 })} />
                        <Slider label="窗口外圆角" min={16} max={36} value={optical.windowRadius} valueLabel={`${optical.windowRadius}px`} onChange={(v) => updateOptical({ windowRadius: v })} />
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>主题强调色 (Accent Color)</div>
                          <div className="docs-swatch-row">
                            {ACCENT_PRESETS.map((c) => (
                              <button
                                key={c.hex}
                                type="button"
                                className="docs-swatch"
                                data-active={optical.accent.toLowerCase() === c.hex ? "true" : "false"}
                                title={c.name}
                                style={{ background: c.hex }}
                                onClick={() => updateOptical({ accent: c.hex })}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>

                    <Card style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                      <div>
                        <div className="docs-card-title">导出 CSS Design Tokens</div>
                        <p className="docs-card-sub">直接粘贴到任意 React / Next.js / Vite 项目覆盖默认材质</p>
                        <pre className="docs-code">{liveCss}</pre>
                      </div>
                      <div className="docs-row">
                        <Button variant="primary" onClick={copyCss}>复制 CSS Tokens</Button>
                        <Button
                          variant="glass"
                          onClick={() => {
                            resetOptical();
                            toast("已重置材质参数");
                          }}
                        >
                          重置默认
                        </Button>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            </ScrollEdgeArea>
          </GlassSurface>
        </ConcentricBox>

        {/* Bottom Floating Adaptive Dock */}
        <div className="docs-dock-bar">
          <Dock
            items={[
              {
                id: "overview",
                label: "Get Started",
                active: page === "overview",
                background: "linear-gradient(145deg,#47b2ff,#0a68ff)",
                darkTint: "#58b4ff",
                icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></svg>,
                onClick: () => setPage("overview"),
              },
              {
                id: "foundations",
                label: "光学与同心圆角",
                active: page === "foundations",
                background: "linear-gradient(145deg,#5ce2d2,#138ce6)",
                darkTint: "#5be7d8",
                icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="6" /><rect x="7.5" y="7.5" width="9" height="9" rx="3" /></svg>,
                onClick: () => setPage("foundations"),
              },
              {
                id: "components",
                label: "组件库",
                active: page === "components",
                background: "linear-gradient(145deg,#ff678b,#ff2e55)",
                darkTint: "#ff6b8b",
                icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /></svg>,
                onClick: () => setPage("components"),
              },
              {
                id: "studio",
                label: "Material Studio",
                active: page === "studio",
                background: "linear-gradient(145deg,#9370ff,#4f36eb)",
                darkTint: "#b290ff",
                icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M12 3v18M4 8h16M7 16h10" /><circle cx="9" cy="8" r="2" fill="currentColor" /><circle cx="15" cy="16" r="2" fill="currentColor" /></svg>,
                onClick: () => setPage("studio"),
              },
              {
                id: "spotlight",
                label: "Spotlight (⌘K)",
                background: "linear-gradient(145deg,#ffd659,#f79e00)",
                darkTint: "#ffd659",
                icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="6.5" /><path d="M19.5 19.5l-3.5-3.5" /></svg>,
                onClick: () => setCmdOpen(true),
              },
            ]}
          />
        </div>

        <Dialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          title="Liquid Glass 模态对话框"
          description="基于零依赖 Portal、Esc 键盘关闭与焦点自动恢复构建，具备完整的 135° 菲涅尔高光棱边。"
          footer={
            <>
              <Button variant="glass" onClick={() => setDialogOpen(false)}>取消</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setDialogOpen(false);
                  toast("已确认模态操作");
                }}
              >
                确认应用
              </Button>
            </>
          }
        />

        <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} items={commands} />
      </div>
    </ContextMenu>
  );
}

export function App() {
  return (
    <LiquidGlassProvider defaultTheme="light" defaultWallpaper="tahoe">
      <ToastProvider>
        <DocsWorkspace />
      </ToastProvider>
    </LiquidGlassProvider>
  );
}
