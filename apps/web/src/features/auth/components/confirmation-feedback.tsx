"use client";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/features/locale/locale-provider";
export function ConfirmationFeedback(){const status=useSearchParams().get("confirmation"),{t}=useLocale();return status==="failed"?<p role="alert" className="auth-feedback">{t("That confirmation link is invalid or expired. Request a new link or sign in if already verified.","تصدیقی لنک ختم ہو گیا یا درست نہیں۔ دوبارہ لنک حاصل کریں۔")}</p>:null}
