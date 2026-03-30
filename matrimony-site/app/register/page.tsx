import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-[var(--font-heading)] text-3xl text-[#7A1F3D]">
          Create Account
        </h1>

        <p className="mt-2 text-sm text-[#5A514B]">
          Start your matrimony profile with a simple registration.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-2xl border border-[#D9CBBB] px-4 py-3 outline-none focus:border-[#7A1F3D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="Create password"
              className="w-full rounded-2xl border border-[#D9CBBB] px-4 py-3 outline-none focus:border-[#7A1F3D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full rounded-2xl border border-[#D9CBBB] px-4 py-3 outline-none focus:border-[#7A1F3D]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#7A1F3D] px-4 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-sm text-[#5A514B]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[#7A1F3D]">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}