import { Suspense } from "react";
import { ConfirmationFeedback } from "@/features/auth/components/confirmation-feedback";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { AuthForm } from "@/features/auth/components/auth-form";
import { supabaseConfig } from "@/lib/supabase/config";
export const metadata = { title: "Sign in" };
export default function LoginPage() { return <AuthShell titleUr="دوبارہ خوش آمدید۔" subtitleUr="جہاں چھوڑا تھا وہاں سے شروع کریں۔" title="Welcome back." subtitle="Pick up where you left off."><Suspense fallback={null}><ConfirmationFeedback/></Suspense><AuthForm kind="login" enabled={!!supabaseConfig()} /></AuthShell>; }
