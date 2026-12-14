import Link from "next/link";
import { PRODUCTS } from "@/lib/data/products";
import { cn } from "@/lib/cn";
import { InstagramIcon } from "@/components/layout/social-icons";
import { JerseyRender } from "@/components/product/jersey-render";
import { siteConfig } from "@/lib/config";

const POSTS = [
  { id: "p02", handle: "@retro.rafi", rotate: -6, tone: "#c9b88f", view: "front" as const },
  { id: "p14", handle: "@courtside.dhk", rotate: 4, tone: "#30302c", view: "back" as const, name: "Nayeem", number: "8" },
  { id: "p09", handle: "@tigers.fan", rotate: -3, tone: "#1f5b3a", view: "front" as const },
  { id: "p24", handle: "@clutch.mode", rotate: 6, tone: "#2c2550", view: "back" as const, name: "Zeus", number: "1" },
  { id: "p21", handle: "@icebox", rotate: -5, tone: "#9fb3c8", view: "front" as const },
  { id: "p05", handle: "@goldenera", rotate: 3, tone: "#b88f2a", view: "front" as const },
];

/** Demo community gallery: jerseys "flat-laid" on coloured backgrounds. */
export function CommunityGallery() {
  return (
    <section className="container-page py-14 sm:py-20" aria-labelledby="gallery-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <p className="text-brand mb-2 text-sm font-semibold">#WearTheGame</p>
          <h2 id="gallery-heading" className="font-display text-3xl font-bold sm:text-4xl">
            From the stands
          </h2>
        </div>
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
        >
          <InstagramIcon /> Follow us
        </a>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {POSTS.map((post) => {
          const product = PRODUCTS.find((item) => item.id === post.id)!;
          return (
            <li key={post.handle}>
              <Link
                href={`/product/${product.slug}`}
                className="group relative block aspect-square overflow-hidden rounded-lg"
                style={{ background: post.tone }}
              >
                <div
                  className={cn("absolute inset-[10%] transition-transform duration-500 group-hover:scale-105")}
                  style={{ rotate: `${post.rotate}deg` }}
                >
                  <JerseyRender
                    design={product.design}
                    sport={product.sport}
                    view={post.view}
                    customization={post.name ? { name: post.name, number: post.number } : undefined}
                    title={`${product.name} shared by ${post.handle}`}
                    wordmark={product.name.split(/[\s']/)[0]}
                  />
                </div>
                <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  {post.handle}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
