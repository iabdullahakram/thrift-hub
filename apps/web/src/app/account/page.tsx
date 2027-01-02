import { CommerceLinks } from "@/features/commerce/components/commerce-links";
import { Suspense } from "react";
import { AccountDashboard } from "@/features/auth/components/account-dashboard";
export const metadata = { title: "Your account", robots: { index: false, follow: false } };
export default function AccountPage() { return <Suspense fallback={<div className="market-page account-page"><div className="account-banner"><h1>Your account</h1><p role="status">Checking your session…</p></div></div>}><AccountDashboard /><div className="market-page"><CommerceLinks/></div></Suspense>; }
