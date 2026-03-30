import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";

export async function POST(request: Request) {
  const { supabase, user, isAdmin } = await requireAdmin();

  if (!user || !isAdmin) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    await supabase
      .from("profiles")
      .update({ approval_status: "approved", is_blocked: false })
      .eq("id", id);
  }

  return NextResponse.redirect(new URL("/admin", request.url));
}