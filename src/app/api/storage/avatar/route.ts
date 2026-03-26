import { NextResponse } from "next/server";
import { uploadAvatarFile } from "@/lib/domain/storage";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });
    }

    const result = await uploadAvatarFile(file);

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload avatar gagal." },
      { status: 500 },
    );
  }
}
