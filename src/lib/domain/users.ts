import { cache } from "react";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { APP_USER_COLUMNS } from "@/lib/domain/utils";
import { AppUser } from "@/types/domain";

export const getCurrentAppUser = cache(async (): Promise<AppUser | null> => {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("users")
    .select(APP_USER_COLUMNS)
    .eq("id", user.id)
    .single();

  if (error || !data) {
    return null;
  }

  return mapAppUser(data);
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
    role: (data.role as AppUser["role"]) ?? "user",
    status: (data.status as AppUser["status"]) ?? "draft",
    templateId: String(data.template_id),
  };
}
