import { AppUser } from "@/types/domain";

export function isSuperAdmin(appUser: AppUser) {
  return appUser.role === "super_admin";
}

export function isAdmin(appUser: AppUser) {
  return appUser.role === "admin";
}

export function isAdminLike(appUser: AppUser) {
  return isSuperAdmin(appUser) || isAdmin(appUser);
}

export function isPaidMember(appUser: AppUser) {
  return appUser.membership === "paid";
}

export function getAccountLabel(appUser: AppUser) {
  if (isSuperAdmin(appUser)) return "Super Admin";
  if (isAdmin(appUser)) return "Admin";
  return isPaidMember(appUser) ? "Paid Member" : "Free Member";
}

export function canManageUsers(appUser: AppUser) {
  return isAdminLike(appUser);
}

export function canEditRoles(appUser: AppUser) {
  return isSuperAdmin(appUser);
}

export function canSeeAdminArea(appUser: AppUser) {
  return isAdminLike(appUser);
}

export function canUseCustomDomains(appUser: AppUser) {
  return isAdminLike(appUser) || isPaidMember(appUser);
}

export function canPublishFromDashboard(appUser: AppUser) {
  return isAdminLike(appUser) || appUser.membership === "free";
}

export function canEditTargetUser(actor: AppUser, target: AppUser) {
  if (actor.id === target.id) {
    return isSuperAdmin(actor);
  }

  if (isSuperAdmin(actor)) {
    return true;
  }

  if (isAdmin(actor)) {
    return target.role === "member";
  }

  return false;
}

export function canEditTargetRole(actor: AppUser, target: AppUser) {
  return isSuperAdmin(actor) && actor.id !== target.id;
}
