import NextLink from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAFBFC]">
      <header className="sticky top-0 z-50 border-b border-[#E5EAF1] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <NextLink
            href="/"
            className="font-[var(--font-heading)] text-2xl font-semibold tracking-tight text-[#26303D]"
          >
            Matrimony
          </NextLink>

          <nav className="flex items-center gap-3 sm:gap-4">
            <NextLink
              href="/login"
              className="rounded-full border border-[#D7DFEB] bg-white px-4 py-2 text-sm font-medium text-[#5F6F94] transition hover:border-[#5F6F94] hover:bg-[#F7F9FC]"
            >
              Login
            </NextLink>

            <NextLink
              href="/register"
              className="rounded-full bg-[#5F6F94] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#4E5D80]"
            >
              Register
            </NextLink>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#5F6F94]">
            Modern Matrimony Platform
          </p>

          <h1 className="max-w-2xl font-[var(--font-heading)] text-4xl leading-tight text-[#26303D] sm:text-5xl lg:text-6xl">
            Find a meaningful life partner with a calm and trusted experience
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#5C6675] sm:text-lg">
            Create your profile, browse verified matches, and use a beautifully
            simple platform designed to feel smooth on phone, tablet, laptop,
            and desktop.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <NextLink
              href="/register"
              className="rounded-full bg-[#5F6F94] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#4E5D80]"
            >
              Create Profile
            </NextLink>

            <NextLink
              href="/login"
              className="rounded-full border border-[#D7DFEB] bg-white px-6 py-3 text-center text-sm font-semibold text-[#26303D] transition hover:bg-[#F7F9FC]"
            >
              Sign In
            </NextLink>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_10px_30px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Quick Search
          </div>

          <h2 className="mt-4 font-[var(--font-heading)] text-2xl text-[#26303D]">
            Start with a simple search
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#5C6675]">
            We will connect this to real profile search in the next phase.
          </p>

          <form className="mt-6 grid gap-4">
            <select className="rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]">
              <option>Looking for</option>
              <option>Bride</option>
              <option>Groom</option>
            </select>

            <select className="rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]">
              <option>Religion</option>
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
            </select>

            <select className="rounded-2xl border border-[#E5EAF1] bg-white px-4 py-3 text-[#26303D] outline-none transition focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]">
              <option>Age Range</option>
              <option>21 - 25</option>
              <option>26 - 30</option>
              <option>31 - 35</option>
            </select>

            <button
              type="button"
              className="rounded-2xl bg-[#5F6F94] px-4 py-3 font-medium text-white transition hover:bg-[#4E5D80]"
            >
              Search Profiles
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-[0_8px_24px_rgba(38,48,61,0.04)]">
            <div className="mb-4 h-10 w-10 rounded-2xl bg-[#EEF3FA]" />
            <h3 className="font-[var(--font-heading)] text-xl text-[#26303D]">
              Easy Registration
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5C6675]">
              Start with email and password, then complete your profile step by
              step.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-[0_8px_24px_rgba(38,48,61,0.04)]">
            <div className="mb-4 h-10 w-10 rounded-2xl bg-[#EEF3FA]" />
            <h3 className="font-[var(--font-heading)] text-xl text-[#26303D]">
              Clean Profiles
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5C6675]">
              Browse profile cards with important details in a calm and modern
              layout.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#E5EAF1] bg-white p-6 shadow-[0_8px_24px_rgba(38,48,61,0.04)]">
            <div className="mb-4 h-10 w-10 rounded-2xl bg-[#EEF3FA]" />
            <h3 className="font-[var(--font-heading)] text-xl text-[#26303D]">
              Trusted Review
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#5C6675]">
              Profiles can be reviewed and managed by admin to improve quality
              and trust.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}