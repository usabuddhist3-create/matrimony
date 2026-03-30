"use client";

import { FormEvent, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/ui/back-button";


export default function LoginPage() {
  const supabase = createClient();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
        <div className="flex items-center justify-between">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Sign In
          </div>
         <BackButton href="/" label="Back to Home" />
        </div>

        <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
          Welcome back
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#5C6675]">
          Login to continue to your dashboard.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              required
            />
          </div>

          <div className="text-right">
            <NextLink
              href="/forgot-password"
              className="text-sm font-medium text-[#5F6F94]"
            >
              Forgot password?
            </NextLink>
          </div>

          {message ? <p className="text-sm text-[#B45454]">{message}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white transition hover:bg-[#4E5D80] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-sm text-[#5C6675]">
          Don’t have an account?{" "}
          <NextLink href="/register" className="font-medium text-[#5F6F94]">
            Register
          </NextLink>
        </p>
      </div>
    </main>
  );
}