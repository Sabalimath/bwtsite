import type { Database } from "@/types/database";
import type { PublicProfile, PublicProject } from "@/types/models";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

/**
 * Filtre les données d'un profil selon ses paramètres de confidentialité.
 * Appliqué avant toute exposition publique (visiteur anonyme).
 */
export function toPublicProfile(
  profile: ProfileRow,
  projects: ProjectRow[],
  email?: string,
): PublicProfile {
  return {
    id: profile.id,
    slug: profile.slug,
    first_name: profile.first_name,
    last_name: profile.show_full_name ? profile.last_name : null,
    avatar_url: profile.avatar_url,
    title: profile.title,
    bio: profile.bio,
    domains: profile.domains,
    skills: profile.skills,
    country: profile.show_city ? profile.country : null,
    city: profile.show_city ? profile.city : null,
    is_available: profile.show_availability ? profile.is_available : null,
    experience_level: profile.experience_level,
    linkedin_url: profile.linkedin_url,
    github_url: profile.github_url,
    portfolio_url: profile.portfolio_url,
    twitter_url: profile.twitter_url,
    other_url: profile.other_url,
    other_url_label: profile.other_url_label,
    email: profile.show_email && email ? email : null,
    allow_contact_form: profile.allow_contact_form,
    projects: projects.map(toPublicProject),
  };
}

function toPublicProject(project: ProjectRow): PublicProject {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    url: project.url,
    image_url: project.image_url,
    sort_order: project.sort_order,
  };
}

/**
 * Génère les initiales d'un profil pour l'avatar fallback.
 */
export function getInitials(firstName: string, lastName?: string | null): string {
  const first = firstName.charAt(0).toUpperCase();
  const last = lastName ? lastName.charAt(0).toUpperCase() : "";
  return `${first}${last}`;
}
