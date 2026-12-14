import type { Sport } from "@/lib/types";

export type SizeRow = { size: string; chest: number; length: number };

/** Garment measurements in centimetres, laid flat (chest is pit-to-pit × 2). Demo values — replace with supplier specs. */
export const SIZE_CHARTS: Record<"standard" | "relaxed" | "hockey" | "kids", { label: string; rows: SizeRow[] }> = {
  standard: {
    label: "Football, cricket & esports (regular/slim fit)",
    rows: [
      { size: "XS", chest: 88, length: 66 },
      { size: "S", chest: 94, length: 69 },
      { size: "M", chest: 100, length: 72 },
      { size: "L", chest: 106, length: 74 },
      { size: "XL", chest: 112, length: 76 },
      { size: "XXL", chest: 120, length: 78 },
    ],
  },
  relaxed: {
    label: "Basketball, baseball & retro (relaxed fit)",
    rows: [
      { size: "XS", chest: 94, length: 70 },
      { size: "S", chest: 100, length: 73 },
      { size: "M", chest: 106, length: 76 },
      { size: "L", chest: 112, length: 78 },
      { size: "XL", chest: 118, length: 80 },
      { size: "XXL", chest: 126, length: 82 },
    ],
  },
  hockey: {
    label: "Hockey (oversized to fit over pads)",
    rows: [
      { size: "XS", chest: 104, length: 72 },
      { size: "S", chest: 110, length: 75 },
      { size: "M", chest: 116, length: 78 },
      { size: "L", chest: 122, length: 80 },
      { size: "XL", chest: 128, length: 82 },
      { size: "XXL", chest: 136, length: 84 },
    ],
  },
  kids: {
    label: "Kids (all sports)",
    rows: [
      { size: "6-7Y", chest: 68, length: 48 },
      { size: "8-9Y", chest: 74, length: 52 },
      { size: "10-11Y", chest: 80, length: 56 },
      { size: "12-13Y", chest: 86, length: 60 },
    ],
  },
};

export function chartFor(sport: Sport, fit: string, kids: boolean): keyof typeof SIZE_CHARTS {
  if (kids) return "kids";
  if (sport === "Hockey") return "hockey";
  if (sport === "Basketball" || sport === "Baseball" || fit === "Relaxed fit") return "relaxed";
  return "standard";
}

export const toInches = (cm: number) => Math.round((cm / 2.54) * 10) / 10;

export const HOW_TO_MEASURE = [
  { title: "Chest", text: "Measure around the fullest part of your chest, under the arms, keeping the tape level." },
  { title: "Length", text: "Measure from the highest point of the shoulder down to where you want the hem to sit." },
  { title: "Between sizes?", text: "Size up for a relaxed fit or when wearing layers underneath; size down for a closer fit." },
];
