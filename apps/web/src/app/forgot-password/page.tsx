import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthForm } from "@/features/auth/components/auth-form";
import { supabaseConfig } from "@/lib/supabase/config";
export const metadata = { title: "Reset your password" };
export default function ForgotPage() { return <AuthShell title="Let's get you back." subtitle="We'll send a reset link if your email is registered."><AuthForm kind="forgot" enabled={!!supabaseConfig()} /></AuthShell>; }
