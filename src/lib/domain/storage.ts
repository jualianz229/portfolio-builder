import { getCurrentAppUser } from "@/lib/domain/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function uploadAvatarFile(file: File) {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    throw new Error("Unauthorized");
  }

  const supabase = await createServerSupabaseClient();
  const extension = file.name.split(".").pop() || "jpg";
  const path = `avatars/${currentUser.id}-${Date.now()}.${extension}`;
  const { error } = await supabase.storage.from("portfolio-assets").upload(path, file, {
    upsert: true,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(path);

  return { url: data.publicUrl };
}
