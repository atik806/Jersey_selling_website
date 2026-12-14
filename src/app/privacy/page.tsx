import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { ContentPage, ProseSection } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy policy"
      intro="Template policy for this demo store — have it reviewed before launch."
      updated="18 October 2026"
    >
      <ProseSection title="What we collect">
        <p>
          Your name, contact details and delivery address when you order; your order history; and basic analytics about how the site is
          used.
        </p>
      </ProseSection>
      <ProseSection title="How we use it">
        <ul>
          <li>To process, deliver and support your orders.</li>
          <li>To send order updates, and marketing emails only if you sign up.</li>
          <li>To improve our products and website.</li>
        </ul>
      </ProseSection>
      <ProseSection title="Sharing">
        <p>
          We share delivery details with courier partners and payment details with payment providers only as needed to complete your order.
          We never sell your data.
        </p>
      </ProseSection>
      <ProseSection title="This demo">
        <p>
          Your bag, wishlist, orders and account details are stored only in your browser&apos;s local storage and are never sent to a
          server.
        </p>
      </ProseSection>
      <ProseSection title="Contact">
        <p>Questions about privacy? Email {siteConfig.contact.email}.</p>
      </ProseSection>
    </ContentPage>
  );
}
