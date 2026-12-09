export const DOMAINS = [
  "Développement Web",
  "Développement Mobile",
  "Data Science / IA",
  "Design UX/UI",
  "Cybersécurité",
  "Product Management",
  "DevOps / Cloud",
  "Marketing Digital",
  "Entrepreneuriat Tech",
  "Systèmes & Réseaux",
  "No-code / Low-code",
  "Jeu vidéo",
  "Autre",
] as const;

export type Domain = (typeof DOMAINS)[number];
