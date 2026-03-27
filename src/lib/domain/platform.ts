import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";

export async function getPlatformOverview() {
  try {
    const supabase = createServiceRoleSupabaseClient();
    const [{ count: activeUsers }, { count: verifiedDomains }, { data: examples }] =
      await Promise.all([
        supabase.from("users").select("*", { count: "exact", head: true }).eq("status", "active"),
        supabase
          .from("custom_domains")
          .select("*", { count: "exact", head: true })
          .eq("status", "verified"),
        supabase
          .from("users")
          .select("username, template_id")
          .eq("status", "active")
          .order("created_at", { ascending: false })
          .limit(3),
      ]);

    return {
      activeUsers: activeUsers || 0,
      verifiedDomains: verifiedDomains || 0,
      examples:
        examples?.map((item) => ({
          username: String(item.username),
          templateId: String(item.template_id),
        })) || [],
    };
  } catch {
    return {
      activeUsers: 0,
      verifiedDomains: 0,
      examples: [] as Array<{ username: string; templateId: string }>,
    };
  }
}
