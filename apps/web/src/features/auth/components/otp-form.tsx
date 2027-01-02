"use client";
import { useActionState } from "react";
import Link from "next/link";
import { EnvelopeSimple, ArrowRight, ShieldCheck, WhatsappLogo, CircleNotch } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { Button } from "@/components/ui/button";
import { requestCode, verifyCode, type OtpState } from "../lib/otp-actions";
const initial: OtpState = { status: "idle" };
export function OtpForm({ enabled }: { enabled: boolean }) {
  const { t } = useLocale();
  const [sent, send, sending] = useActionState(requestCode, initial);
  const [verified, verify, verifying] = useActionState(verifyCode, initial);
  return <div className="auth-form">
    <div className="otp-method"><EnvelopeSimple size={24} weight="duotone"/><div><strong>{t("Email code","ای میل کوڈ")}</strong><p>{t("A one-time code for your existing account.","آپ کے موجودہ اکاؤنٹ کے لیے ایک وقتی کوڈ۔")}</p></div><ShieldCheck size={22}/></div>
    <form action={send} className="auth-form">
      <label className="auth-field"><span>{t("Email address","ای میل")}</span><input name="email" type="email" autoComplete="email" maxLength={254} required defaultValue={sent.email}/></label>
      <Button className="auth-submit" type="submit" disabled={!enabled || sending}>{sending ? <CircleNotch className="auth-spinner" size={19}/> : t(sent.status === "sent" ? "Resend code" : "Send code", sent.status === "sent" ? "کوڈ دوبارہ بھیجیں" : "کوڈ بھیجیں")}<ArrowRight size={18}/></Button>
    </form>
    {sent.status === "error" && <p role="alert" className="auth-feedback">{t("Check your email or try again later.","ای میل چیک کریں یا دوبارہ کوشش کریں۔")}</p>}
    {sent.status === "sent" && <form action={verify} className="auth-form otp-code">
      <p role="status" className="auth-feedback" data-success="true">{t("If your account exists and delivery is available, check your inbox and spam folder.","اگر آپ کا اکاؤنٹ موجود ہے تو ان باکس اور اسپام فولڈر دیکھیں۔")}</p>
      <input type="hidden" name="email" value={sent.email}/>
      <label className="auth-field"><span>{t("One-time code","ایک وقتی کوڈ")}</span><input name="token" dir="ltr" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6,8}" minLength={6} maxLength={8} required placeholder="······"/></label>
      {verified.status === "error" && <p role="alert" className="auth-feedback">{t("The code is invalid or expired. Request a new one.","کوڈ غلط ہے یا ختم ہو گیا ہے۔ نیا کوڈ طلب کریں۔")}</p>}
      <Button className="auth-submit" type="submit" disabled={verifying}>{verifying ? <CircleNotch className="auth-spinner" size={19}/> : t("Verify and sign in","تصدیق اور لاگ ان")}</Button>
    </form>}
    <p className="auth-switch">{t("New here?","نئے ہیں؟")} <Link href="/register">{t("Create an account","اکاؤنٹ بنائیں")}</Link></p><div className="otp-method otp-future"><WhatsappLogo size={24}/><div><strong>{t("WhatsApp code","واٹس ایپ کوڈ")}</strong><p>{t("Coming soon — verified delivery provider required.","جلد دستیاب — تصدیق شدہ فراہم کنندہ ضروری ہے۔")}</p></div></div>
    <Link href="/login" className="auth-small-link">{t("Use your password instead","پاس ورڈ استعمال کریں")}</Link>
  </div>;
}
