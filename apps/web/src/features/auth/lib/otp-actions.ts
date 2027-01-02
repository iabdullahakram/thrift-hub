"use server";
import { createClient } from "@/lib/supabase/server";
import { initializeProfile } from "./profile";
import { emailValue } from "./validation";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export type OtpState = { status: "idle" | "sent" | "error"; email?: string };
export async function requestCode(_prev: OtpState, form: FormData): Promise<OtpState> {
  const email = emailValue(form);
  const client = await createClient();
  if (!email || !client) return { status: "error" };
  // Existing accounts only; never reveal whether an address is registered.
  await client.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
  return { status: "sent", email };
}
export async function verifyCode(_prev: OtpState, form: FormData): Promise<OtpState> {
  const email = emailValue(form), token = String(form.get("token") ?? "").trim();
  const client = await createClient();
  if (!email || !/^[0-9]{6,8}$/.test(token) || !client) return { status: "error" };
  const { data, error } = await client.auth.verifyOtp({ email, token, type: "email" });
  if (error || !data.user) return { status: "error" };
  await initializeProfile(client, data.user);
  revalidatePath("/", "layout");
  redirect("/account");
}
