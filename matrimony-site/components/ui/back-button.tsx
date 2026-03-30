"use client";

import { useRouter } from "next/navigation";

type BackButtonProps = {
  href: string;
  label?: string;
};

export default function BackButton({
  href,
  label = "Back",
}: BackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(href)}
      className="inline-flex items-center rounded-full border border-[#E5EAF1] bg-white px-4 py-2 text-sm font-medium text-[#5F6F94] transition hover:bg-[#F7F9FC]"
    >
      ← {label}
    </button>
  );
}