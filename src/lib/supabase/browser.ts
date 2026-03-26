import { createBrowserClient } from "@supabase/ssr";
import { getPublicBrowserEnv } from "@/lib/utils/env";

export function createBrowserSupabaseClient() {
  const {
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
  } = getPublicBrowserEnv();

  return createBrowserClient(
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
  );
}
