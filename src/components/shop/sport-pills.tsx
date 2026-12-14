import Link from "next/link";
import { cn } from "@/lib/cn";
import { SPORT_INFO } from "@/lib/data/catalog";
import { SPORTS, type Sport } from "@/lib/types";

/** Quick sport switcher above listings. Plain links, so it works before hydration. */
export function SportPills({ active }: { active?: Sport }) {
  const items = [
    { label: "All", href: "/shop", current: !active },
    ...SPORTS.map((sport) => ({ label: sport, href: `/shop/${SPORT_INFO[sport].slug}`, current: active === sport })),
  ];
  return (
    <nav aria-label="Sports" className="mb-6">
      <ul className="-mx-4 flex scrollbar-none gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center rounded-full border px-4 text-[15px] font-medium transition-colors",
                item.current ? "border-ink bg-solid text-white" : "border-line-strong hover:border-ink",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
