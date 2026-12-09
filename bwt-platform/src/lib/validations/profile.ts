import { z } from "zod";

const urlOptional = z
  .string()
  .url("URL invalide")
  .optional()
  .or(z.literal(""));

export const profileBasicSchema = z.object({
  first_name: z.string().min(2).max(50).trim(),
  last_name:  z.string().min(2).max(50).trim(),
  title:      z.string().max(100).trim().optional(),
  bio:        z.string().max(500, "La biographie ne doit pas dépasser 500 caractères").trim().optional(),
  avatar_url: z.string().url().optional().or(z.literal("")),
});

export const profileLocationSchema = z.object({
  country: z.string().optional(),
  city:    z.string().max(100).trim().optional(),
});

export const profileProfessionalSchema = z.object({
  domains:          z.array(z.string()).max(5, "Maximum 5 domaines"),
  skills:           z.array(z.string()).max(20, "Maximum 20 compétences"),
  experience_level: z
    .enum(["etudiante", "debutante", "intermediaire", "experte"])
    .optional(),
  is_available:     z.boolean(),
});

export const profileLinksSchema = z.object({
  linkedin_url:   urlOptional,
  github_url:     urlOptional,
  portfolio_url:  urlOptional,
  twitter_url:    urlOptional,
  other_url:      urlOptional,
  other_url_label: z.string().max(50).trim().optional(),
});

export const profilePrivacySchema = z.object({
  is_public_profile:  z.boolean(),
  show_full_name:     z.boolean(),
  show_city:          z.boolean(),
  show_email:         z.boolean(),
  show_availability:  z.boolean(),
  allow_contact_form: z.boolean(),
  allow_featured:     z.boolean(),
});

export const projectSchema = z.object({
  title:       z.string().min(1).max(100).trim(),
  description: z.string().max(300).trim().optional(),
  url:         urlOptional,
  sort_order:  z.number().int().min(0).max(4),
});

export type ProfileBasicInput        = z.infer<typeof profileBasicSchema>;
export type ProfileLocationInput     = z.infer<typeof profileLocationSchema>;
export type ProfileProfessionalInput = z.infer<typeof profileProfessionalSchema>;
export type ProfileLinksInput        = z.infer<typeof profileLinksSchema>;
export type ProfilePrivacyInput      = z.infer<typeof profilePrivacySchema>;
export type ProjectInput             = z.infer<typeof projectSchema>;
