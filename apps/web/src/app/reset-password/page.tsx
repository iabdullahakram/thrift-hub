import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthForm } from "@/features/auth/components/auth-form";
import { createClient } from "@/lib/supabase/server";
export const metadata = { title: "Choose a new password" };
async function ResetForm() { const supabase = await createClient(); if (!supabase) redirect("/forgot-password"); const { data: { user } } = await supabase.auth.getUser(); if (!user) redirect("/forgot-password"); return <AuthForm kind="reset" enabled />; }
export default function ResetPage() { return <AuthShell titleUr="نیا پاس ورڈ۔" subtitleUr="ایک مضبوط نیا پاس ورڈ منتخب کریں۔" title="A fresh password." subtitle="Choose a strong password you haven't used before."><Suspense fallback={<p>Checking your session…</p>}><ResetForm /></Suspense></AuthShell>; }
