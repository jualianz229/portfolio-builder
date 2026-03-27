import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { saveCurrentUserPortfolio } from "@/lib/domain/portfolio";
import { portfolioPayloadSchema } from "@/lib/domain/schemas";
import { getCurrentAppUser } from "@/lib/domain/users";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = portfolioPayloadSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Payload editor tidak valid.", issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const currentUser = await getCurrentAppUser();
    const result = await saveCurrentUserPortfolio(parsed.data);

    if (currentUser?.username) {
      revalidatePath(`/s/${currentUser.username}`);
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/editor");

    return NextResponse.json({ ok: true, savedAt: result.savedAt });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Gagal menyimpan data portfolio.",
      },
      { status: 500 },
    );
  }
}
