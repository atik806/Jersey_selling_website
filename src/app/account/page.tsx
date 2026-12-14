import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-page pt-8 pb-20">
      <h1 className="font-display mb-8 text-4xl font-extrabold">Your account</h1>
      <AccountView />
    </div>
  );
}
