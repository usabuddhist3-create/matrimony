import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const { data: adminRow } = await supabase
    .from("admins")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!adminRow) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_blocked")
      .eq("id", id)
      .maybeSingle();

    await supabase
      .from("profiles")
      .update({
        is_blocked: !profile?.is_blocked,
      })
      .eq("id", id);
  }

  return NextResponse.redirect(new URL("/admin", request.url));
}