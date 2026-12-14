import type { Metadata } from "next";
import Link from "next/link";
import { commerceConfig } from "@/lib/config";
import { ContentPage, ProseSection } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Returns & exchanges", description: "How to return or exchange a KITLINE jersey." };

export default function ReturnsPage() {
  const days = commerceConfig.returnWindowDays;
  return (
    <ContentPage title="Returns & exchanges" intro={`Not quite right? Return or exchange within ${days} days.`} updated="18 October 2026">
      <ProseSection title="What can be returned">
        <ul>
          <li>Unworn, unwashed items with original tags, within {days} days of delivery.</li>
          <li>Personalised jerseys only if faulty or printed incorrectly.</li>
          <li>Sale items can be exchanged for a different size.</li>
        </ul>
      </ProseSection>
      <ProseSection title="How to start a return">
        <ul>
          <li>Contact us with your order number and the item you&apos;d like to return or exchange.</li>
          <li>We&apos;ll arrange a pickup from your address.</li>
          <li>
            Refunds go back to your original payment method (bKash, Nagad or card), or as mobile banking credit for cash-on-delivery orders,
            within 5–7 working days after we receive the item.
          </li>
        </ul>
      </ProseSection>
      <ProseSection title="Size exchanges">
        <p>
          Your first size exchange is free. Check the <Link href="/size-guide">size guide</Link> to find your best fit.
        </p>
      </ProseSection>
    </ContentPage>
  );
}
