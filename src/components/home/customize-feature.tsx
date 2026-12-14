import { ArrowRight, Palette, Shirt, Type } from "lucide-react";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";
import { PRODUCTS } from "@/lib/data/products";
import { ButtonLink } from "@/components/ui/button";
import { ProductArt } from "@/components/product/product-art";

const SHOWCASE = PRODUCTS.find((product) => product.id === "p09")!;

const STEPS = [
  { icon: Shirt, title: "Pick your jersey", text: "Choose any jersey marked Customizable." },
  { icon: Type, title: "Add name and number", text: `Up to ${commerceConfig.customization.nameMaxLength} letters and a number from 0–99.` },
  { icon: Palette, title: "Preview it live", text: "Check your lettering on the jersey before you add it to your bag." },
];

export function CustomizeFeature() {
  return (
    <section className="container-page py-14 sm:py-20" aria-labelledby="custom-heading">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="border-line relative grid aspect-[5/4] grid-cols-2 overflow-hidden border">
          <ProductArt product={SHOWCASE} view="back" customization={{ name: "Mushfiq", number: "15" }} artClassName="p-[8%]" />
          <ProductArt product={SHOWCASE} view="front" artClassName="p-[8%]" />
        </div>
        <div>
          <p className="text-muted mb-3 text-[10px] font-semibold tracking-[0.17em] uppercase">One of a kind. Just like you.</p>
          <h2 id="custom-heading" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Your name.
            <br />
            Your number.
            <br />
            <span className="text-brand">Your jersey.</span>
          </h2>
          <p className="text-muted mt-3 text-[17px]">
            Personalise most jerseys for {formatPrice(commerceConfig.customization.price)} with heat-pressed lettering that survives the
            wash.
          </p>
          <ol className="mt-8 space-y-5">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="flex gap-4">
                <span className="bg-brand-soft text-brand grid size-11 shrink-0 place-items-center rounded-full">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">
                    <span className="sr-only">Step {index + 1}: </span>
                    {title}
                  </p>
                  <p className="text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink href="/shop?custom=1" size="lg" className="mt-8">
            Start customizing <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
