import { AuthCard } from "@/components/forms/auth-card";
import { loginAction } from "@/lib/auth/actions";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <AuthCard
      title="Masuk ke dashboard"
      description="Gunakan email dan password untuk melanjutkan mengelola portfolio Anda."
      actionLabel="Masuk"
      footerLabel="Belum punya akun?"
      footerHref="/register"
      footerAction="Daftar sekarang"
      action={loginAction}
    />
  );
}
