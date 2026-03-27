"use server";

import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { ensureUserRecord } from "@/lib/domain/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { defaultTemplateId, getTemplateById } from "@/lib/templates/catalog";
import { slugifyUsername } from "@/lib/utils/domain";

export type AuthActionState = {
  success: boolean;
  redirectTo?: string;
  formError?: string;
  fieldErrors?: {
    username?: string;
    email?: string;
    password?: string;
  };
};

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const fieldErrors = validateAuthFields({ email, password });

  if (fieldErrors.email || fieldErrors.password) {
    return {
      success: false,
      fieldErrors,
      formError: "Periksa kembali email dan password Anda.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      success: false,
      fieldErrors,
      formError: mapSupabaseAuthError(error.message),
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    await ensureUserRecord({
      id: user.id,
      email: user.email || email,
      metadataUsername:
        typeof user.user_metadata?.username === "string"
          ? user.user_metadata.username
          : undefined,
    });
  }

  return {
    success: true,
    redirectTo: "/dashboard",
  };
}

export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const username = slugifyUsername(String(formData.get("username") || ""));
  const fieldErrors = validateAuthFields({ email, password, username, isRegister: true });

  if (fieldErrors.username || fieldErrors.email || fieldErrors.password) {
    return {
      success: false,
      fieldErrors,
      formError: "Form pendaftaran belum valid. Mohon cek lagi input Anda.",
    };
  }

  const requestedTemplateId = String(formData.get("templateId") || "");
  const templateId = requestedTemplateId
    ? getTemplateById(requestedTemplateId).id
    : defaultTemplateId;
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  });

  if (error) {
    return {
      success: false,
      fieldErrors,
      formError: mapSupabaseAuthError(error.message),
    };
  }

  if (data.user) {
    const { error: userError } = await supabase.from("users").upsert({
      id: data.user.id,
      email,
      username,
      role: "member",
      membership: "free",
      status: "draft",
      template_id: templateId,
    });

    if (userError) {
      return {
        success: false,
        fieldErrors,
        formError: `Gagal membuat profil pengguna: ${userError.message}`,
      };
    }

    const { error: profileError } = await supabase.from("profiles").upsert({
      user_id: data.user.id,
      full_name: DEFAULT_PORTFOLIO_DATA.profile.fullName,
      profession: DEFAULT_PORTFOLIO_DATA.profile.profession,
      bio: DEFAULT_PORTFOLIO_DATA.profile.bio,
      photo_url: DEFAULT_PORTFOLIO_DATA.profile.photoUrl,
      contact_email: DEFAULT_PORTFOLIO_DATA.contact.email,
      contact_whatsapp: DEFAULT_PORTFOLIO_DATA.contact.whatsapp,
      contact_linkedin: DEFAULT_PORTFOLIO_DATA.contact.linkedin,
      contact_github: DEFAULT_PORTFOLIO_DATA.contact.github,
      contact_instagram: DEFAULT_PORTFOLIO_DATA.contact.instagram,
    });

    if (profileError) {
      return {
        success: false,
        fieldErrors,
        formError: `Gagal menyiapkan profil awal: ${profileError.message}`,
      };
    }
  }

  return {
    success: true,
    redirectTo: "/dashboard",
  };
}

function validateAuthFields({
  email,
  password,
  username,
  isRegister,
}: {
  email: string;
  password: string;
  username?: string;
  isRegister?: boolean;
}) {
  const fieldErrors: AuthActionState["fieldErrors"] = {};

  if (!email.trim()) {
    fieldErrors.email = "Email wajib diisi.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Format email tidak valid.";
  }

  if (!password) {
    fieldErrors.password = "Password wajib diisi.";
  } else if (password.length < 8) {
    fieldErrors.password = "Password minimal 8 karakter.";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/.test(password)
  ) {
    fieldErrors.password =
      "Password harus memakai huruf besar, huruf kecil, angka, dan simbol. Contoh pola: Ba#4xxxx";
  }

  if (isRegister) {
    if (!username?.trim()) {
      fieldErrors.username = "Username wajib diisi.";
    } else if (username.length < 3) {
      fieldErrors.username = "Username minimal 3 karakter.";
    } else if (!/^[a-z0-9-]+$/.test(username)) {
      fieldErrors.username =
        "Username hanya boleh berisi huruf kecil, angka, dan tanda minus.";
    }
  }

  return fieldErrors;
}

function mapSupabaseAuthError(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Email atau password salah. Pastikan akun sudah terdaftar dan password benar.";
  }

  if (normalized.includes("user already registered")) {
    return "Email ini sudah terdaftar. Silakan login atau gunakan email lain.";
  }

  if (normalized.includes("password should be at least")) {
    return "Password terlalu pendek. Gunakan minimal 8 karakter.";
  }

  if (normalized.includes("email not confirmed")) {
    return "Email belum terverifikasi. Cek inbox Anda atau matikan email confirmation di Supabase jika ingin login langsung.";
  }

  return `Autentikasi gagal: ${message}`;
}
