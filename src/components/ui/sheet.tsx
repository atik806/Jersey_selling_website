"use client";

import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Side = "right" | "left" | "bottom" | "center";

const PANEL: Record<Side, string> = {
  right:
    "inset-y-0 right-0 h-dvh w-full max-w-[440px] data-[state=open]:animate-slide-in-right data-[state=closed]:animate-slide-out-right",
  left: "inset-y-0 left-0 h-dvh w-[88vw] max-w-[400px] data-[state=open]:animate-slide-in-left data-[state=closed]:animate-slide-out-left",
  bottom: "inset-x-0 bottom-0 max-h-[88dvh] rounded-t-xl data-[state=open]:animate-slide-up data-[state=closed]:animate-slide-down",
  center:
    "top-1/2 left-1/2 max-h-[90dvh] w-[calc(100vw-32px)] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-lg data-[state=open]:animate-pop-in",
};

type SheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  side?: Side;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  /** Hide the visible title bar but keep the accessible title. */
  bare?: boolean;
};

/** Accessible drawer/modal: focus trap, Escape to close, focus restored on close (Radix Dialog). */
export function Sheet({ open, onOpenChange, title, description, side = "right", children, footer, className, bare }: SheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-solid/55 data-[state=open]:animate-fade-in fixed inset-0 z-[60] backdrop-blur-[2px]" />
        <Dialog.Content
          className={cn("shadow-pop bg-canvas fixed z-[61] flex flex-col focus:outline-none", PANEL[side], className)}
          aria-describedby={description ? undefined : undefined}
        >
          {bare ? (
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
          ) : (
            <div className="border-line flex items-center justify-between gap-4 border-b px-5 py-4">
              <div>
                <Dialog.Title className="font-display text-lg font-bold">{title}</Dialog.Title>
                {description && <Dialog.Description className="text-muted text-sm">{description}</Dialog.Description>}
              </div>
              <Dialog.Close className="hover:bg-surface -mr-2 grid size-11 place-items-center rounded-full" aria-label="Close">
                <CloseIcon />
              </Dialog.Close>
            </div>
          )}
          {!description && <Dialog.Description className="sr-only">{typeof title === "string" ? title : "Dialog"}</Dialog.Description>}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
          {footer && <div className="border-line bg-canvas border-t px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">{footer}</div>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function CloseIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" aria-hidden="true">
      <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export const SheetClose = Dialog.Close;
