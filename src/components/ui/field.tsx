import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const CONTROL =
  "bg-canvas w-full rounded-md border px-3.5 text-[16px] text-ink transition-colors placeholder:text-subtle " +
  "hover:border-ink-soft focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand " +
  "disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted";

type FieldShellProps = {
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  className?: string;
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
};

/** Label + control + hint/error, with aria wiring handled for you. */
export function Field({ label, error, hint, optional, className, children }: FieldShellProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
        {optional && <span className="text-muted font-normal"> (optional)</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && !error && (
        <p id={hintId} className="text-muted text-[13px]">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-error flex items-start gap-1.5 text-[13px] font-medium">
          <svg viewBox="0 0 16 16" className="mt-0.5 size-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6.5h1.5v1.5h-1.5V11Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

type InputFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  containerClassName?: string;
};

export function InputField({ label, error, hint, optional, containerClassName, className, ...props }: InputFieldProps) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} className={containerClassName}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(CONTROL, "h-12", invalid ? "border-error" : "border-line-strong", className)}
          {...props}
        />
      )}
    </Field>
  );
}

type SelectFieldProps = Omit<ComponentProps<"select">, "id"> & {
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  containerClassName?: string;
};

export function SelectField({ label, error, hint, optional, containerClassName, className, children, ...props }: SelectFieldProps) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} className={containerClassName}>
      {({ id, describedBy, invalid }) => (
        <div className="relative">
          <select
            id={id}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={cn(CONTROL, "h-12 appearance-none pr-10", invalid ? "border-error" : "border-line-strong", className)}
            {...props}
          >
            {children}
          </select>
          <ChevronDown className="text-muted pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2" />
        </div>
      )}
    </Field>
  );
}

type TextareaFieldProps = Omit<ComponentProps<"textarea">, "id"> & {
  label: ReactNode;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  containerClassName?: string;
};

export function TextareaField({ label, error, hint, optional, containerClassName, className, ...props }: TextareaFieldProps) {
  return (
    <Field label={label} error={error} hint={hint} optional={optional} className={containerClassName}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(CONTROL, "min-h-28 py-3", invalid ? "border-error" : "border-line-strong", className)}
          {...props}
        />
      )}
    </Field>
  );
}

export function Checkbox({ label, className, ...props }: Omit<ComponentProps<"input">, "type"> & { label: ReactNode }) {
  return (
    <label className={cn("group text-ink flex min-h-9 cursor-pointer items-center gap-3 text-[15px]", className)}>
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input
          type="checkbox"
          className="peer border-line-strong bg-canvas checked:border-ink checked:bg-solid group-hover:border-ink size-5 cursor-pointer appearance-none rounded-xs border transition-colors"
          {...props}
        />
        <svg
          viewBox="0 0 16 16"
          className="pointer-events-none absolute size-3.5 text-white opacity-0 peer-checked:opacity-100"
          aria-hidden="true"
        >
          <path
            d="M3.5 8.5 6.5 11.5 12.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{label}</span>
    </label>
  );
}

export function Radio({
  label,
  description,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { label: ReactNode; description?: ReactNode }) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3", className)}>
      <input
        type="radio"
        className="border-line-strong bg-canvas checked:border-ink mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-full border transition-all checked:border-[6px]"
        {...props}
      />
      <span className="flex flex-col">
        <span className="text-ink text-[15px] font-medium">{label}</span>
        {description && <span className="text-muted text-sm">{description}</span>}
      </span>
    </label>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
