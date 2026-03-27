import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";

export type AdminDomainRow = {
  id: string;
  domain: string;
  status: string;
  dns_target: string;
  verification_message: string;
  created_at: string;
  updated_at: string;
  user: {
    email: string;
    username: string;
  } | null;
};

export type AdminPaymentRow = {
  id: string;
  order_id: string;
  amount: number;
  status: string;
  provider: string;
  created_at: string;
  user: {
    email: string;
    username: string;
  } | null;
};

export async function getAdminDomains() {
  const supabase = createServiceRoleSupabaseClient();
  const { data, error } = await supabase
    .from("custom_domains")
    .select("id,domain,status,dns_target,verification_message,created_at,updated_at,user:users(email,username)")
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((item) => ({
    ...item,
    user: Array.isArray(item.user) ? (item.user[0] ?? null) : item.user ?? null,
  })) as AdminDomainRow[];
}

export async function getAdminPayments() {
  const supabase = createServiceRoleSupabaseClient();
  const { data, error } = await supabase
    .from("payments")
    .select("id,order_id,amount,status,provider,created_at,user:users(email,username)")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((item) => ({
    ...item,
    user: Array.isArray(item.user) ? (item.user[0] ?? null) : item.user ?? null,
  })) as AdminPaymentRow[];
}
