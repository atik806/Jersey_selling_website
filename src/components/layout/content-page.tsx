import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export function ContentPage({ title, intro, children, updated }: { title: string; intro?: string; children: ReactNode; updated?: string }) {
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {intro && <p className="text-muted mt-4 text-lg">{intro}</p>}
        {updated && <p className="text-muted mt-2 text-sm">Last updated {updated}</p>}
        <div className="mt-10 space-y-10">{children}</div>
      </div>
    </div>
  );
}

export function ProseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display mb-3 text-2xl font-bold">{title}</h2>
      <div className="text-ink-soft [&_a]:text-ink space-y-3 text-[16px] leading-relaxed [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
