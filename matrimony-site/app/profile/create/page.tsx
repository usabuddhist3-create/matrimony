"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CreateProfilePage() {
  const supabase = createClient();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [religion, setReligion] = useState("");
  const [caste, setCaste] = useState("");
  const [motherTongue, setMotherTongue] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [education, setEducation] = useState("");
  const [occupation, setOccupation] = useState("");
  const [income, setIncome] = useState("");
  const [country, setCountry] = useState("");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [familyDetails, setFamilyDetails] = useState("");
  const [aboutMe, setAboutMe] = useState("");

  useEffect(() => {
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
      }
    }

    checkUser();
  }, [router, supabase]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("You must be logged in.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: fullName,
      gender: gender,
      dob: dob || null,
      religion: religion,
      caste: caste,
      mother_tongue: motherTongue,
      marital_status: maritalStatus,
      height_cm: heightCm ? Number(heightCm) : null,
      education: education,
      occupation: occupation,
      income: income,
      country: country,
      state: stateName,
      city: city,
      family_details: familyDetails,
      about_me: aboutMe,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("Profile saved successfully.");
    setLoading(false);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            Create Profile
          </div>

          <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
            Complete your profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#5C6675]">
            Fill in your basic biodata. We can expand this later.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
                required
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Religion
              </label>
              <input
                type="text"
                value={religion}
                onChange={(e) => setReligion(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Caste / Community
              </label>
              <input
                type="text"
                value={caste}
                onChange={(e) => setCaste(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Mother Tongue
              </label>
              <input
                type="text"
                value={motherTongue}
                onChange={(e) => setMotherTongue(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Marital Status
              </label>
              <input
                type="text"
                value={maritalStatus}
                onChange={(e) => setMaritalStatus(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Height (cm)
              </label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Education
              </label>
              <input
                type="text"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Occupation
              </label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Income
              </label>
              <input
                type="text"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Country
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                State
              </label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Family Details
              </label>
              <textarea
                value={familyDetails}
                onChange={(e) => setFamilyDetails(e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                About Me
              </label>
              <textarea
                value={aboutMe}
                onChange={(e) => setAboutMe(e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            {message ? (
              <p className="sm:col-span-2 text-sm text-[#5F6F94]">{message}</p>
            ) : null}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white transition hover:bg-[#4E5D80] disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}