import { AuthShell } from "@/features/auth/components/auth-shell";
import { OtpForm } from "@/features/auth/components/otp-form";
import { supabaseConfig } from "@/lib/supabase/config";
export const metadata = { title: "Sign in with an email code", robots: { index: false, follow: false } };
export default function OtpPage() {
  return <AuthShell titleUr="کوڈ سے لاگ ان کریں۔" subtitleUr="اپنے اکاؤنٹ میں پاس ورڈ کے بغیر واپس آئیں۔" title="Sign in with a code." subtitle="A password-free way to return to your account."><OtpForm enabled={!!supabaseConfig()}/></AuthShell>;
}
