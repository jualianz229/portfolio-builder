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
      title="Buat akun Portoku"
      description="Mulai dari tampilan yang sudah rapi, lalu sesuaikan identitas, karya, pengalaman, dan kontak profesional Anda dari satu dashboard."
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
