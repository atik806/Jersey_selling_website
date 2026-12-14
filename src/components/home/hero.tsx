import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import heroImage from "../../../public/hero-tunnel.png";

export function Hero() {
  return (
    <section className="store-hero bg-solid relative isolate overflow-hidden text-white" aria-labelledby="hero-heading">
      <Image
        src={heroImage}
        alt=""
        preload
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/5" />
      <div className="container-page relative flex min-h-[590px] flex-col justify-center py-16 sm:min-h-[650px] lg:min-h-[690px]">
        <p className="hero-enter mb-7 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
          <span className="bg-volt h-px w-8" aria-hidden /> For the love of the game
        </p>
        <h1 id="hero-heading" className="hero-enter hero-title max-w-3xl font-extrabold uppercase" aria-label="Wear the game.">
          Wear the
          <br />
          <span className="text-volt">game.</span>
        </h1>
        <p className="hero-enter mt-6 max-w-[350px] text-base leading-relaxed text-white/80 sm:text-lg">
          From the first whistle to the final over. Find your jersey. Rep your passion. Make it yours.
        </p>
        <div className="hero-enter mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
          <Link
            href="/collections/new-arrivals"
            className="bg-volt text-solid inline-flex min-h-13 items-center justify-center gap-8 px-6 text-sm font-bold transition-colors hover:bg-white"
          >
            Shop new arrivals <ArrowUpRight className="size-5" aria-hidden />
          </Link>
          <Link
            href="/shop?custom=1"
            className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold underline-offset-8 hover:underline"
          >
            Make it yours <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-12 flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-white/65 uppercase lg:mt-16">
          <span className="bg-volt size-1.5 rounded-full" aria-hidden /> The 2026 / 27 edit <span className="mx-1 text-white/30">/</span>{" "}
          Built for every fan
        </div>
        <Link
          href="#sports-heading"
          className="absolute right-10 bottom-9 hidden items-center gap-3 text-xs font-medium tracking-widest uppercase lg:flex"
        >
          Find your game{" "}
          <span className="grid size-10 place-items-center rounded-full border border-white/30">
            <ArrowDown className="size-4" aria-hidden />
          </span>
        </Link>
      </div>
    </section>
  );
}
