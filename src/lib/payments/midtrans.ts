import crypto from "node:crypto";
import { getBaseUrl, getPublicPortfolioUrl } from "@/lib/utils/domain";
import { getRequiredServerEnv } from "@/lib/utils/env";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";
import { AppUser } from "@/types/domain";

export async function createMidtransTransaction({
  amount,
  user,
}: {
  amount: number;
  user: AppUser;
}) {
  const { KUNCI_SERVER_MIDTRANS, URL_SNAP_MIDTRANS } = getRequiredServerEnv([
    "KUNCI_SERVER_MIDTRANS",
    "URL_SNAP_MIDTRANS",
  ]);

  const orderId = `lotus-${user.id}-${Date.now()}`;
  const response = await fetch(`${URL_SNAP_MIDTRANS}/transactions`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${KUNCI_SERVER_MIDTRANS}:`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: orderId,
        gross_amount: amount,
      },
      customer_details: {
        email: user.email,
        first_name: user.username,
      },
      item_details: [
        {
          id: "lotus-publish",
          price: amount,
          quantity: 1,
          name: "Portoku Publish",
        },
      ],
      callbacks: {
        finish: `${getBaseUrl()}/dashboard/publish`,
      },
      enabled_payments: ["qris"],
      custom_field1: getPublicPortfolioUrl(user.username),
    }),
  });

  const payload = (await response.json()) as Record<string, unknown>;

  if (!response.ok) {
    throw new Error(String(payload.error_messages || "Midtrans transaction gagal dibuat."));
  }

  const supabase = createServiceRoleSupabaseClient();
  await supabase.from("payments").insert({
    user_id: user.id,
    order_id: orderId,
    amount,
    status: "pending",
    provider: "midtrans",
    raw_payload: payload,
  });

  return payload;
}

export async function handleMidtransWebhook(body: string) {
  const { KUNCI_SERVER_MIDTRANS } = getRequiredServerEnv(["KUNCI_SERVER_MIDTRANS"]);
  const payload = JSON.parse(body) as {
    order_id: string;
    status_code: string;
    gross_amount: string;
    signature_key: string;
    transaction_status: string;
  };

  const expectedSignature = crypto
    .createHash("sha512")
    .update(
      `${payload.order_id}${payload.status_code}${payload.gross_amount}${KUNCI_SERVER_MIDTRANS}`,
    )
    .digest("hex");

  if (payload.signature_key !== expectedSignature) {
    throw new Error("Signature Midtrans tidak valid.");
  }

  const supabase = createServiceRoleSupabaseClient();
  const { data: payment } = await supabase
    .from("payments")
    .select("id,user_id")
    .eq("order_id", payload.order_id)
    .single();

  if (!payment) {
    throw new Error("Pembayaran tidak ditemukan.");
  }

  const nextStatus =
    payload.transaction_status === "settlement" || payload.transaction_status === "capture"
      ? "paid"
      : payload.transaction_status;

  await supabase
    .from("payments")
    .update({ status: nextStatus, raw_payload: payload })
    .eq("id", payment.id);

  if (nextStatus === "paid") {
    await supabase
      .from("users")
      .update({ status: "active", membership: "paid" })
      .eq("id", payment.user_id);
  }
}
