"use server";

import { redirect } from "next/navigation";
import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { ensureUserRecord } from "@/lib/domain/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { defaultTemplateId, getTemplateById } from "@/lib/templates/catalog";
import { slugifyUsername } from "@/lib/utils/domain";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    throw new Error(error.message);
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

  redirect("/dashboard");
}

export async function registerAction(formData: FormData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const username = slugifyUsername(String(formData.get("username") || ""));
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
    throw new Error(error.message);
  }

  if (data.user) {
    const { error: userError } = await supabase.from("users").upsert({
      id: data.user.id,
      email,
      username,
      role: "user",
      status: "draft",
      template_id: templateId,
    });

    if (userError) {
      throw new Error(userError.message);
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
      throw new Error(profileError.message);
    }
  }

  redirect("/dashboard");
}
