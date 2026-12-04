import React, { createContext, useCallback, useContext, useState } from "react";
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

  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setEntries((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setEntries((prev) => prev.filter((item) => item.id !== id));
    }, 2400);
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
