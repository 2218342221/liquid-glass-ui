import React, { useEffect, useMemo, useState } from "react";
import { Popover } from "./Popover";
import { Button } from "./Button";

export interface DatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  label?: React.ReactNode;
}

const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function DatePicker({ value, onChange, label }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(value.getFullYear());
  const [viewMonth, setViewMonth] = useState(value.getMonth());

  useEffect(() => {
    setViewYear(value.getFullYear());
    setViewMonth(value.getMonth());
  }, [value]);

  const today = useMemo(() => new Date(), []);

  const cells = useMemo(() => {
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const arr: Array<number | null> = [];
    for (let i = 0; i < firstDow; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(d);
    return arr;
  }, [viewYear, viewMonth]);

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", gap: 6 }}>
      {label !== undefined && <span className="lg-field-label">{label}</span>}
      <Popover
        open={open}
        onOpenChange={setOpen}
        align="start"
        trigger={
          <Button variant="glass">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <rect x="3" y="5" width="18" height="16" rx="3" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <span className="lg-tabular">{formatDate(value)}</span>
          </Button>
        }
      >
        <div className="lg-datepicker-panel">
          <div className="lg-cal-head">
            <Button variant="ghost" size="sm" iconOnly aria-label="Previous month" onClick={() => shiftMonth(-1)}>‹</Button>
            <span>{monthLabel}</span>
            <Button variant="ghost" size="sm" iconOnly aria-label="Next month" onClick={() => shiftMonth(1)}>›</Button>
          </div>
          <div className="lg-cal-grid">
            {DOW.map((d) => (
              <span key={d} className="lg-cal-dow">{d}</span>
            ))}
            {cells.map((day, i) => {
              if (day === null) return <span key={`e-${i}`} />;
              const isSelected =
                value.getFullYear() === viewYear && value.getMonth() === viewMonth && value.getDate() === day;
              const isToday =
                today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === day;
              return (
                <button
                  key={day}
                  type="button"
                  className="lg-cal-day"
                  data-selected={isSelected ? "true" : "false"}
                  data-today={isToday ? "true" : "false"}
                  onClick={() => {
                    onChange(new Date(viewYear, viewMonth, day));
                    setOpen(false);
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <Button
              size="sm"
              variant="tinted"
              onClick={() => {
                const now = new Date();
                onChange(now);
                setOpen(false);
              }}
            >
              Today
            </Button>
          </div>
        </div>
      </Popover>
    </div>
  );
}
