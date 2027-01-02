import type { SupabaseClient, User } from "@supabase/supabase-js";

// Metadata only seeds a self-selected display preference; never a privileged authorization claim.
export async function initializeProfile(supabase: SupabaseClient, user: User) {
  if (!user.email_confirmed_at) return;
  const name = typeof user.user_metadata.display_name === "string" ? user.user_metadata.display_name.trim().slice(0,60) : "";
  if (name.length < 2) return; // Account settings still allow explicit setup.
  const { data, error } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (error || data) return;
  await supabase.from("profiles").insert({ id: user.id, display_name: name, account_mode: user.user_metadata.account_mode === "seller" ? "seller" : "buyer" });
}
