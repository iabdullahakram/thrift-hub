import Link from "next/link";
import { UserCircle } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
export function GuestAccountLink() { return <Link href="/login" className="nav-action nav-account" aria-label="Sign in" title="Sign in"><UserCircle size={25} aria-hidden="true"/></Link>; }
export async function AccountLink() { const supabase = await createClient(); if (!supabase) return <GuestAccountLink/>; const { data: { user } } = await supabase.auth.getUser(); return user ? <Link href="/account" className="nav-action nav-account" aria-label="Your account" title="Your account"><UserCircle size={25} weight="fill" aria-hidden="true"/></Link> : <GuestAccountLink/>; }
