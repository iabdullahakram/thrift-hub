"use client";
import Link from "next/link";
import { useLocale } from "@/features/locale/locale-provider";
import { useActionState } from "react";
import { ArrowUpRight, Storefront, ShoppingBag, CircleNotch } from "@phosphor-icons/react";
import { signIn, signUp, requestReset, updatePassword } from "../lib/actions";
import { initialAuthState } from "../lib/validation";
import { PasswordField } from "./password-field";
import { Button } from "@/components/ui/button";

type Kind = "login" | "register" | "forgot" | "reset";
const actions = { login: signIn, register: signUp, forgot: requestReset, reset: updatePassword };
const labels = { login: "Sign in", register: "Create my account", forgot: "Send reset link", reset: "Save new password" };
export function AuthForm({ kind, enabled }: { kind: Kind; enabled: boolean }) {
  const {t}=useLocale();
  const [state, action, pending] = useActionState(actions[kind], initialAuthState);
  return <form action={action} className="auth-form">
    {kind === "register" && <><fieldset className="auth-mode"><legend>{t("How will you use Thrift Hub?","آپ تھرفٹ ہب کیسے استعمال کریں گے؟")}</legend><label><input type="radio" name="mode" value="buyer" defaultChecked /><span><ShoppingBag size={23} weight="duotone" aria-hidden="true"/><strong>{t("Buyer")}</strong><small>{t("Discover and save finds","اشیاء دیکھیں اور محفوظ کریں")}</small></span></label><label><input type="radio" name="mode" value="seller" /><span><Storefront size={23} weight="duotone" aria-hidden="true"/><strong>{t("Seller")}</strong><small>{t("Prepare to list items","اشیاء فروخت کرنے کی تیاری کریں")}</small></span></label></fieldset><label className="auth-field"><span>{t("Display name")}</span><input name="name" required minLength={2} maxLength={60} autoComplete="name" placeholder="Your name" /></label></>}
    {kind !== "reset" && <label className="auth-field"><span>{t("Email address")}</span><input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>}
    {kind !== "forgot" && <PasswordField create={kind !== "login"} />}
    {kind === "reset" && <PasswordField name="confirm" label="Confirm password" create />}
    {kind === "login" && <div className="otp-options"><Link className="auth-small-link" href="/forgot-password">{t("Forgot your password?")}</Link><Link className="auth-small-link" href="/login/otp">{t("Sign in with a code","کوڈ سے لاگ ان")}</Link></div>}
    {kind === "register" && <label className="auth-consent"><input required type="checkbox" name="rules"/><span>{t("I agree to the","میں متفق ہوں")} <Link href="/help/rules">{t("Marketplace rules")}</Link> {t("and understand this is a student prototype.","اور میں سمجھتا ہوں کہ یہ تعلیمی نمونہ ہے۔")}</span></label>}
    {!enabled && <p className="auth-feedback" role="status">Account services are not configured in this environment.</p>}
    {state.message && <p className="auth-feedback" data-success={!!state.success} role={state.success ? "status" : "alert"}>{state.message}</p>}
    <Button className="auth-submit" type="submit" disabled={pending || !enabled}>{pending ? <><CircleNotch className="auth-spinner" size={19} aria-hidden="true"/> Please wait</> : <>{t(labels[kind])} <ArrowUpRight size={19} data-motion="directional" aria-hidden="true"/></>}</Button>
    <p className="auth-switch">{kind === "login" ? <>{t("New here?","نئے ہیں؟")} <Link href="/register">{t("Create an account")}</Link></> : <> <Link href="/login">{t("Back to sign in")}</Link></>}</p>
  </form>;
}
