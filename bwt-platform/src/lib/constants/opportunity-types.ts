import type { OpportunityType } from "@/types/database";

export const OPPORTUNITY_TYPE_LABELS: Record<OpportunityType, string> = {
  emploi:             "Emploi",
  stage:              "Stage",
  formation:          "Formation",
  bourse:             "Bourse / Programme",
  concours:           "Concours / Hackathon",
  appel_candidatures: "Appel à candidatures",
  autre:              "Autre",
};

/** Couleurs Tailwind pour les badges de type d'opportunité */
export const OPPORTUNITY_TYPE_BADGE: Record<
  OpportunityType,
  { bg: string; text: string }
> = {
  emploi:             { bg: "bg-[#EDE9FE]", text: "text-[#5B21B6]" },
  stage:              { bg: "bg-[#E0F2FE]", text: "text-[#0369A1]" },
  formation:          { bg: "bg-[#ECFDF5]", text: "text-[#065F46]" },
  bourse:             { bg: "bg-[#FEF9C3]", text: "text-[#713F12]" },
  concours:           { bg: "bg-rose-50",   text: "text-rose-700" },
  appel_candidatures: { bg: "bg-neutral-100", text: "text-charcoal-600" },
  autre:              { bg: "bg-neutral-100", text: "text-charcoal-600" },
};
