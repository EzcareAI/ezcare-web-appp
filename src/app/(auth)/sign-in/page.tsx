import { Suspense } from "react";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Sign in | EZCare AI",
};

export default function SignInPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-black">Sign in</h2>
        <p className="text-sm text-black/60">Access your healing plan, paywall, and settings.</p>
      </div>

      <Suspense fallback={<div>Loading form...</div>}>
        <AuthForm mode="signin" />
      </Suspense>

      <p className="text-sm text-black/60">
        New here?{" "}
        <Link href="/sign-up" className="font-medium text-black underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
