"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Expand, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Customization, Product } from "@/lib/types";
import { JerseyRender, type JerseyView } from "@/components/product/jersey-render";
import { ProductArt } from "@/components/product/product-art";
import { Sheet } from "@/components/ui/sheet";

export type GalleryView = JerseyView | "styled";
export const GALLERY_VIEWS: { id: GalleryView; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "back", label: "Back" },
  { id: "detail", label: "Detail" },
  { id: "styled", label: "Styled" },
];

const isBackView = (view: GalleryView) => view === "back";
const labelOf = (view: GalleryView) => GALLERY_VIEWS.find((item) => item.id === view)?.label;

type GalleryProps = {
  product: Product;
  view: GalleryView;
  onViewChange: (view: GalleryView) => void;
  customization?: Customization;
  /** True while the customer is personalising: shows the live-preview badge and placeholder lettering. */
  customizing: boolean;
};

export function ProductGallery({ product, view, onViewChange, customization, customizing }: GalleryProps) {
  const [lightbox, setLightbox] = useState(false);
  const index = GALLERY_VIEWS.findIndex((item) => item.id === view);
  const go = (delta: number) => onViewChange(GALLERY_VIEWS[(index + delta + GALLERY_VIEWS.length) % GALLERY_VIEWS.length].id);
  const swipe = useSwipe(
    () => go(1),
    () => go(-1),
  );

  return (
    <div className="flex min-w-0 flex-col-reverse gap-3 md:flex-row md:items-start">
      {/* Thumbnails */}
      <div role="tablist" aria-label="Product images" className="flex scrollbar-none gap-2 overflow-x-auto md:w-20 md:shrink-0 md:flex-col">
        {GALLERY_VIEWS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={view === item.id}
            aria-controls="product-stage"
            onClick={() => onViewChange(item.id)}
            className={cn(
              "relative size-18 shrink-0 overflow-hidden rounded-md ring-offset-2 transition-shadow md:size-20",
              view === item.id ? "ring-ink ring-2" : "ring-line hover:ring-ink-soft ring-1",
            )}
          >
            <Stage product={product} view={item.id} customization={customization} ghost={false} compact />
            <span className="sr-only">{item.label} view</span>
          </button>
        ))}
      </div>

      {/* Main stage */}
      <div className="relative min-w-0 flex-1">
        <div
          id="product-stage"
          role="tabpanel"
          aria-label={`${labelOf(view)} view${customizing ? ", live preview of your customization" : ""}`}
          className="relative aspect-[4/4.4] overflow-hidden rounded-xl md:aspect-[4/4.2]"
          {...swipe}
        >
          {/* Mouse shortcut to the lightbox; keyboard users use the Expand button. */}
          <div className="absolute inset-0 cursor-zoom-in" onClick={() => setLightbox(true)} aria-hidden>
            <Stage product={product} view={view} customization={customization} ghost={customizing} />
          </div>

          <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
            {customizing && (
              <span className="bg-solid shadow-card pointer-events-none inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold text-white">
                <Sparkles className="text-volt size-3.5" aria-hidden /> Live preview
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="shadow-card bg-canvas/90 hover:bg-canvas absolute top-4 right-4 grid size-11 place-items-center rounded-full backdrop-blur"
            aria-label="View full screen"
          >
            <Expand className="size-5" aria-hidden />
          </button>

          {/* Front/back flip — the key control while customizing */}
          <div
            className="shadow-card bg-canvas/95 absolute bottom-4 left-1/2 flex -translate-x-1/2 rounded-full p-1 backdrop-blur"
            role="group"
            aria-label="Show side"
          >
            {(["front", "back"] as const).map((side) => (
              <button
                key={side}
                type="button"
                aria-pressed={(side === "back") === isBackView(view)}
                onClick={() => onViewChange(side)}
                className={cn(
                  "h-9 rounded-full px-4 text-sm font-semibold capitalize transition-colors",
                  (side === "back") === isBackView(view) ? "bg-solid text-white" : "text-ink hover:bg-surface",
                )}
              >
                {side}
              </button>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-2 hidden items-center md:flex [&>*]:pointer-events-auto">
            <StageArrow direction={-1} onClick={() => go(-1)} />
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-2 hidden items-center md:flex [&>*]:pointer-events-auto">
            <StageArrow direction={1} onClick={() => go(1)} />
          </div>
        </div>
        {customizing && (
          <p className="text-muted mt-2 text-center text-[13px]">
            Preview is illustrative — final print placement and font rendering may vary slightly.
          </p>
        )}
      </div>

      <Lightbox
        open={lightbox}
        onOpenChange={setLightbox}
        product={product}
        view={view}
        onViewChange={onViewChange}
        customization={customization}
      />
    </div>
  );
}

function Stage({
  product,
  view,
  customization,
  ghost,
  compact,
}: {
  product: Product;
  view: GalleryView;
  customization?: Customization;
  ghost: boolean;
  compact?: boolean;
}) {
  if (view === "styled") {
    // Flat-lay: the jersey angled on a deeper tone of its backdrop, with a folded hanger tag.
    return (
      <div
        className="absolute inset-0 grid place-items-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.design.backdrop}, ${product.color.hex}33)` }}
      >
        <div className="w-[78%] rotate-[-8deg] drop-shadow-xl">
          <JerseyRender
            design={product.design}
            sport={product.sport}
            customization={customization}
            title={`${product.name}, styled flat-lay`}
            wordmark={product.name.split(/[\s']/)[0]}
            crestLabel={product.brand === "Heritage Club" ? "HC" : "KL"}
          />
        </div>
        {!compact && (
          <span className="shadow-card bg-canvas absolute right-[12%] bottom-[14%] rotate-6 rounded-sm px-3 py-2 text-xs font-semibold">
            {product.fit} · {product.season}
          </span>
        )}
      </div>
    );
  }
  const art = (
    <ProductArt
      product={product}
      view={view}
      customization={customization}
      ghost={ghost && view === "back"}
      className="absolute inset-0"
      artClassName={compact ? "p-1.5" : view === "detail" ? "p-0" : "p-[7%]"}
      decorative={compact}
    />
  );
  // Flipping the jersey between front and back gives the change a physical feel.
  if (!compact && (view === "front" || view === "back")) return <TurnOnChange id={view}>{() => art}</TurnOnChange>;
  return art;
}

/**
 * Plays an entrance the first time it mounts, then a turn each time `id`
 * (the side being shown) changes. Reduced-motion users get neither (globals.css).
 */
function TurnOnChange({ id, children }: { id: string; children: (entrance: boolean) => ReactNode }) {
  const [shown, setShown] = useState(id);
  const [turned, setTurned] = useState(false);
  // Derive from the prop during render (React's recommended pattern), not in an effect.
  if (id !== shown) {
    setShown(id);
    setTurned(true);
  }
  return (
    <div key={id} className={cn("absolute inset-0 flex items-end justify-center", turned && "turn-in")}>
      {children(!turned)}
    </div>
  );
}

function StageArrow({ direction, onClick }: { direction: 1 | -1; onClick: () => void }) {
  const Icon = direction === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      className="shadow-card bg-canvas/90 hover:bg-canvas grid size-11 place-items-center rounded-full"
      aria-label={direction === 1 ? "Next image" : "Previous image"}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

function Lightbox({
  open,
  onOpenChange,
  product,
  view,
  onViewChange,
  customization,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  view: GalleryView;
  onViewChange: (view: GalleryView) => void;
  customization?: Customization;
}) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const index = GALLERY_VIEWS.findIndex((item) => item.id === view);
  const go = (delta: number) => {
    setZoom(false);
    onViewChange(GALLERY_VIEWS[(index + delta + GALLERY_VIEWS.length) % GALLERY_VIEWS.length].id);
  };
  const swipe = useSwipe(
    () => go(1),
    () => go(-1),
  );

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      side="center"
      title={`${product.name} — ${labelOf(view)} view`}
      className="max-w-[min(1100px,calc(100vw-32px))]"
    >
      <div
        className="relative aspect-square max-h-[75dvh] w-full overflow-hidden"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(1);
          if (event.key === "ArrowLeft") go(-1);
        }}
        {...swipe}
      >
        <div
          className={cn("absolute inset-0", zoom ? "cursor-zoom-out" : "cursor-zoom-in")}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
            setZoom((value) => !value);
          }}
          onMouseMove={(event) => {
            if (!zoom) return;
            const rect = event.currentTarget.getBoundingClientRect();
            setOrigin(`${((event.clientX - rect.left) / rect.width) * 100}% ${((event.clientY - rect.top) / rect.height) * 100}%`);
          }}
        >
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
          >
            <Stage product={product} view={view} customization={customization} ghost={false} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setZoom((value) => !value)}
          aria-pressed={zoom}
          className="shadow-card bg-canvas/90 hover:bg-canvas absolute top-3 right-3 h-10 rounded-full px-4 text-sm font-semibold"
        >
          {zoom ? "Zoom out" : "Zoom in"}
        </button>
        <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center [&>*]:pointer-events-auto">
          <StageArrow direction={-1} onClick={() => go(-1)} />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center [&>*]:pointer-events-auto">
          <StageArrow direction={1} onClick={() => go(1)} />
        </div>
      </div>
      <div className="flex justify-center gap-2 p-4">
        {GALLERY_VIEWS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setZoom(false);
              onViewChange(item.id);
            }}
            aria-pressed={view === item.id}
            className={cn(
              "h-10 rounded-full px-4 text-sm font-semibold",
              view === item.id ? "bg-solid text-white" : "bg-surface hover:bg-surface-2",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

/** Horizontal swipe detection with pointer events (ignores mostly-vertical scrolls). */
function useSwipe(onLeft: () => void, onRight: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown: (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") start.current = { x: event.clientX, y: event.clientY };
    },
    onPointerUp: (event: React.PointerEvent) => {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const dy = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? onLeft : onRight)();
    },
  };
}
