import type { UserRole } from "@/types/database";

export const ROLE_LABELS: Record<UserRole, string> = {
  member:      "Membre active",
  moderator:   "Modératrice",
  super_admin: "Super-administratrice",
};

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  member:      1,
  moderator:   2,
  super_admin: 3,
};

export function hasRole(userRole: UserRole, minRole: UserRole): boolean {
  return (ROLE_HIERARCHY[userRole] ?? 0) >= (ROLE_HIERARCHY[minRole] ?? 0);
}
