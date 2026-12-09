/**
 * Utilitaires de formatage des dates en français.
 */

const locale = "fr-FR";

/** "15 janvier 2027" */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

/** "15 janv. 2027" */
export function formatDateShort(date: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

/** "15 janvier 2027 · 14h00" */
export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

/** Nombre de jours restants avant une date limite */
export function daysUntil(date: string | Date): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

/** "J-14" ou "Expiré" */
export function formatDeadline(date: string | Date): string {
  const days = daysUntil(date);
  if (days < 0) return "Expiré";
  if (days === 0) return "Aujourd'hui";
  if (days === 1) return "Demain";
  return `J-${days}`;
}

/** Vrai si la date est dépassée */
export function isExpired(date: string | Date): boolean {
  return daysUntil(date) < 0;
}

/** Urgence : vrai si la deadline est dans les 7 jours */
export function isUrgent(date: string | Date): boolean {
  const days = daysUntil(date);
  return days >= 0 && days <= 7;
}
