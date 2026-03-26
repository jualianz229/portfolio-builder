type EnvKey =
  | "NEXT_PUBLIC_URL_SUPABASE_PUBLIK"
  | "NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE"
  | "KUNCI_SERVER_SUPABASE_RAHASIA"
  | "KUNCI_SERVER_MIDTRANS"
  | "URL_SNAP_MIDTRANS";

function pickEnv(...keys: string[]) {
  for (const key of keys) {
    const value = process.env[key];

    if (value) {
      return value;
    }
  }

  return undefined;
}

export function getOptionalServerEnv() {
  return {
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK: pickEnv(
      "NEXT_PUBLIC_URL_SUPABASE_PUBLIK",
      "NEXT_PUBLIC_SUPABASE_URL",
    ),
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE: pickEnv(
      "NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    ),
    KUNCI_SERVER_SUPABASE_RAHASIA: pickEnv(
      "KUNCI_SERVER_SUPABASE_RAHASIA",
      "SUPABASE_SERVICE_ROLE_KEY",
    ),
    KUNCI_SERVER_MIDTRANS: pickEnv("KUNCI_SERVER_MIDTRANS", "MIDTRANS_SERVER_KEY"),
    URL_SNAP_MIDTRANS:
      pickEnv("URL_SNAP_MIDTRANS", "MIDTRANS_SNAP_BASE_URL") ||
      "https://app.sandbox.midtrans.com/snap/v1",
  };
}

export function getPublicBrowserEnv() {
  const {
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
  } = getOptionalServerEnv();

  if (!NEXT_PUBLIC_URL_SUPABASE_PUBLIK || !NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE) {
    throw new Error("Missing public Supabase environment variables.");
  }

  return {
    NEXT_PUBLIC_URL_SUPABASE_PUBLIK,
    NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE,
  };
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
