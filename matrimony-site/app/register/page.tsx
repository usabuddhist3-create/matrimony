import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
        <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
          Register
        </div>

        <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
          Create your account
        </h1>

        <p className="mt-2 text-sm leading-6 text-[#5C6675]">
          Start your matrimony profile with a simple registration.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Password
            </label>
            <input
              type="password"
              placeholder="Create password"
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#26303D]">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white transition hover:bg-[#4E5D80]"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-sm text-[#5C6675]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#5F6F94]">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}