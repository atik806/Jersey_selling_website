"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";

const MESSAGES = [
  `Free delivery on orders over ${formatPrice(commerceConfig.delivery.freeOver)}`,
  "Cash on delivery available across Bangladesh",
  `Easy ${commerceConfig.returnWindowDays}-day returns and size exchanges`,
  "Add any name and number — printed in 2 days",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % MESSAGES.length), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="bg-volt text-solid">
      <div className="container-page flex h-9 items-center justify-center gap-3 text-[11px] font-semibold tracking-wide">
        <p className="min-w-0 truncate text-center" aria-live={paused ? "polite" : "off"}>
          {MESSAGES[index]}
        </p>
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          className="text-solid/70 hover:text-solid grid size-7 shrink-0 place-items-center rounded-full hover:bg-black/10"
          aria-label={paused ? "Resume announcements" : "Pause announcements"}
        >
          {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
