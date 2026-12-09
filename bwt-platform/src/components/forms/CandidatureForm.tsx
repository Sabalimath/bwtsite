"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { DOMAINS } from "@/lib/constants/domains";

const EXPERIENCE_LEVELS = [
  { value: "etudiante",    label: "Étudiante" },
  { value: "debutante",   label: "Débutante (moins de 2 ans d'expérience)" },
  { value: "intermediaire", label: "Intermédiaire (2 à 5 ans)" },
  { value: "experte",      label: "Experte (5 ans et plus)" },
] as const;

const HOW_FOUND_OPTIONS = [
  { value: "reseaux_sociaux", label: "Réseaux sociaux" },
  { value: "bouche_a_oreille", label: "Bouche à oreille" },
  { value: "evenement",       label: "Un événement" },
  { value: "recherche",       label: "Recherche internet" },
  { value: "recommandation",  label: "Recommandation d'une membre" },
  { value: "autre",           label: "Autre" },
];

type Step = 1 | 2;

type FormData = {
  // Étape 1
  first_name: string;
  last_name: string;
  email: string;
  country: string;
  city: string;
  // Étape 2
  domain: string;
  experience_level: string;
  bio: string;
  linkedin_url: string;
  how_found_bwt: string;
  motivation: string;
  cgu_accepted: boolean;
  consent_data: boolean;
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const INITIAL_FORM: FormData = {
  first_name: "",
  last_name: "",
  email: "",
  country: "",
  city: "",
  domain: "",
  experience_level: "",
  bio: "",
  linkedin_url: "",
  how_found_bwt: "",
  motivation: "",
  cgu_accepted: false,
  consent_data: false,
};

function validateStep1(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.first_name.trim() || data.first_name.trim().length < 2)
    errors.first_name = "Le prénom doit contenir au moins 2 caractères.";
  if (!data.last_name.trim() || data.last_name.trim().length < 2)
    errors.last_name = "Le nom doit contenir au moins 2 caractères.";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Adresse email invalide.";
  if (!data.country.trim())
    errors.country = "Veuillez indiquer votre pays de résidence.";
  return errors;
}

function validateStep2(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.domain)
    errors.domain = "Veuillez sélectionner votre domaine principal.";
  if (!data.experience_level)
    errors.experience_level = "Veuillez sélectionner votre niveau.";
  if (!data.bio.trim() || data.bio.trim().length < 50)
    errors.bio = "Décrivez votre parcours en au moins 50 caractères.";
  if (!data.motivation.trim() || data.motivation.trim().length < 100)
    errors.motivation = "Décrivez votre motivation en au moins 100 caractères.";
  if (!data.cgu_accepted)
    errors.cgu_accepted = "Vous devez accepter les conditions d'utilisation.";
  if (!data.consent_data)
    errors.consent_data = "Le consentement au traitement des données est requis.";
  return errors;
}

