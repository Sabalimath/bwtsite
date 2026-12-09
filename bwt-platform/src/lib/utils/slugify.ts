/**
 * Génère un slug URL-safe depuis une chaîne de caractères.
 * Gère les caractères accentués du français et des langues africaines.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[àáâãäå]/g, "a")
    .replace(/[èéêë]/g, "e")
    .replace(/[ìíîï]/g, "i")
    .replace(/[òóôõö]/g, "o")
    .replace(/[ùúûü]/g, "u")
    .replace(/[ýÿ]/g, "y")
    .replace(/[ç]/g, "c")
    .replace(/[ñ]/g, "n")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Génère un slug unique en ajoutant un suffixe aléatoire court.
 */
export function slugifyUnique(input: string, suffix?: string): string {
  const base = slugify(input);
  const sfx = suffix ?? Math.random().toString(36).slice(2, 8);
  return `${base}-${sfx}`;
}
