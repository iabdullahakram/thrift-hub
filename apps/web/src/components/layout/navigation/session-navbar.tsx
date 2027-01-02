import { createClient } from "@/lib/supabase/server";
import { Navbar } from "./navbar";
import { GuestAccountLink, SignedInAccountLink } from "./account-link";

export async function SessionNavbar() {
  const client = await createClient();
  const { data: { user } } = client ? await client.auth.getUser() : { data: { user: null } };
  return <Navbar authenticated={!!user?.email_confirmed_at} account={user ? <SignedInAccountLink/> : <GuestAccountLink/>}/>;
}
