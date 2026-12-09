import type { UserRole } from "./database";

export type AuthSession = {
  user: {
    id: string;
    email: string;
  };
};

export type RouteAccess = {
  /** Rôle minimum requis pour accéder à la route */
  minRole: UserRole | "anonymous";
  /** URL de redirection si accès refusé */
  redirectTo: string;
};
