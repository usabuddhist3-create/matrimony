import NextLink from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";

export default async function AdminPage() {
  const { supabase, user, isAdmin } = await requireAdmin();

  if (!user) {
    redirect("/login");
  }

  if (!isAdmin) {
    redirect("/dashboard");
  }

  const { count: totalProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true });

  const { count: pendingProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("approval_status", "pending");

  const { count: approvedProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("approval_status", "approved");

  const { count: blockedProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("is_blocked", true);

  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, gender, religion, city, approval_status, is_blocked, created_at")
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4">
          <NextLink
            href="/dashboard"
            className="inline-flex items-center rounded-full border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-medium text-[#5F6F94] hover:bg-[#F7F9FC]"
          >
            ← Back to Dashboard
          </NextLink>
        </div>

        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Admin Dashboard
          </div>

          <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
            Admin Controls
          </h1>

          <p className="mt-2 text-sm text-[#5C6675]">
            Review profiles, approve listings, and block fake accounts.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Total Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {totalProfiles ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Pending</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {pendingProfiles ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Approved</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {approvedProfiles ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Blocked</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {blockedProfiles ?? 0}
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3">
              <thead>
                <tr className="text-left text-sm text-[#5C6675]">
                  <th className="px-3">Name</th>
                  <th className="px-3">Gender</th>
                  <th className="px-3">Religion</th>
                  <th className="px-3">City</th>
                  <th className="px-3">Status</th>
                  <th className="px-3">Blocked</th>
                  <th className="px-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(profiles || []).map((profile) => (
                  <tr key={profile.id} className="rounded-2xl bg-[#FAFBFC] text-sm text-[#26303D]">
                    <td className="rounded-l-2xl px-3 py-4">{profile.full_name || "—"}</td>
                    <td className="px-3 py-4">{profile.gender || "—"}</td>
                    <td className="px-3 py-4">{profile.religion || "—"}</td>
                    <td className="px-3 py-4">{profile.city || "—"}</td>
                    <td className="px-3 py-4 capitalize">{profile.approval_status || "—"}</td>
                    <td className="px-3 py-4">{profile.is_blocked ? "Yes" : "No"}</td>
                    <td className="rounded-r-2xl px-3 py-4">
                      <div className="flex flex-wrap gap-2">
                        <form action={`/admin/actions/approve?id=${profile.id}`} method="post">
                          <button className="rounded-lg bg-[#5F6F94] px-3 py-2 text-xs font-semibold text-white hover:bg-[#4E5D80]">
                            Approve
                          </button>
                        </form>

                        <form action={`/admin/actions/reject?id=${profile.id}`} method="post">
                          <button className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]">
                            Reject
                          </button>
                        </form>

                        <form action={`/admin/actions/toggle-block?id=${profile.id}`} method="post">
                          <button className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]">
                            {profile.is_blocked ? "Unblock" : "Block"}
                          </button>
                        </form>

                        <NextLink
                          href={`/profile/${profile.id}`}
                          className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]"
                        >
                          View
                        </NextLink>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}