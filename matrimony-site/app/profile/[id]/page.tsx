import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import NextLink from "next/link";

type ProfilePageProps = {
  params: Promise<{
    id: string;
  }>;
};

function calculateAge(dob: string | null) {
  if (!dob) return null;

  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}

export default async function ProfileDetailsPage({
  params,
}: ProfilePageProps) {
  const { id } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (profileError || !profile) {
    notFound();
  }

  const { data: preferences } = await supabase
    .from("partner_preferences")
    .select("*")
    .eq("user_id", id)
    .maybeSingle();

  const age = calculateAge(profile.dob);

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4">
          <NextLink
            href="/dashboard"
            className="inline-flex items-center rounded-full border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-medium text-[#5F6F94] transition hover:bg-[#F7F9FC]"
          >
            ← Back to Dashboard
          </NextLink>
        </div>

        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
                Profile Details
              </div>

              <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
                {profile.full_name || "Unnamed Profile"}
              </h1>

              <p className="mt-2 text-sm text-[#5C6675]">
                {age ? `${age} years old` : "Age not provided"}
                {profile.city || profile.state || profile.country
                  ? ` • ${[profile.city, profile.state, profile.country]
                      .filter(Boolean)
                      .join(", ")}`
                  : ""}
              </p>
            </div>

            {user.id === id ? (
              <NextLink
                href="/profile/create"
                className="inline-flex rounded-xl bg-[#5F6F94] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4E5D80]"
              >
                Edit Profile
              </NextLink>
            ) : null}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Basic Information
              </h2>

              <div className="mt-4 grid gap-3 text-sm text-[#5C6675]">
                <p><span className="font-medium text-[#26303D]">Gender:</span> {profile.gender || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Date of Birth:</span> {profile.dob || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Religion:</span> {profile.religion || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Caste / Community:</span> {profile.caste || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Mother Tongue:</span> {profile.mother_tongue || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Marital Status:</span> {profile.marital_status || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Height:</span> {profile.height_cm ? `${profile.height_cm} cm` : "—"}</p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Education & Career
              </h2>

              <div className="mt-4 grid gap-3 text-sm text-[#5C6675]">
                <p><span className="font-medium text-[#26303D]">Education:</span> {profile.education || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Occupation:</span> {profile.occupation || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Income:</span> {profile.income || "—"}</p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Location
              </h2>

              <div className="mt-4 grid gap-3 text-sm text-[#5C6675]">
                <p><span className="font-medium text-[#26303D]">Country:</span> {profile.country || "—"}</p>
                <p><span className="font-medium text-[#26303D]">State:</span> {profile.state || "—"}</p>
                <p><span className="font-medium text-[#26303D]">City:</span> {profile.city || "—"}</p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
              <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
                Partner Preferences
              </h2>

              <div className="mt-4 grid gap-3 text-sm text-[#5C6675]">
                <p>
                  <span className="font-medium text-[#26303D]">Preferred Age:</span>{" "}
                  {preferences?.preferred_age_from || preferences?.preferred_age_to
                    ? `${preferences?.preferred_age_from || "—"} to ${preferences?.preferred_age_to || "—"}`
                    : "—"}
                </p>
                <p><span className="font-medium text-[#26303D]">Religion:</span> {preferences?.preferred_religion || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Caste / Community:</span> {preferences?.preferred_caste || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Location:</span> {preferences?.preferred_location || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Education:</span> {preferences?.preferred_education || "—"}</p>
                <p><span className="font-medium text-[#26303D]">Marital Status:</span> {preferences?.preferred_marital_status || "—"}</p>
              </div>
            </section>
          </div>

          <section className="mt-6 rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
            <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
              Family Details
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#5C6675]">
              {profile.family_details || "No family details added yet."}
            </p>
          </section>

          <section className="mt-6 rounded-2xl border border-[#E5EAF1] bg-[#FAFBFC] p-5">
            <h2 className="font-[var(--font-heading)] text-xl text-[#26303D]">
              About Me
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#5C6675]">
              {profile.about_me || "No about me section added yet."}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}