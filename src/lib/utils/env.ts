type EnvKey =
  | "NEXT_PUBLIC_SUPABASE_URL"
  | "NEXT_PUBLIC_SUPABASE_ANON_KEY"
  | "SUPABASE_SERVICE_ROLE_KEY"
  | "MIDTRANS_SERVER_KEY"
  | "MIDTRANS_SNAP_BASE_URL";

export function getOptionalServerEnv() {
  return {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    MIDTRANS_SERVER_KEY: process.env.MIDTRANS_SERVER_KEY,
    MIDTRANS_SNAP_BASE_URL:
      process.env.MIDTRANS_SNAP_BASE_URL || "https://app.sandbox.midtrans.com/snap/v1",
  };
}

export function getPublicBrowserEnv() {
  const { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY } = getOptionalServerEnv();

  if (!NEXT_PUBLIC_SUPABASE_URL || !NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    throw new Error("Missing public Supabase environment variables.");
  }

  return { NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY };
}

export function getRequiredServerEnv<T extends EnvKey[]>(keys: T) {
  const env = getOptionalServerEnv();

  for (const key of keys) {
    if (!env[key]) {
      throw new Error(`Environment variable ${key} wajib diisi.`);
    }
  }

  return env as Record<T[number], string>;
}
