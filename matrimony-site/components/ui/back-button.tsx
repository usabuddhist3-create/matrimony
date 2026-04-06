"use client";

import { useRouter } from "next/navigation";

export default function BackButton({
  href,
  label,
}: {
  href?: string;
  label?: string;
}) {
  const router = useRouter();

  function handleClick() {
    if (window.history.length > 1) {
      router.back();
    } else if (href) {
      router.push(href);
    }
  }

  return (
    <button
      onClick={handleClick}
      className="text-sm text-[#5F6F94] hover:underline"
    >
      ← {label || "Back"}
    </button>
  );
}