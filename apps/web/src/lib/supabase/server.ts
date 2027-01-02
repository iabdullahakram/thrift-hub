import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { supabaseConfig } from "./config";

export async function createClient() {
  const config = supabaseConfig();
  if (!config) return null;
  const store = await cookies();
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(entries) {
        try { entries.forEach(({ name, value, options }) => store.set(name, value, options)); }
        catch { /* Server Components cannot write; the proxy refreshes cookies. */ }
      },
    },
  });
}
