import { NextResponse } from "next/server";
import { verifyCurrentUserCustomDomain } from "@/lib/domain/custom-domains";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as { domain?: string };
    const domain = await verifyCurrentUserCustomDomain(String(payload.domain || ""));
    return NextResponse.json(domain);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Verifikasi domain gagal." },
      { status: 400 },
    );
  }
}