export function CandidatureForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const e = { ...prev }; delete e[field]; return e; });
  };

  const handleStep1 = () => {
    const errs = validateStep1(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateStep2(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setGlobalError(null);
    setIsPending(true);

    try {
      const res = await fetch("/api/candidature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name:       form.first_name.trim(),
          last_name:        form.last_name.trim(),
          email:            form.email.trim().toLowerCase(),
          country:          form.country.trim(),
          city:             form.city.trim() || undefined,
          domain:           form.domain,
          experience_level: form.experience_level,
          bio:              form.bio.trim(),
          linkedin_url:     form.linkedin_url.trim() || undefined,
          how_found_bwt:    form.how_found_bwt || undefined,
          motivation:       form.motivation.trim(),
        }),
      });

      if (res.ok) {
        router.push("/rejoindre/confirmation");
      } else {
        const body = await res.json().catch(() => ({}));
        if (res.status === 409) {
          setGlobalError("Une candidature est déjà associée à cet email.");
        } else {
          setGlobalError(body?.error ?? "Une erreur est survenue. Veuillez réessayer.");
        }
      }
    } catch {
      setGlobalError("Une erreur réseau est survenue. Veuillez vérifier votre connexion et réessayer.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={step === 1 ? (e) => { e.preventDefault(); handleStep1(); } : handleSubmit} noValidate>
      {globalError && (
        <Banner variant="error" className="mb-6">{globalError}</Banner>
      )}

      {/* ── ÉTAPE 1 : Informations personnelles ──────────── */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-charcoal-900 mb-1">
              Informations personnelles
            </h2>
            <p className="text-sm text-charcoal-400">
              Ces informations restent confidentielles et ne sont visibles que par l'équipe BWT.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Prénom"
              name="first_name"
              type="text"
              required
              autoComplete="given-name"
              value={form.first_name}
              onChange={(e) => update("first_name", e.target.value)}
              error={errors.first_name}
              placeholder="Votre prénom"
            />
            <Input
              label="Nom"
              name="last_name"
              type="text"
              required
              autoComplete="family-name"
              value={form.last_name}
              onChange={(e) => update("last_name", e.target.value)}
              error={errors.last_name}
              placeholder="Votre nom"
            />
          </div>

          <Input
            label="Adresse email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            error={errors.email}
            placeholder="votre@email.com"
            hint="Cette adresse ne sera jamais rendue publique."
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Pays de résidence"
              name="country"
              type="text"
              required
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              error={errors.country}
              placeholder="Ex. Bénin, France, Côte d'Ivoire…"
            />
            <Input
              label="Ville (optionnel)"
              name="city"
              type="text"
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="Votre ville"
            />
          </div>

          <div className="pt-4">
            <Button type="submit" variant="primary" size="lg" fullWidth>
              Continuer — Étape 2
            </Button>
          </div>
        </div>
      )}

      {/* ── ÉTAPE 2 : Profil professionnel ───────────────── */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-charcoal-900 mb-1">
              Profil professionnel
            </h2>
            <p className="text-sm text-charcoal-400">
              Ces informations aideront l'équipe à évaluer votre candidature.
            </p>
          </div>

          {/* Domaine */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="domain" className="text-sm font-medium text-charcoal-800">
              Domaine d'activité principal <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <select
              id="domain"
              name="domain"
              value={form.domain}
              onChange={(e) => update("domain", e.target.value)}
              className={[
                "h-11 w-full px-3.5 rounded-md border bg-white text-sm text-charcoal-800 appearance-none",
                "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors",
                errors.domain ? "border-error-500 bg-error-50" : "border-neutral-300",
              ].join(" ")}
              required
              aria-invalid={errors.domain ? "true" : undefined}
            >
              <option value="">Sélectionner un domaine</option>
              {DOMAINS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.domain && (
              <p className="text-xs text-error-700 flex items-center gap-1" role="alert">
                <span aria-hidden="true">✗</span> {errors.domain}
              </p>
            )}
          </div>

          {/* Niveau d'expérience */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="experience_level" className="text-sm font-medium text-charcoal-800">
              Niveau d'expérience <span className="text-rose-500" aria-hidden="true">*</span>
            </label>
            <select
              id="experience_level"
              name="experience_level"
              value={form.experience_level}
              onChange={(e) => update("experience_level", e.target.value)}
              className={[
                "h-11 w-full px-3.5 rounded-md border bg-white text-sm text-charcoal-800 appearance-none",
                "focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors",
                errors.experience_level ? "border-error-500 bg-error-50" : "border-neutral-300",
              ].join(" ")}
              required
              aria-invalid={errors.experience_level ? "true" : undefined}
            >
              <option value="">Sélectionner un niveau</option>
              {EXPERIENCE_LEVELS.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
            {errors.experience_level && (
              <p className="text-xs text-error-700 flex items-center gap-1" role="alert">
                <span aria-hidden="true">✗</span> {errors.experience_level}
              </p>
            )}
          </div>

          {/* Parcours */}
          <Textarea
            label="Description courte de votre parcours"
            id="bio"
            name="bio"
            required
            rows={4}
            maxLength={1000}
            currentLength={form.bio.length}
            value={form.bio}
            onChange={(e) => update("bio", e.target.value)}
            error={errors.bio}
            hint="Minimum 50 caractères. Décrivez votre formation, vos expériences, vos projets."
            placeholder="Je suis développeuse web depuis 3 ans, spécialisée en React et Node.js…"
          />

          {/* LinkedIn */}
          <Input
            label="Lien LinkedIn ou profil professionnel (optionnel)"
            name="linkedin_url"
            type="url"
            value={form.linkedin_url}
            onChange={(e) => update("linkedin_url", e.target.value)}
            placeholder="https://linkedin.com/in/votre-profil"
          />

          {/* Comment connue BWT */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="how_found_bwt" className="text-sm font-medium text-charcoal-800">
              Comment avez-vous connu BWT ? (optionnel)
            </label>
            <select
              id="how_found_bwt"
              name="how_found_bwt"
              value={form.how_found_bwt}
              onChange={(e) => update("how_found_bwt", e.target.value)}
              className="h-11 w-full px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
            >
              <option value="">Choisir une option</option>
              {HOW_FOUND_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Motivation */}
          <Textarea
            label="Votre motivation à rejoindre BWT"
            id="motivation"
            name="motivation"
            required
            rows={5}
            maxLength={2000}
            currentLength={form.motivation.length}
            value={form.motivation}
            onChange={(e) => update("motivation", e.target.value)}
            error={errors.motivation}
            hint="Minimum 100 caractères. Qu'est-ce que vous espérez apporter et recevoir de la communauté ?"
            placeholder="Je souhaite rejoindre BWT car…"
          />

          {/* Consentements */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 space-y-4">
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.cgu_accepted}
                  onChange={(e) => update("cgu_accepted", e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-neutral-300 accent-rose-500 cursor-pointer flex-shrink-0"
                  aria-required="true"
                  aria-invalid={errors.cgu_accepted ? "true" : undefined}
                />
                <span className="text-sm text-charcoal-700">
                  J'accepte les{" "}
                  <a
                    href="/conditions-utilisation"
                    target="_blank"
                    className="text-rose-600 hover:text-rose-700 underline"
                  >
                    conditions d'utilisation
                  </a>{" "}
                  de BWT. <span className="text-rose-500" aria-hidden="true">*</span>
                </span>
              </label>
              {errors.cgu_accepted && (
                <p className="mt-1.5 ml-7 text-xs text-error-700" role="alert">
                  {errors.cgu_accepted}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent_data}
                  onChange={(e) => update("consent_data", e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-neutral-300 accent-rose-500 cursor-pointer flex-shrink-0"
                  aria-required="true"
                  aria-invalid={errors.consent_data ? "true" : undefined}
                />
                <span className="text-sm text-charcoal-700">
                  Je consens au traitement de mes données personnelles par l'équipe BWT dans le cadre
                  de l'examen de ma candidature, conformément à la{" "}
                  <a
                    href="/politique-de-confidentialite"
                    target="_blank"
                    className="text-rose-600 hover:text-rose-700 underline"
                  >
                    politique de confidentialité
                  </a>
                  . <span className="text-rose-500" aria-hidden="true">*</span>
                </span>
              </label>
              {errors.consent_data && (
                <p className="mt-1.5 ml-7 text-xs text-error-700" role="alert">
                  {errors.consent_data}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => { setStep(1); setErrors({}); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="h-12 px-5 rounded-md border border-neutral-200 text-sm font-medium text-charcoal-600 hover:bg-neutral-100 transition-colors"
            >
              ← Étape précédente
            </button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isPending}
              className="flex-1"
            >
              {isPending ? "Envoi en cours…" : "Soumettre ma candidature"}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
