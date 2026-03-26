import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentAppUser } from "@/lib/domain/users";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";

const schema = z.object({
  status: z.enum(["draft", "active", "expired"]),
});

type RouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: RouteProps) {
  try {
    const currentUser = await getCurrentAppUser();

    if (!currentUser || currentUser.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
    }

    const { id } = await params;
    const supabase = createServiceRoleSupabaseClient();
    const { error } = await supabase
      .from("users")
      .update({ status: parsed.data.status })
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Gagal update user." },
      { status: 500 },
    );
  }
}
