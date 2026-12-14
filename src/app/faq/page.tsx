import type { Metadata } from "next";
import { FAQ } from "@/lib/faq";
import { ContentPage } from "@/components/layout/content-page";
import { FaqList } from "@/components/layout/faq-list";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about delivery, payment, returns, sizing and personalised jerseys.",
};

export default function FaqPage() {
  return (
    <ContentPage title="Frequently asked questions" intro="Everything you need to know about ordering from KITLINE.">
      <FaqList />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.flatMap((group) => group.items).map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </ContentPage>
  );
}
