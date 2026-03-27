"use client";

import { useState } from "react";
import { LoaderCircle, LogOut } from "lucide-react";

export function LogoutButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogout() {
    setError(null);
    setPending(true);

    try {
      window.location.href = "/auth/sign-out";
    } catch {
      setPending(false);
      setError("Gagal logout. Coba lagi.");
    }
  }

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={handleLogout}
        disabled={pending}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" /> : <LogOut className="size-4" />}
        Keluar
      </button>
      {error ? <p className="mt-2 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}
