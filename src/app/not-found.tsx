import Link from "next/link";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/lib/data/products";
import { SPORT_LINKS } from "@/components/layout/nav-data";
import { JerseyRender } from "@/components/product/jersey-render";
import { ButtonLink } from "@/components/ui/button";

const KIT = PRODUCTS.find((product) => product.id === "p04")!;

export default function NotFound() {
  return (
    <div className="container-page grid items-center gap-10 py-16 md:grid-cols-[1fr_340px] md:py-24">
      <div>
        <p className="text-brand text-sm font-semibold">404 · Page not found</p>
        <h1 className="font-display mt-2 text-4xl font-extrabold sm:text-5xl">Offside! This page isn&apos;t in play.</h1>
        <p className="text-muted mt-4 max-w-lg text-[17px]">
          The link may be broken or the jersey may have sold out for good. Try searching, or jump into a sport.
        </p>
        <form action="/search" className="mt-8 flex max-w-lg gap-2" role="search">
          <label htmlFor="nf-search" className="sr-only">
            Search jerseys
          </label>
          <div className="relative flex-1">
            <Search className="text-muted pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" aria-hidden />
            <input
              id="nf-search"
              name="q"
              type="search"
              placeholder="Search jerseys"
              className="border-line-strong focus:border-ink h-12 w-full rounded-full border pr-4 pl-12 outline-none"
            />
          </div>
          <button type="submit" className="bg-action text-on-action hover:bg-action-hover h-12 rounded-full px-6 font-semibold">
            Search
          </button>
        </form>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Popular sports">
          {SPORT_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="border-line-strong hover:border-ink inline-flex h-10 items-center rounded-full border px-4 text-[15px]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" variant="link" className="mt-6">
          Back to the homepage
        </ButtonLink>
      </div>
      <div className="mx-auto w-64 rotate-6 md:w-full" aria-hidden>
        <JerseyRender design={KIT.design} sport={KIT.sport} view="back" customization={{ name: "Offside", number: "4" }} title="" />
      </div>
    </div>
  );
}
