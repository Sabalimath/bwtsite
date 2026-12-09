import { z } from "zod";

export const contactSchema = z.object({
  full_name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100)
    .trim(),
  email: z.string().email("Adresse email invalide").toLowerCase().trim(),
  subject: z.enum(
    ["partenariat", "opportunite", "question", "autre"],
    { errorMap: () => ({ message: "Veuillez sélectionner un objet" }) },
  ),
  message: z
    .string()
    .min(20, "Le message doit contenir au moins 20 caractères")
    .max(2000, "Le message ne doit pas dépasser 2 000 caractères")
    .trim(),
  consent_data: z.literal(true, {
    errorMap: () => ({
      message: "Le consentement au traitement des données est requis",
    }),
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;
