import { AppUser } from "@/types/domain";
import { getAccountLabel } from "@/lib/domain/access";

export function formatRole(role: AppUser["role"]) {
  if (role === "super_admin") return "Super Admin";
  if (role === "admin") return "Admin";
  return "Member";
}

export function formatMembership(membership: AppUser["membership"]) {
  return membership === "paid" ? "Paid Member" : "Free Member";
}

export function formatStatus(status: AppUser["status"]) {
  if (status === "active") return "Active";
  if (status === "expired") return "Expired";
  return "Draft";
}

export function formatAccountLevel(appUser: AppUser) {
  return getAccountLabel(appUser);
}
