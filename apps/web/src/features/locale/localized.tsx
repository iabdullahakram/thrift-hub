"use client";
import { useLocale } from "./locale-provider";
export function Localized({en,ur}:{en:string;ur?:string}) {const {t}=useLocale();return <>{t(en,ur)}</>;}
