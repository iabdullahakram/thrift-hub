"use server";

import { initializeProfile } from "./profile";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { emailValue, passwordValue, nameValue, modeValue, siteUrl, type AuthState } from "./validation";

const unavailable: AuthState = { message: "Account services are not configured yet. Please try again later." };
export async function signIn(_state: AuthState, data: FormData): Promise<AuthState> {
  const email = emailValue(data), password = passwordValue(data);
  if (!email || !password) return { message: "Enter a valid email and password." };
  const supabase = await createClient();
  if (!supabase) return unavailable;
  const { error, data: signedIn } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { message: "We couldn't sign you in. Check your credentials and email confirmation, or try again later." };
  if (signedIn.user) await initializeProfile(supabase, signedIn.user);
  revalidatePath("/", "layout");
  redirect("/account");
}
export async function signUp(_state: AuthState, data: FormData): Promise<AuthState> {
  const email = emailValue(data), password = passwordValue(data, true), name = nameValue(data), mode = modeValue(data);
  if (!email || !password || !name || !mode || data.get("rules") !== "on") return { message: "Enter a name, valid email, password of at least 12 characters, account preference and accept the marketplace rules." };
  const supabase = await createClient();
  if (!supabase) return unavailable;
  const { error, data: result } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: siteUrl() + "/auth/confirm", data: { display_name: name, account_mode: mode } } });
  if (error) return { message: "We couldn't complete registration right now. Please try again later." };
  if (result.session) { revalidatePath("/", "layout"); redirect("/account"); }
  return { message: "If registration is available for this email, check your inbox for a confirmation link. Open it in this browser.", success: true };
}
export async function requestReset(_state: AuthState, data: FormData): Promise<AuthState> {
  const email = emailValue(data);
  if (!email) return { message: "Enter a valid email address." };
  const supabase = await createClient();
  if (!supabase) return unavailable;
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: siteUrl() + "/auth/confirm?flow=recovery" });
  if (error && error.status && error.status >= 500) return { message: "Password reset is temporarily unavailable. Try again later." };
  return { message: "If an account exists, a reset link will be sent. Check your inbox and open it in this browser.", success: true };
}
export async function updatePassword(_state: AuthState, data: FormData): Promise<AuthState> {
  const password = passwordValue(data, true);
  if (!password || password !== data.get("confirm")) return { message: "Use at least 12 characters and enter the same password twice." };
  const supabase = await createClient();
  if (!supabase) return unavailable;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { message: "Your session expired. Request a new reset link." };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { message: "Password update failed. Request a new reset link or try again." };
  await supabase.auth.signOut({ scope: "global" });
  revalidatePath("/", "layout");
  redirect("/login");
}
export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/login");
}
export async function saveProfile(_state: AuthState, data: FormData): Promise<AuthState> {
  const name = nameValue(data), mode = modeValue(data);
  if (!name || !mode) return { message: "Enter a display name (2–60 characters) and account preference." };
  const supabase = await createClient();
  if (!supabase) return unavailable;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile, error: lookupError } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (lookupError) return { message: "We couldn't load your profile. Try again later." };
  const { error } = profile ? await supabase.from("profiles").update({ display_name: name, account_mode: mode }).eq("id", user.id) : await supabase.from("profiles").insert({ id: user.id, display_name: name, account_mode: mode });
  if (error) return { message: "We couldn't save your profile. Try again later." };
  revalidatePath("/account");
  return { message: "Your profile has been updated.", success: true };
}
