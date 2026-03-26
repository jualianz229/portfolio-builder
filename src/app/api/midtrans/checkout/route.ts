import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentAppUser } from "@/lib/domain/users";
import { createMidtransTransaction } from "@/lib/payments/midtrans";

const schema = z.object({
  amount: z.number().positive(),
});

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentAppUser();

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
    }

    const transaction = await createMidtransTransaction({
      amount: parsed.data.amount,
      user: currentUser,
    });

    return NextResponse.json(transaction);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal memulai pembayaran." },
      { status: 500 },
    );
  }
}
