import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentAppUser } from "@/lib/domain/users";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/service";

const schema = z.object({
  role: z.enum(["super_admin", "admin", "member"]).optional(),
  membership: z.enum(["free", "paid"]).optional(),
  status: z.enum(["draft", "active", "expired"]).optional(),
});

type RouteProps = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, { params }: RouteProps) {
  try {
    const currentUser = await getCurrentAppUser();

    if (!currentUser || !["admin", "super_admin"].includes(currentUser.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
    }

    const { id } = await params;
    const supabase = createServiceRoleSupabaseClient();
    const { data: targetRow, error: targetError } = await supabase
      .from("users")
      .select("id,email,username,role,membership,status,template_id")
      .eq("id", id)
      .single();

    if (targetError || !targetRow) {
      return NextResponse.json({ error: "User tidak ditemukan." }, { status: 404 });
    }

    if (currentUser.role === "admin" && targetRow.role !== "member") {
      return NextResponse.json({ error: "Admin hanya bisa mengubah akun member." }, { status: 403 });
    }

    if (parsed.data.role && currentUser.role !== "super_admin") {
      return NextResponse.json({ error: "Hanya super admin yang bisa mengubah role." }, { status: 403 });
    }

    if (currentUser.role === "super_admin" && currentUser.id === id && parsed.data.role) {
      return NextResponse.json({ error: "Super admin tidak bisa mengubah role dirinya sendiri." }, { status: 403 });
    }

    if (!parsed.data.role && !parsed.data.membership && !parsed.data.status) {
      return NextResponse.json({ error: "Tidak ada perubahan yang dikirim." }, { status: 400 });
    }

    const { error } = await supabase
      .from("users")
      .update({
        ...(parsed.data.role ? { role: parsed.data.role } : {}),
        ...(parsed.data.membership ? { membership: parsed.data.membership } : {}),
        ...(parsed.data.status ? { status: parsed.data.status } : {}),
      })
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
