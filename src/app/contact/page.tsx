import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ContentPage } from "@/components/layout/content-page";
import { ContactForm } from "@/components/layout/contact-form";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Questions about an order, sizing or custom team kits? Get in touch with KITLINE.",
};

export default function ContactPage() {
  const items = [
    { icon: Phone, label: "Call us", value: siteConfig.contact.phone },
    { icon: Mail, label: "Email", value: siteConfig.contact.email },
    { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
    { icon: MapPin, label: "Studio", value: siteConfig.contact.address },
  ];
  return (
    <ContentPage title="Contact us" intro="We're here to help with orders, sizing and custom team kits.">
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, label, value }) => (
          <li key={label} className="bg-surface flex items-start gap-3 rounded-lg p-4">
            <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="text-muted text-sm">{label}</p>
              <p className="font-medium">{value}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-muted">
        Looking for a quick answer? Check our{" "}
        <Link href="/faq" className="text-ink font-medium underline underline-offset-4">
          FAQ
        </Link>{" "}
        or{" "}
        <Link href="/track" className="text-ink font-medium underline underline-offset-4">
          track your order
        </Link>
        .
      </p>
      <section aria-labelledby="form-heading">
        <h2 id="form-heading" className="font-display mb-5 text-2xl font-bold">
          Send us a message
        </h2>
        <ContactForm />
      </section>
    </ContentPage>
  );
}
