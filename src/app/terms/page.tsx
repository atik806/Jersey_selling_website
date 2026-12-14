import type { Metadata } from "next";
import { ContentPage, ProseSection } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms of service"
      intro="Template terms for this demo store — have them reviewed before launch."
      updated="18 October 2026"
    >
      <ProseSection title="Orders">
        <p>
          An order is confirmed once we send you a confirmation. We may cancel orders affected by pricing errors or stock issues, with a
          full refund.
        </p>
      </ProseSection>
      <ProseSection title="Prices">
        <p>Prices are in Bangladeshi taka (BDT) and include VAT where applicable. Delivery fees are shown at checkout.</p>
      </ProseSection>
      <ProseSection title="Personalised items">
        <p>
          You are responsible for checking the spelling and number of personalised items before ordering. Names must not be offensive or
          infringe trademarks.
        </p>
      </ProseSection>
      <ProseSection title="Demo notice">
        <p>This website is a demonstration. Products are fictional, no payments are processed, and no orders are fulfilled.</p>
      </ProseSection>
    </ContentPage>
  );
}
