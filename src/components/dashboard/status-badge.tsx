import { cn } from "@/lib/utils/cn";
import { UserStatus } from "@/types/domain";

const styles: Record<UserStatus, string> = {
  draft: "bg-[var(--portoku-paper)] text-[var(--portoku-steel)]",
  active: "bg-[var(--portoku-steel)] text-white",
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
