import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GlassSurface } from "../primitives/GlassSurface";

interface ToastEntry {
  id: number;
  message: string;
}

interface ToastContextValue {
  toast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<ToastEntry[]>([]);
  const timersRef = useRef<Map<number, number>>(new Map());

  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setEntries((prev) => {
      // Deduplicate identical messages so rapid repeated actions never stack duplicate HUD pills
      const filtered = prev.filter((item) => item.message !== message);
      return [...filtered.slice(-1), { id, message }];
    });
    const timer = window.setTimeout(() => {
      timersRef.current.delete(id);
      setEntries((prev) => prev.filter((item) => item.id !== id));
    }, 2200);
    timersRef.current.set(id, timer);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {typeof document !== "undefined" &&
        entries.length > 0 &&
        createPortal(
          <div className="lg-toast-stack" role="status" aria-live="polite">
            {entries.map((entry) => (
              <GlassSurface key={entry.id} elevation="pill" className="lg-toast">
                {entry.message}
              </GlassSurface>
            ))}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}
