import { createClient } from "@supabase/supabase-js";
import { getRequiredServerEnv } from "@/lib/utils/env";

export function createServiceRoleSupabaseClient() {
  const { NEXT_PUBLIC_URL_SUPABASE_PUBLIK, KUNCI_SERVER_SUPABASE_RAHASIA } =
    getRequiredServerEnv([
      "NEXT_PUBLIC_URL_SUPABASE_PUBLIK",
      "KUNCI_SERVER_SUPABASE_RAHASIA",
    ]);

  return createClient(
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    KUNCI_SERVER_SUPABASE_RAHASIA,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );
}
