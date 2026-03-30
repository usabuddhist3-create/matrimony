"use client";

import { FormEvent, useState } from "react";
import NextLink from "next/link";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/ui/back-button";

export default function RegisterPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanConfirmPassword = confirmPassword.trim();

    if (!cleanEmail) {
      setMessage("Email is required.");
      return;
    }

    if (cleanPassword.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (cleanPassword !== cleanConfirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    console.log("Email being sent:", JSON.stringify(cleanEmail));

    const { error } = await supabase.auth.signUp({
      email: cleanEmail,
      password: cleanPassword,
    });

    if (error) {
      const errorMessage = error.message.toLowerCase();

      if (errorMessage.includes("signups not allowed")) {
        setMessage(
          "Email signup is disabled in Supabase. Go to Authentication → Sign In / Providers → Email and enable email signups."
        );
      } else if (errorMessage.includes("rate limit")) {
        setMessage(
          "Too many email requests were sent. Wait a while, or turn off email confirmation in Supabase while testing."
        );
      } else if (errorMessage.includes("invalid")) {
        setMessage(
          "The email format looks invalid. Try typing it again carefully without extra spaces."
        );
      } else {
        setMessage(error.message);
      }

      setLoading(false);
      return;
    }

    setMessage("Account created successfully. You can now continue.");
    setLoading(false);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
        <div className="mb-4">
         <BackButton href="/" label="Back to Home" />
        </div>

        <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
          Register
        </div>

        <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
          Create your account
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#5C6675]">
          Start your matrimony profile with a simple registration.
        </p>

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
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
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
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
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-sm text-[#5C6675]">
          Already have an account?{" "}
          <NextLink href="/login" className="font-medium text-[#5F6F94]">
            Login
          </NextLink>
        </p>
      </div>
    </main>
  );
}