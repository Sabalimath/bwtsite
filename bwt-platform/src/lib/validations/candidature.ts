import { z } from "zod";

export const candidatureSchema = z.object({
  // Étape 1 : Informations personnelles
  first_name: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères")
    .max(50, "Le prénom ne doit pas dépasser 50 caractères")
    .trim(),
  last_name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom ne doit pas dépasser 50 caractères")
    .trim(),
  email: z.string().email("Adresse email invalide").toLowerCase().trim(),
  country: z.string().min(1, "Veuillez sélectionner votre pays"),
  city: z.string().trim().optional(),

  // Étape 2 : Profil professionnel
  domain: z.string().min(1, "Veuillez sélectionner votre domaine principal"),
  experience_level: z.enum(
    ["etudiante", "debutante", "intermediaire", "experte"],
    { errorMap: () => ({ message: "Veuillez sélectionner votre niveau" }) },
  ),
  bio: z
    .string()
    .min(50, "Décrivez votre parcours en au moins 50 caractères")
    .max(1000, "La description ne doit pas dépasser 1 000 caractères")
    .trim(),
  linkedin_url: z
    .string()
    .url("URL LinkedIn invalide")
    .optional()
    .or(z.literal("")),
  how_found_bwt: z.string().trim().optional(),
  motivation: z
    .string()
    .min(100, "Décrivez votre motivation en au moins 100 caractères")
    .max(2000, "La motivation ne doit pas dépasser 2 000 caractères")
    .trim(),

  // Consentements
  cgu_accepted: z.literal(true, {
    errorMap: () => ({
      message: "Vous devez accepter les conditions d'utilisation",
    }),
  }),
  consent_data: z.literal(true, {
    errorMap: () => ({
      message: "Le consentement au traitement des données est requis",
    }),
  }),
});

export type CandidatureInput = z.infer<typeof candidatureSchema>;
