import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { getOptionalServerEnv } from "@/lib/utils/env";

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  const {
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
  } = getOptionalServerEnv();

  if (!NEXT_PUBLIC_URL_SUPABASE_PUBLIK || !NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE) {
    throw new Error("Supabase environment variables belum dikonfigurasi.");
  }

  return createServerClient(
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // In read-only Server Component renders, Next.js forbids cookie writes.
            // Supabase may still ask to persist refreshed auth cookies, so we ignore
            // those writes here and let Server Actions / Route Handlers handle them.
            try {
              cookieStore.set(name, value, options);
            } catch {}
          });
        },
      },
    },
  );
}
