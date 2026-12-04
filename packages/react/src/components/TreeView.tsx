import React, { useState } from "react";

export interface TreeNode {
  id: string;
  label: string;
  badge?: string;
  children?: ReadonlyArray<TreeNode>;
}

export interface TreeViewProps {
  nodes: ReadonlyArray<TreeNode>;
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpandedIds?: string[];
  ariaLabel?: string;
  className?: string;
}

export function TreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpandedIds = [],
  ariaLabel = "File tree",
  className,
}: TreeViewProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpandedIds));

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNodes = (list: ReadonlyArray<TreeNode>, depth: number): React.ReactNode =>
    list.map((node) => {
      const hasKids = Boolean(node.children?.length);
      const isOpen = expanded.has(node.id);
      const isSel = node.id === selectedId;

      return (
        <div key={node.id} role="treeitem" aria-expanded={hasKids ? isOpen : undefined} aria-selected={isSel}>
          <button
            type="button"
            className="lg-tree-row"
            aria-selected={isSel}
            style={{ paddingLeft: 10 + depth * 18 }}
            onClick={() => {
              if (hasKids) toggle(node.id);
              onSelect?.(node.id);
            }}
          >
            <span style={{ width: 14, display: "inline-grid", placeItems: "center", opacity: hasKids ? 0.72 : 0 }}>
              <svg
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.16s ease" }}
              >
                <path d="M4 2.5L8 6 4 9.5" />
              </svg>
            </span>
            <span style={{ color: hasKids ? "var(--lg-accent)" : "var(--lg-text-secondary)", display: "inline-grid" }}>
              {hasKids ? (
                <svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor" opacity="0.88">
                  <path d="M2.5 5.5A2 2 0 0 1 4.5 3.5h3.4l1.6 1.8h6a2 2 0 0 1 2 2v7.2a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-9z" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 3.5h6.5L15 7v9.5a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 4 16.5v-11.5A1.5 1.5 0 0 1 5 3.5z" />
                </svg>
              )}
            </span>
            <span style={{ flex: 1 }}>{node.label}</span>
            {node.badge && <span className="lg-badge">{node.badge}</span>}
          </button>
          {hasKids && isOpen && <div role="group">{renderNodes(node.children!, depth + 1)}</div>}
        </div>
      );
    });

  return (
    <div role="tree" aria-label={ariaLabel} className={className ? `lg-tree ${className}` : "lg-tree"}>
      {renderNodes(nodes, 0)}
    </div>
  );
}
