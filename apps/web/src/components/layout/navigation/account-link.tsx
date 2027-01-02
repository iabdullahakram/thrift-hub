import Link from "next/link";
import { UserCircle } from "@phosphor-icons/react/dist/ssr";
export function GuestAccountLink() { return <Link href="/login" className="nav-action nav-account" aria-label="Sign in" title="Sign in"><UserCircle size={25} aria-hidden="true"/></Link>; }
export function SignedInAccountLink() { return <Link href="/account" className="nav-action nav-account" aria-label="Your account" title="Your account"><UserCircle size={25} weight="fill" aria-hidden="true"/></Link>; }
