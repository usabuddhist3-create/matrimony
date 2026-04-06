"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import BackButton from "@/components/ui/back-button";

export default function CreateProfilePage() {
  const supabase = createClient();
  const router = useRouter();

  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [message, setMessage] = useState("");
  const [hasProfile, setHasProfile] = useState(false);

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
  const [photoUrl, setPhotoUrl] = useState("");

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        setMessage(error.message);
        setPageLoading(false);
        return;
      }

      if (data) {
        setHasProfile(true);
        setFullName(data.full_name ?? "");
        setGender(data.gender ?? "");
        setDob(data.dob ?? "");
        setReligion(data.religion ?? "");
        setCaste(data.caste ?? "");
        setMotherTongue(data.mother_tongue ?? "");
        setMaritalStatus(data.marital_status ?? "");
        setHeightCm(data.height_cm ? String(data.height_cm) : "");
        setEducation(data.education ?? "");
        setOccupation(data.occupation ?? "");
        setIncome(data.income ?? "");
        setCountry(data.country ?? "");
        setStateName(data.state ?? "");
        setCity(data.city ?? "");
        setFamilyDetails(data.family_details ?? "");
        setAboutMe(data.about_me ?? "");
        setPhotoUrl(data.photo_url ?? "");
      }

      setPageLoading(false);
    }

    loadProfile();
  }, [router, supabase]);

  async function handlePhotoUpload(file: File) {
    setUploadingPhoto(true);
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setMessage("You must be logged in.");
      setUploadingPhoto(false);
      return;
    }

    const fileExt = file.name.split(".").pop();
    const filePath = `${user.id}/profile-photo-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("profile-photos")
      .upload(filePath, file, {
        upsert: true,
      });

    if (uploadError) {
      setMessage(uploadError.message);
      setUploadingPhoto(false);
      return;
    }

    const { data } = supabase.storage
      .from("profile-photos")
      .getPublicUrl(filePath);

    setPhotoUrl(data.publicUrl);
    setUploadingPhoto(false);
    setMessage("Photo uploaded successfully.");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSaving(true);

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("You must be logged in.");
      setSaving(false);
      return;
    }

    const payload = {
      id: user.id,
      full_name: fullName.trim(),
      gender: gender || null,
      dob: dob || null,
      religion: religion.trim() || null,
      caste: caste.trim() || null,
      mother_tongue: motherTongue.trim() || null,
      marital_status: maritalStatus.trim() || null,
      height_cm: heightCm ? Number(heightCm) : null,
      education: education.trim() || null,
      occupation: occupation.trim() || null,
      income: income.trim() || null,
      country: country.trim() || null,
      state: stateName.trim() || null,
      city: city.trim() || null,
      family_details: familyDetails.trim() || null,
      about_me: aboutMe.trim() || null,
      photo_url: photoUrl || null,
      approval_status: "approved",
      is_blocked: false,
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase.from("profiles").upsert(payload);

    if (error) {
      setMessage(error.message);
      setSaving(false);
      return;
    }

    setMessage(hasProfile ? "Profile updated successfully." : "Profile created successfully.");
    setHasProfile(true);
    setSaving(false);

    setTimeout(() => {
      router.push("/dashboard");
      router.refresh();
    }, 800);
  }

  if (pageLoading) {
    return (
      <main className="min-h-screen bg-[#FAFBFC] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[28px] border border-[#E5EAF1] bg-white p-8 shadow-[0_12px_32px_rgba(38,48,61,0.06)]">
          <p className="text-sm text-[#5C6675]">Loading profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFBFC] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[28px] border border-[#E5EAF1] bg-white p-6 shadow-[0_12px_32px_rgba(38,48,61,0.06)] sm:p-8">
          <div className="mb-4">
            <BackButton href="/dashboard" label="Back to Dashboard" />
          </div>

          <div className="inline-flex rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-semibold text-[#5F6F94]">
            {hasProfile ? "Update Profile" : "Create Profile"}
          </div>

          <h1 className="mt-4 font-[var(--font-heading)] text-3xl text-[#26303D]">
            {hasProfile ? "Edit your profile" : "Complete your profile"}
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">
                Profile Photo
              </label>

              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="Profile"
                  className="mb-4 h-28 w-28 rounded-2xl object-cover border border-[#E5EAF1]"
                />
              ) : null}

              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    await handlePhotoUpload(file);
                  }
                }}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3"
              />

              {uploadingPhoto ? (
                <p className="mt-2 text-sm text-[#5C6675]">Uploading photo...</p>
              ) : null}
            </div>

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
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Religion</label>
              <input
                type="text"
                value={religion}
                onChange={(e) => setReligion(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Caste / Community</label>
              <input
                type="text"
                value={caste}
                onChange={(e) => setCaste(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Mother Tongue</label>
              <input
                type="text"
                value={motherTongue}
                onChange={(e) => setMotherTongue(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Marital Status</label>
              <input
                type="text"
                value={maritalStatus}
                onChange={(e) => setMaritalStatus(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Height (cm)</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Education</label>
              <input
                type="text"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Occupation</label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Income</label>
              <input
                type="text"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Country</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">State</label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#26303D]">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">Family Details</label>
              <textarea
                value={familyDetails}
                onChange={(e) => setFamilyDetails(e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-[#E5EAF1] px-4 py-3 outline-none focus:border-[#5F6F94] focus:ring-2 focus:ring-[#DCE4F2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#26303D]">About Me</label>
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
                disabled={saving}
                className="w-full rounded-2xl bg-[#5F6F94] px-4 py-3 font-semibold text-white transition hover:bg-[#4E5D80] disabled:opacity-60"
              >
                {saving ? "Saving..." : hasProfile ? "Update Profile" : "Save Profile"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}