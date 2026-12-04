import React, { useState } from "react";

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: ReadonlyArray<AccordionItem>;
  multiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

export function Accordion({ items, multiple = false, defaultOpenIds = [], className }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return multiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={className ? `lg-accordion ${className}` : "lg-accordion"}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="lg-accordion-item" data-open={isOpen ? "true" : "false"}>
            <button
              type="button"
              aria-expanded={isOpen}
              className="lg-accordion-trigger"
              onClick={() => toggle(item.id)}
            >
              <span>{item.title}</span>
              <svg className="lg-accordion-chevron" viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                <path d="M4.5 6.5L8 10l3.5-3.5" />
              </svg>
            </button>
            {isOpen && <div className="lg-accordion-panel">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
