import type { Metadata } from "next";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";
import { ContentPage, ProseSection } from "@/components/layout/content-page";

export const metadata: Metadata = { title: "Shipping & delivery", description: "Delivery times, fees and coverage across Bangladesh." };

export default function ShippingPage() {
  const { delivery, customization } = commerceConfig;
  const rows = [
    { area: "Inside Dhaka", time: delivery.estimate.insideDhaka, fee: delivery.insideDhaka },
    { area: "Outside Dhaka", time: delivery.estimate.outsideDhaka, fee: delivery.outsideDhaka },
  ];
  return (
    <ContentPage title="Shipping & delivery" intro="We deliver to all 64 districts of Bangladesh." updated="18 October 2026">
      <div className="border-line overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[420px] text-left text-[15px]">
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="px-4 py-3">
                Area
              </th>
              <th scope="col" className="px-4 py-3">
                Delivery time
              </th>
              <th scope="col" className="px-4 py-3">
                Fee
              </th>
            </tr>
          </thead>
          <tbody className="divide-line divide-y">
            {rows.map((row) => (
              <tr key={row.area}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  {row.area}
                </th>
                <td className="px-4 py-3">{row.time}</td>
                <td className="px-4 py-3">{formatPrice(row.fee)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ProseSection title="Free delivery">
        <p>Orders over {formatPrice(delivery.freeOver)} ship free anywhere in Bangladesh.</p>
      </ProseSection>
      <ProseSection title="Personalised jerseys">
        <p>
          Jerseys with a name or number are printed to order and dispatched within {customization.productionDays} working days, then
          delivered in the times above.
        </p>
      </ProseSection>
      <ProseSection title="Cash on delivery">
        <p>
          Pay the rider in cash when your parcel arrives. Please check the parcel in front of the rider and keep the exact amount ready.
        </p>
      </ProseSection>
    </ContentPage>
  );
}
