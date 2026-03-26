import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";
import { DEFAULT_PORTFOLIO_DATA } from "@/data/default-portfolio";
import { portfolioPayloadSchema } from "@/lib/domain/schemas";
import { getCurrentAppUser, mapAppUser } from "@/lib/domain/users";
import { TEMPLATE_LIBRARY, defaultTemplateId, getTemplateById } from "@/lib/templates/catalog";
import { PortfolioBundle, PortfolioRecord, TemplateDefinition } from "@/types/domain";

type DatabaseClient =
  | Awaited<ReturnType<typeof createServerSupabaseClient>>
  | ReturnType<typeof createServiceRoleSupabaseClient>;

type ProfileRow = {
  full_name: string;
  profession: string;
  bio: string;
  photo_url: string | null;
  contact_email: string;
  contact_whatsapp: string | null;
  contact_linkedin: string | null;
  contact_github: string | null;
  contact_instagram: string | null;
};

export const getCurrentPortfolioData = cache(async (): Promise<PortfolioRecord> => {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    return DEFAULT_PORTFOLIO_DATA;
  }

  return getPortfolioRecordByUserId(currentUser.id);
});

export const getCurrentTemplate = cache(async (): Promise<TemplateDefinition> => {
  const currentUser = await getCurrentAppUser();
  return getTemplateById(currentUser?.templateId || defaultTemplateId);
});

export async function getTemplateList() {
  return TEMPLATE_LIBRARY;
}

export async function getPortfolioByUsername(username: string): Promise<PortfolioBundle | null> {
  const supabase = createServiceRoleSupabaseClient();
  const { data: userRow, error: userError } = await supabase
    .from("users")
    .select("id,email,username,role,status,template_id")
    .eq("username", username)
    .single();

  if (userError || !userRow) {
    return null;
  }

  const appUser = mapAppUser(userRow);

  if (appUser.status !== "active") {
    return null;
  }

  const record = await getPortfolioRecordByUserId(appUser.id, supabase);

  return {
    user: appUser,
    template: getTemplateById(appUser.templateId),
    ...record,
  };
}

export async function saveCurrentUserPortfolio(payload: unknown) {
  const parsed = portfolioPayloadSchema.parse(payload);
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  const supabase = await createServerSupabaseClient();

  const { error: userError } = await supabase
    .from("users")
    .update({ template_id: parsed.templateId })
    .eq("id", currentUser.id);

  if (userError) {
    throw new Error(userError.message);
  }

  const { error: profileError } = await supabase.from("profiles").upsert({
    user_id: currentUser.id,
    full_name: parsed.profile.fullName,
    profession: parsed.profile.profession,
    bio: parsed.profile.bio,
    photo_url: parsed.profile.photoUrl,
    contact_email: parsed.contact.email,
    contact_whatsapp: parsed.contact.whatsapp,
    contact_linkedin: parsed.contact.linkedin,
    contact_github: parsed.contact.github,
    contact_instagram: parsed.contact.instagram,
  });

  if (profileError) {
    throw new Error(profileError.message);
  }

  await replaceCollection({
    supabase,
    table: "experiences",
    userId: currentUser.id,
    rows: parsed.experiences.map((item, index) => ({
      id: item.id,
      user_id: currentUser.id,
      company: item.company,
      position: item.position,
      duration: item.duration,
      description: item.description,
      sort_order: index,
    })),
  });

  await replaceCollection({
    supabase,
    table: "projects",
    userId: currentUser.id,
    rows: parsed.projects.map((item, index) => ({
      id: item.id,
      user_id: currentUser.id,
      name: item.name,
      description: item.description,
      tech_stack: item.techStack,
      link: item.link,
      image_url: item.imageUrl,
      sort_order: index,
    })),
  });

  await replaceCollection({
    supabase,
    table: "skills",
    userId: currentUser.id,
    rows: parsed.skills.map((item, index) => ({
      id: item.id,
      user_id: currentUser.id,
      name: item.name,
      sort_order: index,
    })),
  });

  return { savedAt: new Date().toLocaleTimeString("id-ID") };
}

async function getPortfolioRecordByUserId(
  userId: string,
  existingClient?: DatabaseClient,
): Promise<PortfolioRecord> {
  const supabase = existingClient ?? createServiceRoleSupabaseClient();

  const [profileRes, projectsRes, experiencesRes, skillsRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("user_id", userId).single<ProfileRow>(),
    supabase.from("projects").select("*").eq("user_id", userId).order("sort_order"),
    supabase.from("experiences").select("*").eq("user_id", userId).order("sort_order"),
    supabase.from("skills").select("*").eq("user_id", userId).order("sort_order"),
  ]);

  const profile = profileRes.data;

  return {
    profile: {
      fullName: profile?.full_name || DEFAULT_PORTFOLIO_DATA.profile.fullName,
      profession: profile?.profession || DEFAULT_PORTFOLIO_DATA.profile.profession,
      bio: profile?.bio || DEFAULT_PORTFOLIO_DATA.profile.bio,
      photoUrl: profile?.photo_url || DEFAULT_PORTFOLIO_DATA.profile.photoUrl,
    },
    contact: {
      email: profile?.contact_email || DEFAULT_PORTFOLIO_DATA.contact.email,
      whatsapp: profile?.contact_whatsapp || DEFAULT_PORTFOLIO_DATA.contact.whatsapp,
      linkedin: profile?.contact_linkedin || DEFAULT_PORTFOLIO_DATA.contact.linkedin,
      github: profile?.contact_github || DEFAULT_PORTFOLIO_DATA.contact.github,
      instagram: profile?.contact_instagram || DEFAULT_PORTFOLIO_DATA.contact.instagram,
    },
    experiences:
      experiencesRes.data?.map((item) => ({
        id: String(item.id),
        company: String(item.company),
        position: String(item.position),
        duration: String(item.duration),
        description: String(item.description),
      })) || DEFAULT_PORTFOLIO_DATA.experiences,
    projects:
      projectsRes.data?.map((item) => ({
        id: String(item.id),
        name: String(item.name),
        description: String(item.description),
        techStack: Array.isArray(item.tech_stack) ? item.tech_stack.map(String) : [],
        link: String(item.link || ""),
        imageUrl: String(item.image_url || ""),
      })) || DEFAULT_PORTFOLIO_DATA.projects,
    skills:
      skillsRes.data?.map((item) => ({
        id: String(item.id),
        name: String(item.name),
      })) || DEFAULT_PORTFOLIO_DATA.skills,
  };
}

async function replaceCollection({
  supabase,
  table,
  userId,
  rows,
}: {
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>;
  table: "experiences" | "projects" | "skills";
  userId: string;
  rows: Record<string, unknown>[];
}) {
  const { error: deleteError } = await supabase.from(table).delete().eq("user_id", userId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (!rows.length) {
    return;
  }

  const { error } = await supabase.from(table).insert(rows);

  if (error) {
    throw new Error(error.message);
  }
}
