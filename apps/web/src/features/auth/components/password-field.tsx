"use client";
import { useLocale } from "@/features/locale/locale-provider";
import { useState } from "react";
import { Eye, EyeSlash } from "@phosphor-icons/react";

export function PasswordField({ name = "password", label = "Password", create = false }: { name?: string; label?: string; create?: boolean }) {
  const {t}=useLocale();
  const [visible, setVisible] = useState(false);
  return <label className="auth-field"><span>{t(label)}</span><span className="auth-password"><input name={name} type={visible ? "text" : "password"} required minLength={create ? 12 : 1} maxLength={128} autoComplete={create ? "new-password" : "current-password"} placeholder={create ? t("At least 12 characters","کم از کم بارہ حروف") : t("Your password","آپ کا پاس ورڈ")} /><button type="button" aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? <EyeSlash size={22} aria-hidden="true"/> : <Eye size={22} aria-hidden="true"/>}</button></span></label>;
}
