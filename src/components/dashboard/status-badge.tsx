import { cn } from "@/lib/utils/cn";
import { UserStatus } from "@/types/domain";

const styles: Record<UserStatus, string> = {
  draft: "bg-amber-100 text-amber-800",
  active: "bg-emerald-100 text-emerald-800",
  expired: "bg-rose-100 text-rose-800",
};

export function StatusBadge({
  status,
  className,
}: Readonly<{ status: UserStatus; className?: string }>) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
