"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { isDevelopment } from "@/lib/auth/mock";

type Props = {
  mode: "signin" | "signup";
};

export default function AuthForm({ mode }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/app";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (isDevelopment) {
      setTimeout(() => {
        router.replace(redirectTo);
      }, 500);
      return;
    }

    try {
      const supabase = getSupabaseBrowserClient();
      let result;

      if (mode === "signup") {
        result = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
            data: {
              full_name: email.split('@')[0]
            }
          }
        });

        const { error: authError, data } = result;

        if (authError) {
          setError(`Registration failed: ${authError.message}`);
          setLoading(false);
          return;
        }

        if (data.user && !data.session) {
          setError("Registration successful! Please check your email and click the confirmation link to complete registration.");
          setLoading(false);
          return;
        }

        if (data.user && data.session) {
          try {
            await (supabase as any).from('profiles').insert({
              user_id: data.user.id,
              full_name: data.user.email?.split('@')[0] || 'User',
            });
          } catch (profileError) {
            console.warn('Profile creation failed:', profileError);
          }
        }
      } else {
        result = await supabase.auth.signInWithPassword({ email, password });
        const { error: authError, data } = result;

        if (authError) {
          setError(`Sign in failed: ${authError.message}`);
          setLoading(false);
          return;
        }

        if (!data.session) {
          setError('Login failed: No session created');
          setLoading(false);
          return;
        }
      }

      router.replace(redirectTo);
    } catch (error) {
      setError('Network error. Please check your connection and try again.');
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      {isDevelopment && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
          <p className="text-sm text-blue-700">
            🚀 <strong>Development Mode:</strong> Authentication is bypassed. Any email/password will work.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-black">Email</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 rounded-lg border border-black/15 px-3 text-sm outline-none focus:border-black/50"
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm font-medium text-black">Password</label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-11 rounded-lg border border-black/15 px-3 text-sm outline-none focus:border-black/50"
          placeholder="At least 8 characters"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 h-12 rounded-xl bg-black text-white transition-opacity disabled:opacity-60"
      >
        {loading ? "Working..." : mode === "signup" ? "Create account" : "Sign in"}
      </button>

      {isDevelopment && (
        <div className="text-xs text-gray-500 mt-2">
          <p><strong>Test Account:</strong></p>
          <p>Email: srghafiz@gmail.com</p>
          <p>Password: password123</p>
        </div>
      )}
    </form>
  );
}
