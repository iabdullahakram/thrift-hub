import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthForm } from "@/features/auth/components/auth-form";
import { supabaseConfig } from "@/lib/supabase/config";
export const metadata = { title: "Create an account" };
export default function RegisterPage() { return <AuthShell title="Make it yours." subtitle="Create an account to start your Thrift Hub journey."><AuthForm kind="register" enabled={!!supabaseConfig()} /></AuthShell>; }
