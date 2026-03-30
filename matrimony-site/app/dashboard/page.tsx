import NextLink from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const { data: adminRow } = await supabase
    .from("admins")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  const isAdmin = !!adminRow;

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Dashboard
          </div>

          <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
            Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#5C6675]">
            You are logged in as <span className="font-medium">{user.email}</span>
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                My Profile
              </h2>
              <p className="mt-2 text-sm text-[#5C6675]">
                Create, update, or view your matrimony biodata.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <NextLink
                  href="/profile/create"
                  className="inline-block rounded-xl bg-[#5F6F94] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4E5D80]"
                >
                  Create / Update
                </NextLink>

                <NextLink
                  href={`/profile/${user.id}`}
                  className="inline-block rounded-xl border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]"
                >
                  View
                </NextLink>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Partner Preferences
              </h2>
              <p className="mt-2 text-sm text-[#5C6675]">
                Save the kind of partner profile you are looking for.
              </p>
              <NextLink
                href="/profile/preferences"
                className="mt-4 inline-block rounded-xl bg-[#5F6F94] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4E5D80]"
              >
                Add / Update
              </NextLink>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Search Profiles
              </h2>
              <p className="mt-2 text-sm text-[#5C6675]">
                Browse approved matrimony profiles with simple filters.
              </p>
              <NextLink
                href="/search"
                className="mt-4 inline-block rounded-xl bg-[#5F6F94] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4E5D80]"
              >
                Search Now
              </NextLink>
            </div>

            {isAdmin ? (
              <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
                <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                  Admin
                </h2>
                <p className="mt-2 text-sm text-[#5C6675]">
                  Access admin tools and site settings.
                </p>
                <NextLink
                  href="/admin"
                  className="mt-4 inline-block rounded-xl border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]"
                >
                  Admin Panel
                </NextLink>
              </div>
            ) : null}
          </div>

          <form action="/auth/signout" method="post" className="mt-8">
            <button
              type="submit"
              className="rounded-2xl bg-[#5F6F94] px-5 py-3 font-semibold text-white transition hover:bg-[#4E5D80]"
            >
              Logout
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}