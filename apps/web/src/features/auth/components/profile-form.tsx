"use client";
import { useLocale } from "@/features/locale/locale-provider";
import { useActionState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { saveProfile } from "../lib/actions";
import { initialAuthState, type AccountMode } from "../lib/validation";
import { Button } from "@/components/ui/button";
export function ProfileForm({ name, mode }: { name: string; mode: AccountMode }) {
  const {t}=useLocale();
  const [state, action, pending] = useActionState(saveProfile, initialAuthState);
  return <form action={action} className="auth-form"><label className="auth-field"><span>{t("Display name")}</span><input name="name" required minLength={2} maxLength={60} defaultValue={name} /></label><label className="auth-field"><span>{t("Account preference")}</span><select name="mode" defaultValue={mode}><option value="buyer">{t("Buyer")}</option><option value="seller">{t("Seller")}</option></select></label><p className="catalog-note">This preference does not grant moderator or administrator access. Seller listing tools are planned.</p>{state.message && <p className="auth-feedback" data-success={!!state.success} role={state.success ? "status" : "alert"}>{state.message}</p>}<Button type="submit" disabled={pending}>{pending ? t("Saving…","محفوظ ہو رہا ہے…") : t("Save profile")} <ArrowUpRight size={18} aria-hidden="true"/></Button></form>;
}
