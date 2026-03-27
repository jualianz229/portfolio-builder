import { AuthCard } from "@/components/forms/auth-card";
import { loginAction } from "@/lib/auth/actions";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <AuthCard
      title="Masuk ke dashboard"
      description="Buka kembali dashboard Anda untuk mengatur profil, karya, pengalaman, dan halaman website yang sedang Anda bangun."
      actionLabel="Masuk"
      footerLabel="Belum punya akun?"
      footerHref="/register"
      footerAction="Daftar sekarang"
      action={loginAction}
    />
  );
}
