import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInForm } from "@/components/account/sign-in-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

async function FormWithRedirect({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <SignInForm next={next} />;
}

export default function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <div className="container-page grid place-items-center pt-10 pb-20">
      <div className="w-full max-w-md">
        <h1 className="font-display mb-2 text-center text-4xl font-extrabold">Welcome back</h1>
        <p className="text-muted mb-8 text-center">Sign in to track orders and check out faster.</p>
        <Suspense fallback={<div className="skeleton h-96 rounded-xl" />}>
          <FormWithRedirect searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
