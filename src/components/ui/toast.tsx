"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CloseIcon } from "@/components/ui/sheet";

type Toast = {
  id: number;
  message: ReactNode;
  tone?: "default" | "success" | "error";
  action?: { label: string; onClick: () => void };
};

type ToastContextValue = { toast: (toast: Omit<Toast, "id">) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)), []);

  const toast = useCallback(
    (input: Omit<Toast, "id">) => {
      const id = nextId.current++;
      setToasts((current) => [...current.slice(-2), { ...input, id }]);
      window.setTimeout(() => dismiss(id), input.action ? 6000 : 4000);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex flex-col items-center gap-2 p-4 sm:items-end sm:p-6"
        role="status"
        aria-live="polite"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={cn(
              "animate-pop-in shadow-pop pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-md px-4 py-3 text-[15px] text-white",
              item.tone === "error" ? "bg-error-solid" : "bg-solid",
            )}
          >
            {item.tone === "success" && (
              <svg viewBox="0 0 20 20" className="text-volt size-5 shrink-0" fill="none" aria-hidden="true">
                <path d="m5 10.5 3 3 7-7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <div className="min-w-0 flex-1">{item.message}</div>
            {item.action && (
              <button
                type="button"
                className="text-volt rounded-sm px-2 py-1 text-sm font-semibold underline-offset-4 hover:underline"
                onClick={() => {
                  item.action?.onClick();
                  dismiss(item.id);
                }}
              >
                {item.action.label}
              </button>
            )}
            <button
              type="button"
              className="-mr-1 grid size-8 place-items-center rounded-full hover:bg-white/10"
              aria-label="Dismiss"
              onClick={() => dismiss(item.id)}
            >
              <CloseIcon className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context.toast;
}
