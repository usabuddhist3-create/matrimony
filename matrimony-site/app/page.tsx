import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-[#EADFD2] bg-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-[var(--font-heading)] text-2xl font-semibold text-[#7A1F3D]"
          >
            Matrimony
          </Link>

          <nav className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/login"
              className="rounded-full border border-[#7A1F3D] px-4 py-2 text-sm font-medium text-[#7A1F3D] transition hover:bg-[#7A1F3D] hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-full bg-[#7A1F3D] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#C9A96E]">
            Modern Matrimony Platform
          </p>

          <h1 className="font-[var(--font-heading)] text-4xl leading-tight text-[#7A1F3D] sm:text-5xl lg:text-6xl">
            Find a meaningful life partner with trust and simplicity
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#4A403B] sm:text-lg">
            Create your profile, explore verified matches, and browse with a
            clean and mobile-friendly experience designed for phone, tablet, and
            desktop.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="rounded-full bg-[#7A1F3D] px-6 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
            >
              Create Profile
            </Link>

            <Link
              href="/login"
              className="rounded-full border border-[#7A1F3D] px-6 py-3 text-center text-sm font-semibold text-[#7A1F3D] transition hover:bg-[#7A1F3D] hover:text-white"
            >
              Sign In
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-[#EADFD2] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-[var(--font-heading)] text-2xl text-[#7A1F3D]">
            Quick Search
          </h2>

          <p className="mt-2 text-sm text-[#5A514B]">
            We will connect this to real search in the next phase.
          </p>

          <form className="mt-6 grid gap-4">
            <select className="rounded-2xl border border-[#D9CBBB] bg-white px-4 py-3 outline-none focus:border-[#7A1F3D]">
              <option>Looking for</option>
              <option>Bride</option>
              <option>Groom</option>
            </select>

            <select className="rounded-2xl border border-[#D9CBBB] bg-white px-4 py-3 outline-none focus:border-[#7A1F3D]">
              <option>Religion</option>
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
            </select>

            <select className="rounded-2xl border border-[#D9CBBB] bg-white px-4 py-3 outline-none focus:border-[#7A1F3D]">
              <option>Age Range</option>
              <option>21 - 25</option>
              <option>26 - 30</option>
              <option>31 - 35</option>
            </select>

            <button
              type="button"
              className="rounded-2xl bg-[#7A1F3D] px-4 py-3 font-medium text-white transition hover:opacity-90"
            >
              Search Profiles
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="font-[var(--font-heading)] text-xl text-[#7A1F3D]">
              Easy Registration
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5A514B]">
              Start with email and password, then complete your profile step by
              step.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="font-[var(--font-heading)] text-xl text-[#7A1F3D]">
              Clean Profiles
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5A514B]">
              Browse clear profile cards with important details and a premium
              minimal design.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="font-[var(--font-heading)] text-xl text-[#7A1F3D]">
              Admin Review
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5A514B]">
              Profiles can be reviewed and managed by admin for better trust and
              quality.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}