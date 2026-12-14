function channels(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  return [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16) / 255) as [number, number, number];
}

export function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** First candidate with enough contrast against the background, else the better of white/ink. */
export function readableOn(background: string, candidates: string[], minimum = 3): string {
  const match = candidates.find((candidate) => contrastRatio(candidate, background) >= minimum);
  if (match) return match;
  return contrastRatio("#ffffff", background) >= contrastRatio("#0f1115", background) ? "#ffffff" : "#0f1115";
}

/** Outline colour for lettering: the opposite end of the lightness scale from the fill. */
export function outlineFor(fill: string): string {
  return luminance(fill) > 0.4 ? "#0f1115" : "#ffffff";
}
