import { NextResponse } from "next/server";
import { handleMidtransWebhook } from "@/lib/payments/midtrans";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    await handleMidtransWebhook(body);

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Webhook gagal diproses." },
      { status: 500 },
    );
  }
}
