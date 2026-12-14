"use client";

import { useId } from "react";
import { Info, PenLine } from "lucide-react";
import { cn } from "@/lib/cn";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";
import { LETTERING_STYLES, type Customization, type LetteringStyle } from "@/lib/types";

const { customization: rules } = commerceConfig;

const STYLE_META: Record<LetteringStyle, { label: string; font: string }> = {
  block: { label: "Block", font: "var(--font-archivo), 'Arial Black', sans-serif" },
  classic: { label: "Classic", font: "Georgia, 'Times New Roman', serif" },
  modern: { label: "Modern", font: "var(--font-inter), Arial, sans-serif" },
};

export type CustomizerErrors = { name?: string; number?: string };

/** Client-side rules mirrored from customizationSchema, giving instant feedback while typing. */
export function validateCustomization(value: Customization): CustomizerErrors {
  const errors: CustomizerErrors = {};
  const name = value.name ?? "";
  if (name.length > rules.nameMaxLength) errors.name = `Use ${rules.nameMaxLength} characters or fewer.`;
  else if (!rules.namePattern.test(name)) errors.name = "Use letters, spaces, dots, apostrophes or hyphens only.";
  const number = value.number ?? "";
  if (number && !/^\d{1,2}$/.test(number)) errors.number = `Use a number from ${rules.numberMin} to ${rules.numberMax}.`;
  return errors;
}

export function Customizer({
  enabled,
  onEnabledChange,
  value,
  onChange,
  errors,
  onFocusField,
}: {
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
  value: Customization;
  onChange: (value: Customization) => void;
  errors: CustomizerErrors;
  /** Called when a lettering field gets focus, so the preview can flip to the back. */
  onFocusField: () => void;
}) {
  const id = useId();
  const name = value.name ?? "";

  return (
    <div className={cn("rounded-lg border transition-colors", enabled ? "border-ink" : "border-line-strong")}>
      <label className="flex cursor-pointer items-center gap-4 p-4">
        <span className="bg-brand-soft text-brand grid size-10 shrink-0 place-items-center rounded-full">
          <PenLine className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">Add name & number</span>
          <span className="text-muted block text-sm">
            +{formatPrice(rules.price)} · ships in {rules.productionDays} extra days
          </span>
        </span>
        {/* Switch */}
        <input
          type="checkbox"
          role="switch"
          className="peer sr-only"
          checked={enabled}
          onChange={(event) => onEnabledChange(event.target.checked)}
        />
        <span
          aria-hidden
          className="bg-line-strong peer-checked:bg-solid peer-focus-visible:outline-brand relative h-7 w-12 shrink-0 rounded-full transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
        />
      </label>

      {enabled && (
        <div className="border-line space-y-5 border-t p-4">
          <div className="grid grid-cols-[1fr_96px] gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between">
                <label htmlFor={`${id}-name`} className="text-sm font-medium">
                  Name
                </label>
                <span
                  className={cn("text-xs tabular-nums", name.length > rules.nameMaxLength ? "text-error" : "text-muted")}
                  aria-live="polite"
                >
                  {name.length}/{rules.nameMaxLength}
                </span>
              </div>
              <input
                id={`${id}-name`}
                value={name}
                maxLength={rules.nameMaxLength + 4}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder="e.g. SHAKIB"
                onFocus={onFocusField}
                onChange={(event) => onChange({ ...value, name: event.target.value.toUpperCase() })}
                aria-invalid={Boolean(errors.name) || undefined}
                aria-describedby={errors.name ? `${id}-name-error` : undefined}
                className={cn(
                  "focus:border-ink h-12 rounded-md border px-3.5 font-semibold tracking-wider uppercase outline-none placeholder:font-normal placeholder:tracking-normal placeholder:normal-case",
                  errors.name ? "border-error" : "border-line-strong",
                )}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-number`} className="text-sm font-medium">
                Number
              </label>
              <input
                id={`${id}-number`}
                value={value.number ?? ""}
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                autoComplete="off"
                placeholder="0–99"
                onFocus={onFocusField}
                onChange={(event) => onChange({ ...value, number: event.target.value.replace(/\D/g, "").slice(0, 2) })}
                aria-invalid={Boolean(errors.number) || undefined}
                aria-describedby={errors.number ? `${id}-number-error` : undefined}
                className={cn(
                  "focus:border-ink h-12 rounded-md border px-3.5 text-center font-semibold tabular-nums outline-none placeholder:font-normal",
                  errors.number ? "border-error" : "border-line-strong",
                )}
              />
            </div>
          </div>
          {(errors.name || errors.number) && (
            <div className="text-error space-y-1 text-[13px] font-medium">
              {errors.name && <p id={`${id}-name-error`}>{errors.name}</p>}
              {errors.number && <p id={`${id}-number-error`}>{errors.number}</p>}
            </div>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-medium">Lettering style</legend>
            <div className="grid grid-cols-3 gap-2">
              {LETTERING_STYLES.map((style) => {
                const active = (value.style ?? "block") === style;
                return (
                  <label
                    key={style}
                    className={cn(
                      "has-[:focus-visible]:outline-brand flex cursor-pointer flex-col items-center gap-0.5 rounded-md border py-2.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                      active ? "border-ink bg-solid text-white" : "border-line-strong hover:border-ink",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${id}-style`}
                      value={style}
                      checked={active}
                      onChange={() => {
                        onFocusField();
                        onChange({ ...value, style });
                      }}
                      className="sr-only"
                    />
                    <span
                      className="text-xl leading-none font-bold"
                      style={{ fontFamily: STYLE_META[style].font, fontStyle: style === "modern" ? "italic" : undefined }}
                      aria-hidden
                    >
                      10
                    </span>
                    <span className="text-xs font-medium">{STYLE_META[style].label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <p className="bg-surface text-ink-soft flex gap-2 rounded-md p-3 text-[13px]">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Personalised jerseys are made to order and can&apos;t be returned unless faulty. Please check spelling before adding to your
            bag.
          </p>
        </div>
      )}
    </div>
  );
}
