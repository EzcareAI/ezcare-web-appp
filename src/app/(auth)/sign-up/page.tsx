import { Suspense } from "react";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Create account | EZCare AI",
};

export default function SignUpPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold text-black">Create your account</h2>
        <p className="text-sm text-black/60">
          Save onboarding progress, start the free trial, and manage billing securely.
        </p>
      </div>

      <Suspense fallback={<div>Loading form...</div>}>
        <AuthForm mode="signup" />
      </Suspense>

      <p className="text-sm text-black/60">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-black underline">
          Sign in instead
        </Link>
      </p>
    </div>
  );
}
