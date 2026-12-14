import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/data/products";
import { SPORTS } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Checkbox, InputField, Radio, SelectField } from "@/components/ui/field";
import { Price } from "@/components/ui/price";
import { RatingSummary, Stars } from "@/components/ui/rating";
import { AccordionItem } from "@/components/ui/accordion";
import { ProductCard } from "@/components/product/product-card";
import { ProductArt } from "@/components/product/product-art";

export const metadata: Metadata = { title: "Style guide", robots: { index: false, follow: false } };

const COLORS = [
  ["ink", "#0f1115"],
  ["ink-soft", "#2a2e35"],
  ["muted", "#555b66"],
  ["subtle", "#8b919b"],
  ["line", "#e6e6e1"],
  ["line-strong", "#cfd0ca"],
  ["surface", "#f5f5f2"],
  ["brand", "#0a6b3d"],
  ["brand-soft", "#e5f1ea"],
  ["volt", "#d6f250"],
  ["sale", "#c41230"],
  ["success", "#157a3c"],
  ["warning", "#a14a06"],
  ["info", "#1d4ed8"],
  ["error", "#b3261e"],
] as const;

export default function StyleguidePage() {
  return (
    <div className="container-page space-y-16 py-12">
      <header>
        <p className="text-brand text-sm font-semibold">Design system</p>
        <h1 className="font-display text-5xl font-extrabold">Style guide</h1>
        <p className="text-muted mt-3 max-w-2xl">
          Tokens live in <code className="bg-surface rounded-xs px-1.5">src/app/globals.css</code> (@theme). Components live in{" "}
          <code className="bg-surface rounded-xs px-1.5">src/components/ui</code>.
        </p>
      </header>

      <Section title="Colour">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {COLORS.map(([name, hex]) => (
            <li key={name} className="border-line overflow-hidden rounded-md border">
              <div className="h-16" style={{ background: hex }} />
              <div className="p-2 text-sm">
                <p className="font-semibold">{name}</p>
                <p className="text-muted">{hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography">
        <div className="space-y-3">
          <p className="font-display text-6xl font-extrabold">Display 60 — Archivo 800</p>
          <p className="font-display text-4xl font-bold">Heading 36 — Archivo 700</p>
          <p className="font-display text-2xl font-bold">Heading 24</p>
          <p className="text-lg">Body large 18 — Inter</p>
          <p>Body 16 — the default for all reading text.</p>
          <p className="text-muted text-sm">Small 14 — secondary information</p>
          <p className="text-muted text-[13px]">Caption 13 — the minimum text size</p>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="brand">Brand</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button loading loadingText="Loading…">
            Loading
          </Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <ButtonLink href="/shop">Link button</ButtonLink>
        </div>
      </Section>

      <Section title="Badges, price & rating">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="new">New</Badge>
          <Badge tone="sale">−15%</Badge>
          <Badge>Customizable</Badge>
          <Badge tone="dark">Sold out</Badge>
          <Badge tone="warning">Low stock</Badge>
          <Badge tone="success">In stock</Badge>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-8">
          <Price price={2890} />
          <Price price={2790} compareAt={3290} showDiscount />
          <Price price={2790} compareAt={3290} size="lg" showDiscount />
          <Stars rating={4.6} size="md" />
          <RatingSummary rating={4.8} count={241} />
        </div>
      </Section>

      <Section title="Form controls">
        <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
          <InputField label="Email" placeholder="you@example.com" hint="Helper text sits under the field." />
          <InputField label="Mobile number" defaultValue="0171" error="Enter a valid Bangladeshi mobile number." />
          <SelectField label="Division" defaultValue="">
            <option value="">Choose division</option>
            <option>Dhaka</option>
          </SelectField>
          <InputField label="Disabled" disabled defaultValue="Read only" />
          <Checkbox label="Remember me" defaultChecked />
          <Radio name="sg" label="Cash on delivery" description="Pay when it arrives." defaultChecked />
        </div>
      </Section>

      <Section title="Accordion">
        <div className="border-line max-w-2xl border-t">
          <AccordionItem title="Product details" defaultOpen>
            Native details/summary — works without JavaScript.
          </AccordionItem>
          <AccordionItem title="Material & care">Machine wash cold.</AccordionItem>
        </div>
      </Section>

      <Section title="Jersey silhouettes">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {SPORTS.map((sport) => {
            const product = PRODUCTS.find((item) => item.sport === sport)!;
            return (
              <li key={sport}>
                <ProductArt product={product} className="aspect-square rounded-md" artClassName="p-3" />
                <p className="mt-2 text-sm font-semibold">{sport}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Product card">
        <div className="grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-3">
          {PRODUCTS.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="border-line font-display mb-5 border-b pb-3 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
