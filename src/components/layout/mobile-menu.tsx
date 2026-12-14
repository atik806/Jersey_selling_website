"use client";

import Link from "next/link";
import { ChevronRight, Heart, Package, UserRound } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import { COLLECTION_LINKS, HELP_LINKS, SHOP_BY_LINKS, SPORT_LINKS } from "@/components/layout/nav-data";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange} side="left" title="Menu" bare>
      <div className="border-line flex items-center justify-between border-b px-5 py-3">
        <Logo />
        <div className="-mr-2 flex items-center">
          <ThemeToggle />
          <button type="button" onClick={close} className="hover:bg-surface grid size-11 place-items-center rounded-full" aria-label="Close menu">
            <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden>
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav aria-label="Mobile" className="px-5 pb-10">
        <MenuSection title="Shop by sport" open>
          {SPORT_LINKS.map((link) => (
            <MenuLink key={link.href} href={link.href} onClick={close}>
              {link.label}
            </MenuLink>
          ))}
        </MenuSection>
        <MenuSection title="Collections">
          {COLLECTION_LINKS.map((link) => (
            <MenuLink key={link.href} href={link.href} onClick={close}>
              {link.label}
            </MenuLink>
          ))}
        </MenuSection>
        <MenuSection title="Shop by">
          {SHOP_BY_LINKS.map((link) => (
            <MenuLink key={link.href} href={link.href} onClick={close}>
              {link.label}
            </MenuLink>
          ))}
        </MenuSection>
        <MenuSection title="Help">
          {HELP_LINKS.map((link) => (
            <MenuLink key={link.href} href={link.href} onClick={close}>
              {link.label}
            </MenuLink>
          ))}
        </MenuSection>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            { href: "/account", label: "Account", icon: UserRound },
            { href: "/wishlist", label: "Wishlist", icon: Heart },
            { href: "/track", label: "Track order", icon: Package },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="bg-surface hover:bg-surface-2 flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-md text-sm font-medium"
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </Sheet>
  );
}

function MenuSection({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="group border-line border-b" open={open}>
      <summary className="font-display flex min-h-14 list-none items-center justify-between text-lg font-bold">
        {title}
        <ChevronRight className="size-5 transition-transform group-open:rotate-90" aria-hidden />
      </summary>
      <ul className="pb-3">{children}</ul>
    </details>
  );
}

function MenuLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} onClick={onClick} className="text-ink-soft hover:text-ink flex min-h-11 items-center text-[16px]">
        {children}
      </Link>
    </li>
  );
}
