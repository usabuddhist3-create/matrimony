"use client";

import BackButton from "@/components/ui/back-button";


import { FormEvent, useState } from "react";
import NextLink from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "http://localhost:3000/login",
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("Password reset email sent.");
    setLoading(false);
    setEmail("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
        <div className="mb-4">
         <BackButton href="/login" label="Back to Login" />
        </div>
        <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
          Reset Password
        </div>

        <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
          Forgot password
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#5C6675]">
          Enter your email and we’ll send a password reset link.
        </p>

        <form onSubmit={handleReset} className="mt-6 space-y-4">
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

          {message ? <p className="text-sm text-[#5F6F94]">{message}</p> : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white transition hover:bg-[#4E5D80] disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="mt-5 text-sm text-[#5C6675]">
          Back to{" "}
          <NextLink href="/login" className="font-medium text-[#5F6F94]">
            Login
          </NextLink>
        </p>
      </div>
    </main>
  );
}