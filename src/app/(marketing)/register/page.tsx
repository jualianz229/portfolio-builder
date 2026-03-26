import { AuthCard } from "@/components/forms/auth-card";
import { registerAction } from "@/lib/auth/actions";
import { getTemplateById } from "@/lib/templates/catalog";

export const dynamic = "force-dynamic";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const params = await searchParams;
  const selectedTemplate = params.template ? getTemplateById(params.template) : null;

  return (
    <AuthCard
      title="Buat akun LOTUS"
      description="Mulai dengan template bawaan, lalu personalisasi konten portfolio Anda dari dashboard."
      actionLabel="Daftar"
      footerLabel="Sudah punya akun?"
      footerHref="/login"
      footerAction="Masuk"
      includeUsername
      selectedTemplateId={selectedTemplate?.id}
      selectedTemplateName={selectedTemplate?.name}
      action={registerAction}
    />
  );
}
