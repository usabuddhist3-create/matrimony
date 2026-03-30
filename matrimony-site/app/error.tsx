"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4">
      <div className="max-w-md rounded-[28px] border border-[#E5EAF1] bg-white p-8 text-center shadow-[0_12px_32px_rgba(38,48,61,0.06)]">
        <h1 className="font-[var(--font-heading)] text-3xl text-[#26303D]">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-[#5C6675]">
          An unexpected error happened. Please try again.
        </p>
        <button
          onClick={() => reset()}
          className="mt-6 rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white hover:bg-[#4E5D80]"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}