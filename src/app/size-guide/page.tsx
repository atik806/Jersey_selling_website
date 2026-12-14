import type { Metadata } from "next";
import { SIZE_CHARTS } from "@/lib/size-guide";
import { ContentPage, ProseSection } from "@/components/layout/content-page";
import { HowToMeasure, SizeGuideTable } from "@/components/product/size-guide";

export const metadata: Metadata = { title: "Size guide", description: "Jersey size charts for every sport, in centimetres and inches." };

export default function SizeGuidePage() {
  return (
    <ContentPage title="Size guide" intro="Garment measurements, laid flat. Each product page shows the chart for that jersey's fit.">
      <ProseSection title="How to measure">
        <HowToMeasure />
      </ProseSection>
      {(Object.keys(SIZE_CHARTS) as Array<keyof typeof SIZE_CHARTS>).map((chart) => (
        <SizeGuideTable key={chart} chart={chart} />
      ))}
    </ContentPage>
  );
}
