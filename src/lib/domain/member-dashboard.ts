import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getCurrentAppUser } from "@/lib/domain/users";
import { getCurrentUserCustomDomains } from "@/lib/domain/custom-domains";

type PaymentRow = {
  id: string;
  order_id: string;
  amount: number;
  status: string;
  provider: string;
  created_at: string;
};

export async function getCurrentUserPayments() {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    return [] as PaymentRow[];
  }

  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("payments")
    .select("id,order_id,amount,status,provider,created_at")
    .eq("user_id", currentUser.id)
    .order("created_at", { ascending: false });

  return (data || []) as PaymentRow[];
}

export async function getCurrentUserAnalyticsSnapshot() {
  const [currentUser, domains, payments] = await Promise.all([
    getCurrentAppUser(),
    getCurrentUserCustomDomains(),
    getCurrentUserPayments(),
  ]);

  return {
    currentUser,
    domains,
    payments,
    verifiedDomainCount: domains.filter((domain) => domain.status === "verified").length,
    pendingDomainCount: domains.filter((domain) => domain.status !== "verified").length,
    paidPayments: payments.filter((payment) =>
      ["paid", "settlement", "capture"].includes(payment.status),
    ),
  };
}
