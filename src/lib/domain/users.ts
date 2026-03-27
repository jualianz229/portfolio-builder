import { cache } from "react";
import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { APP_USER_COLUMNS } from "@/lib/domain/utils";
import { AppUser } from "@/types/domain";
import { defaultTemplateId } from "@/lib/templates/catalog";
import { slugifyUsername } from "@/lib/utils/domain";

export const getCurrentAppUser = cache(async (): Promise<AppUser | null> => {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const appUser = await ensureUserRecord({
    id: user.id,
    email: user.email || "",
    metadataUsername:
      typeof user.user_metadata?.username === "string"
        ? user.user_metadata.username
        : undefined,
  });

  return appUser;
});

export async function getAdminUsers(): Promise<AppUser[]> {
  const supabase = createServiceRoleSupabaseClient();
  const { data, error } = await supabase
    .from("users")
    .select(APP_USER_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map(mapAppUser);
}

export function mapAppUser(data: Record<string, unknown>): AppUser {
  return {
    id: String(data.id),
    email: String(data.email),
    username: String(data.username),
    role: (data.role as AppUser["role"]) ?? "member",
    membership: (data.membership as AppUser["membership"]) ?? "free",
    status: (data.status as AppUser["status"]) ?? "draft",
    templateId: String(data.template_id),
  };
}

export async function ensureUserRecord(input: {
  id: string;
  email: string;
  metadataUsername?: string;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: existingUser } = await supabase
    .from("users")
    .select(APP_USER_COLUMNS)
    .eq("id", input.id)
    .maybeSingle();

  if (existingUser) {
    await ensureProfileRecord(input.id);
    return mapAppUser(existingUser);
  }

  const username = buildUsername(input.email, input.metadataUsername);
  const role = buildRole(input.email);
  const membership: AppUser["membership"] = role === "member" ? "free" : "paid";
  const status: AppUser["status"] = role === "member" ? "draft" : "active";

  const { data: insertedUser, error: insertUserError } = await supabase
    .from("users")
    .upsert({
      id: input.id,
      email: input.email,
      username,
      role,
      membership,
      status,
      template_id: defaultTemplateId,
    })
    .select(APP_USER_COLUMNS)
    .single();

  if (insertUserError || !insertedUser) {
    return null;
  }

  await ensureProfileRecord(input.id);
  return mapAppUser(insertedUser);
}

async function ensureProfileRecord(userId: string) {
  const supabase = await createServerSupabaseClient();
  const { data: existingProfile } = await supabase
    .from("profiles")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existingProfile) {
    return;
  }

  await supabase.from("profiles").upsert({
    user_id: userId,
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
}

function buildUsername(email: string, metadataUsername?: string) {
  if (metadataUsername) {
    return slugifyUsername(metadataUsername);
  }

  const emailName = email.split("@")[0] || `user-${Date.now()}`;
  return slugifyUsername(emailName);
}

function buildRole(email: string): AppUser["role"] {
  const localPart = email.split("@")[0]?.toLowerCase() || "";

  if (localPart === "superadmin") {
    return "super_admin";
  }

  if (localPart === "admin") {
    return "admin";
  }

  return "member";
}
