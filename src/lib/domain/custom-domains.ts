import { resolve4, resolveCname } from "node:dns/promises";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";
import { getCurrentAppUser } from "@/lib/domain/users";
import { CustomDomainRecord, CustomDomainStatus } from "@/types/domain";

const DEFAULT_DNS_TARGET = "cname.vercel-dns.com";
const FALLBACK_IPS = new Set(["76.76.21.21"]);

type CustomDomainRow = {
  id: string;
  domain: string;
  status: CustomDomainStatus;
  dns_target: string;
  verification_message: string;
  created_at: string;
  updated_at: string;
};

export async function getCurrentUserCustomDomains() {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    return [] satisfies CustomDomainRecord[];
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("custom_domains")
    .select("*")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false });

  return (data || []).map(mapCustomDomain);
}

export async function saveCustomDomain(domainInput: string) {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  const domain = normalizeDomain(domainInput);

  if (!domain) {
    throw new Error("Domain wajib diisi.");
  }

  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
    throw new Error("Format domain tidak valid.");
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("custom_domains")
    .upsert(
      {
        user_id: currentUser.id,
        domain,
        status: "draft",
        dns_target: DEFAULT_DNS_TARGET,
        verification_message: `Arahkan CNAME ${domain} ke ${DEFAULT_DNS_TARGET}, lalu klik verifikasi.`,
      },
      { onConflict: "domain" },
    )
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Gagal menyimpan domain.");
  }

  return mapCustomDomain(data);
}

export async function verifyCurrentUserCustomDomain(domainInput: string) {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  const domain = normalizeDomain(domainInput);
  const result = await verifyDomainDns(domain);
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("custom_domains")
    .update({
      status: result.status,
      verification_message: result.message,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", currentUser.id)
    .eq("domain", domain)
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Gagal memperbarui status domain.");
  }

  return mapCustomDomain(data);
}

export async function getPlatformStats() {
  try {
    const supabase = createServiceRoleSupabaseClient();
    const [{ count: activeUsers }, { count: verifiedDomains }, { data: liveExamples }] =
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
          .limit(3),
      ]);

    return {
      activeUsers: activeUsers || 0,
      verifiedDomains: verifiedDomains || 0,
      liveExamples:
        liveExamples?.map((item) => ({
          username: String(item.username),
          templateId: String(item.template_id),
        })) || [],
    };
  } catch {
    return {
      activeUsers: 0,
      verifiedDomains: 0,
      liveExamples: [] as Array<{ username: string; templateId: string }>,
    };
  }
}

async function verifyDomainDns(domain: string) {
  try {
    const cnames = await resolveCname(domain);

    if (cnames.some((item) => item.replace(/\.$/, "") === DEFAULT_DNS_TARGET)) {
      return {
        status: "verified" as const,
        message: "DNS terverifikasi. Domain siap dipakai.",
      };
    }
  } catch {
    // noop
  }

  try {
    const ips = await resolve4(domain);

    if (ips.some((item) => FALLBACK_IPS.has(item))) {
      return {
        status: "verified" as const,
        message: "A record terdeteksi. Domain siap dipakai.",
      };
    }
  } catch {
    // noop
  }

  return {
    status: "pending_dns" as const,
    message: `DNS belum cocok. Arahkan domain ke ${DEFAULT_DNS_TARGET} lalu verifikasi ulang.`,
  };
}

function normalizeDomain(value: string) {
  return value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function mapCustomDomain(row: CustomDomainRow): CustomDomainRecord {
  return {
    id: row.id,
    domain: row.domain,
    status: row.status,
    dnsTarget: row.dns_target,
    verificationMessage: row.verification_message,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
