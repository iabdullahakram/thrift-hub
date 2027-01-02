import { NextRequest, NextResponse } from "next/server";
import { initializeProfile } from "@/features/auth/lib/profile";
import { createClient } from "@/lib/supabase/server";
import { siteUrl } from "@/features/auth/lib/validation";

export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const target = new URL("/login?confirmation=failed", siteUrl());
  const supabase = await createClient();
  if (supabase) {
    const code = url.searchParams.get("code");
    const hash = url.searchParams.get("token_hash");
    const type = url.searchParams.get("type");
    let valid = false;
    if (code) { const { error } = await supabase.auth.exchangeCodeForSession(code); valid = !error; }
    else if (hash && (type === "email" || type === "signup" || type === "recovery")) {
      const { error } = await supabase.auth.verifyOtp({ token_hash: hash, type }); valid = !error;
    }
    if (valid) { const { data: { user } } = await supabase.auth.getUser(); if (user) await initializeProfile(supabase, user); target.pathname = type === "recovery" || url.searchParams.get("flow") === "recovery" ? "/reset-password" : "/account"; target.search = ""; }
  }
  return NextResponse.redirect(target, { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } });
}
