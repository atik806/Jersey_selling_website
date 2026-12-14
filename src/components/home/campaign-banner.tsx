import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data/products";
import { ButtonLink } from "@/components/ui/button";
import { JerseyRender } from "@/components/product/jersey-render";

const RETRO = ["p13", "p02", "p17"].map((id) => PRODUCTS.find((product) => product.id === id)!);

export function CampaignBanner() {
  return (
    <section className="container-page py-6 sm:py-10" aria-labelledby="retro-heading">
      <div className="retro-campaign relative isolate grid overflow-hidden bg-[#193b30] text-white lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center gap-5 p-8 sm:p-12 lg:p-16">
          <p className="text-volt text-[10px] font-semibold tracking-[0.2em] uppercase">Archive inspired. Always in play.</p>
          <h2 id="retro-heading" className="font-display text-5xl font-extrabold tracking-tighter uppercase sm:text-6xl">
            Old school.
            <br />
            New rules.
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/80">
            Hoops, sashes and button collars from the eras that made the game — in breathable modern fabric and a relaxed vintage fit.
          </p>
          <div>
            <ButtonLink href="/collections/retro" variant="inverse" size="lg">
              Shop retro <ArrowRight className="size-5" aria-hidden />
            </ButtonLink>
          </div>
        </div>
        <div className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[460px]" aria-hidden>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,#3a6b52_0%,transparent_65%)]" />
          {RETRO.map((product, index) => (
            <div
              key={product.id}
              className="absolute top-1/2 w-[46%] max-w-[300px] drop-shadow-2xl"
              style={{
                left: `${8 + index * 24}%`,
                transform: `translateY(-${50 + (index === 1 ? 6 : 0)}%) rotate(${(index - 1) * 8}deg)`,
                zIndex: index === 1 ? 2 : 1,
              }}
            >
              <JerseyRender
                design={product.design}
                sport={product.sport}
                title={product.name}
                wordmark={product.name.split(" ")[0]}
                crestLabel="HC"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
