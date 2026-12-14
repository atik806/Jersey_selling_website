import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Logo } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { PaymentBadges } from "@/components/layout/payment-badges";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/layout/social-icons";
import { HELP_LINKS, SPORT_LINKS } from "@/components/layout/nav-data";

const COMPANY_LINKS = [
  { label: "About us", href: "/about" },
  { label: "New arrivals", href: "/collections/new-arrivals" },
  { label: "Retro collection", href: "/collections/retro" },
  { label: "Custom jerseys", href: "/shop?custom=1" },
  { label: "Wishlist", href: "/wishlist" },
];

export function SiteFooter() {
  return (
    <footer className="bg-solid mt-auto text-white">
      <div className="container-page border-b border-white/10 py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Get first dibs on new drops</h2>
            <p className="mt-2 max-w-md text-white/75">Release dates, restocks and members-only offers. No spam — unsubscribe anytime.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 space-y-5 lg:col-span-1">
          <Logo inverse />
          <p className="max-w-xs text-[15px] text-white/75">{siteConfig.description}</p>
          <ul className="space-y-2 text-[15px] text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4.5 shrink-0" aria-hidden /> {siteConfig.contact.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4.5 shrink-0" aria-hidden /> {siteConfig.contact.phone}
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4.5 shrink-0" aria-hidden />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
          <ul className="flex gap-2" aria-label="Social media">
            {[
              { href: siteConfig.social.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: siteConfig.social.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: siteConfig.social.youtube, label: "YouTube", Icon: YoutubeIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FooterColumn title="Shop" links={SPORT_LINKS.map(({ label, href }) => ({ label: `${label} jerseys`, href }))} />
        <FooterColumn title="Help" links={HELP_LINKS} />
        <FooterColumn title="Company" links={COMPANY_LINKS} />
      </div>

      <div className="container-page flex flex-col gap-5 border-t border-white/10 py-6 lg:flex-row lg:items-center lg:justify-between">
        <PaymentBadges />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
          <span>© 2026 {siteConfig.name}. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-white hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white hover:underline">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 font-sans text-sm font-semibold tracking-wider text-white/60 uppercase">{title}</h3>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-9 items-center text-[15px] text-white/85 hover:text-white hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
