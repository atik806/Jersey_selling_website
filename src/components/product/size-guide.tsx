"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { HOW_TO_MEASURE, SIZE_CHARTS, toInches } from "@/lib/size-guide";

export function SizeGuideTable({ chart, highlight }: { chart: keyof typeof SIZE_CHARTS; highlight?: string }) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const data = SIZE_CHARTS[chart];
  const format = (cm: number) => (unit === "cm" ? cm : toInches(cm));
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">{data.label}</p>
        <div className="bg-surface inline-flex rounded-full p-1" role="group" aria-label="Measurement unit">
          {(["cm", "in"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={unit === value}
              onClick={() => setUnit(value)}
              className={cn("h-9 rounded-full px-4 text-sm font-semibold", unit === value ? "shadow-card bg-canvas" : "text-muted")}
            >
              {value === "cm" ? "Centimetres" : "Inches"}
            </button>
          ))}
        </div>
      </div>
      <div className="border-line overflow-x-auto rounded-md border">
        <table className="w-full min-w-[420px] text-left text-[15px]">
          <caption className="sr-only">Garment measurements in {unit === "cm" ? "centimetres" : "inches"}</caption>
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Size
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Chest
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Length
              </th>
            </tr>
          </thead>
          <tbody className="divide-line divide-y">
            {data.rows.map((row) => (
              <tr key={row.size} className={cn(highlight === row.size && "bg-brand-soft")}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  {row.size}
                  {highlight === row.size && <span className="text-brand ml-2 text-xs font-medium">Selected</span>}
                </th>
                <td className="px-4 py-3 tabular-nums">{format(row.chest)}</td>
                <td className="px-4 py-3 tabular-nums">{format(row.length)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function HowToMeasure() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {HOW_TO_MEASURE.map((item, index) => (
        <div key={item.title} className="bg-surface rounded-md p-4">
          <p className="flex items-center gap-2 font-semibold">
            <span className="bg-solid grid size-6 place-items-center rounded-full text-xs text-white">{index + 1}</span>
            {item.title}
          </p>
          <p className="text-ink-soft mt-2 text-sm">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
