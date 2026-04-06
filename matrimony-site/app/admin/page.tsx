import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: adminRow } = await supabase
    .from("admins")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    redirect("/dashboard");
  }

  const { count: totalProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true });

  const { count: activeProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("is_blocked", false);

  const { count: blockedProfiles } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("is_blocked", true);

  const { data: profiles, error } = await supabase
    .from("profiles")
    .select(`
      id,
      full_name,
      photo_url,
      gender,
      dob,
      religion,
      caste,
      mother_tongue,
      marital_status,
      height_cm,
      education,
      occupation,
      income,
      country,
      state,
      city,
      family_details,
      about_me,
      approval_status,
      is_blocked,
      created_at,
      updated_at
    `)
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center rounded-full border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-medium text-[#5F6F94] hover:bg-[#F7F9FC]"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Admin Dashboard
          </div>

          <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
            Raw Admin Panel
          </h1>

          <p className="mt-2 text-sm text-[#5C6675]">
            Logged in as admin: {user.email}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Total Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {totalProfiles ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Active Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {activeProfiles ?? 0}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <p className="text-sm text-[#5C6675]">Blocked Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-[#26303D]">
                {blockedProfiles ?? 0}
              </p>
            </div>
          </div>

          {error ? (
            <p className="mt-6 text-sm text-red-600">{error.message}</p>
          ) : null}

          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-3 text-sm">
              <thead>
                <tr className="text-left text-[#5C6675]">
                  <th className="px-3">Photo</th>
                  <th className="px-3">Name</th>
                  <th className="px-3">Gender</th>
                  <th className="px-3">DOB</th>
                  <th className="px-3">Religion</th>
                  <th className="px-3">Caste</th>
                  <th className="px-3">Mother Tongue</th>
                  <th className="px-3">Marital Status</th>
                  <th className="px-3">Height</th>
                  <th className="px-3">Education</th>
                  <th className="px-3">Occupation</th>
                  <th className="px-3">Income</th>
                  <th className="px-3">Country</th>
                  <th className="px-3">State</th>
                  <th className="px-3">City</th>
                  <th className="px-3">Status</th>
                  <th className="px-3">Blocked</th>
                  <th className="px-3">Created</th>
                  <th className="px-3">Updated</th>
                  <th className="px-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {(profiles || []).map((profile) => (
                  <tr key={profile.id} className="bg-[#FAFBFC] text-[#26303D]">
                    <td className="rounded-l-2xl px-3 py-4">
                      {profile.photo_url ? (
                        <img
                          src={profile.photo_url}
                          alt={profile.full_name || "Profile photo"}
                          className="h-16 w-16 rounded-xl object-cover border border-[#E5EAF1]"
                        />
                      ) : (
                        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#E5EAF1] bg-white text-xs text-[#5C6675]">
                          No Photo
                        </div>
                      )}
                    </td>

                    <td className="px-3 py-4">{profile.full_name || "—"}</td>
                    <td className="px-3 py-4">{profile.gender || "—"}</td>
                    <td className="px-3 py-4">{profile.dob || "—"}</td>
                    <td className="px-3 py-4">{profile.religion || "—"}</td>
                    <td className="px-3 py-4">{profile.caste || "—"}</td>
                    <td className="px-3 py-4">{profile.mother_tongue || "—"}</td>
                    <td className="px-3 py-4">{profile.marital_status || "—"}</td>
                    <td className="px-3 py-4">{profile.height_cm ? `${profile.height_cm} cm` : "—"}</td>
                    <td className="px-3 py-4">{profile.education || "—"}</td>
                    <td className="px-3 py-4">{profile.occupation || "—"}</td>
                    <td className="px-3 py-4">{profile.income || "—"}</td>
                    <td className="px-3 py-4">{profile.country || "—"}</td>
                    <td className="px-3 py-4">{profile.state || "—"}</td>
                    <td className="px-3 py-4">{profile.city || "—"}</td>
                    <td className="px-3 py-4">{profile.approval_status || "—"}</td>
                    <td className="px-3 py-4">{profile.is_blocked ? "Yes" : "No"}</td>
                    <td className="px-3 py-4">
                      {profile.created_at
                        ? new Date(profile.created_at).toLocaleString()
                        : "—"}
                    </td>
                    <td className="px-3 py-4">
                      {profile.updated_at
                        ? new Date(profile.updated_at).toLocaleString()
                        : "—"}
                    </td>

                    <td className="rounded-r-2xl px-3 py-4">
                      <div className="flex flex-col gap-2">
                        <Link
                          href={`/profile/${profile.id}`}
                          className="rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]"
                        >
                          View
                        </Link>

                        <form
                          action={`/admin/actions/toggle-block?id=${profile.id}`}
                          method="post"
                        >
                          <button className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs font-semibold text-[#5F6F94] hover:bg-[#F7F9FC]">
                            {profile.is_blocked ? "Unblock" : "Block"}
                          </button>
                        </form>

                        <form
                          action={`/admin/actions/delete-profile?id=${profile.id}`}
                          method="post"
                        >
                          <button className="w-full rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700">
                            Delete
                          </button>
                        </form>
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