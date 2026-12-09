"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Banner } from "@/components/ui/Banner";
import { updateProfileProfessional } from "@/lib/actions/profile";
import { DOMAINS } from "@/lib/constants/domains";
import type { ActionResult } from "@/lib/actions/auth";
import type { Database } from "@/types/database";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

const EXPERIENCE_LEVELS = [
  { value: "etudiante",     label: "Étudiante" },
  { value: "debutante",     label: "Débutante (moins de 2 ans)" },
  { value: "intermediaire", label: "Intermédiaire (2 à 5 ans)" },
  { value: "experte",       label: "Experte (5 ans et plus)" },
];

export function ProfileProfessionalForm({ profile }: { profile: ProfileRow }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateProfileProfessional,
    null,
  );

  const [selectedDomains, setSelectedDomains] = useState<string[]>(profile.domains);
  const [skills,          setSkills]          = useState<string[]>(profile.skills);
  const [skillInput,      setSkillInput]       = useState("");

  const toggleDomain = (domain: string) => {
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((d) => d !== domain)
        : prev.length < 5 ? [...prev, domain] : prev,
    );
  };

  const addSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && skillInput.trim()) {
      e.preventDefault();
      const newSkill = skillInput.trim();
      if (!skills.includes(newSkill) && skills.length < 20) {
        setSkills((prev) => [...prev, newSkill]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  return (
    <form action={formAction} className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display text-lg font-bold text-charcoal-900 mb-1">
          Profil professionnel
        </h2>
        <p className="text-sm text-charcoal-400">
          Vos domaines d'activité, compétences et disponibilité.
        </p>
      </div>

      {state?.success && <Banner variant="success">{state.message}</Banner>}
      {state && !state.success && <Banner variant="error">{state.error}</Banner>}

      {/* Domaines — hidden inputs */}
      {selectedDomains.map((d) => (
        <input key={d} type="hidden" name="domains" value={d} />
      ))}

      {/* Domaines */}
      <div>
        <p className="text-sm font-medium text-charcoal-800 mb-2">
          Domaines d'activité <span className="text-charcoal-400 font-normal">(max 5)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map((domain) => {
            const selected = selectedDomains.includes(domain);
            return (
              <button
                key={domain}
                type="button"
                onClick={() => toggleDomain(domain)}
                className={[
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
                  selected
                    ? "bg-rose-500 text-white border-rose-500"
                    : "bg-white text-charcoal-600 border-neutral-200 hover:border-rose-200 hover:text-rose-700",
                  !selected && selectedDomains.length >= 5
                    ? "opacity-40 cursor-not-allowed"
                    : "",
                ].join(" ")}
                aria-pressed={selected}
              >
                {domain}
              </button>
            );
          })}
        </div>
        {selectedDomains.length === 0 && (
          <p className="text-xs text-charcoal-400 mt-2">Sélectionnez au moins un domaine.</p>
        )}
      </div>

      {/* Niveau d'expérience */}
      <div>
        <label htmlFor="experience_level" className="block text-sm font-medium text-charcoal-800 mb-1.5">
          Niveau d'expérience
        </label>
        <select
          id="experience_level"
          name="experience_level"
          defaultValue={profile.experience_level ?? ""}
          className="h-11 w-full max-w-xs px-3.5 rounded-md border border-neutral-300 bg-white text-sm text-charcoal-800 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
        >
          <option value="">Non renseigné</option>
          {EXPERIENCE_LEVELS.map((l) => (
            <option key={l.value} value={l.value}>{l.label}</option>
          ))}
        </select>
      </div>

      {/* Compétences — hidden inputs */}
      {skills.map((s) => (
        <input key={s} type="hidden" name="skills" value={s} />
      ))}

      {/* Compétences */}
      <div>
        <label htmlFor="skill-input" className="block text-sm font-medium text-charcoal-800 mb-1.5">
          Compétences <span className="text-charcoal-400 font-normal">(max 20)</span>
        </label>
        <div className="flex flex-wrap gap-2 p-3 border border-neutral-300 rounded-md bg-white min-h-[52px] focus-within:ring-2 focus-within:ring-rose-500/30 focus-within:border-rose-500 transition-colors">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 bg-neutral-100 text-charcoal-700 px-2.5 py-1 rounded-full text-xs font-medium"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                className="text-charcoal-400 hover:text-error-600 transition-colors"
                aria-label={`Supprimer ${skill}`}
              >
                ×
              </button>
            </span>
          ))}
          {skills.length < 20 && (
            <input
              id="skill-input"
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={addSkill}
              placeholder={skills.length === 0 ? "Tapez une compétence et appuyez sur Entrée…" : "Ajouter…"}
              className="flex-1 min-w-[140px] text-sm text-charcoal-800 outline-none placeholder:text-charcoal-200 bg-transparent"
            />
          )}
        </div>
        <p className="text-xs text-charcoal-400 mt-1">
          Séparez par Entrée ou virgule. Ex. React, Python, Figma…
        </p>
      </div>

      {/* Disponibilité */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          name="is_available"
          defaultChecked={profile.is_available}
          className="w-4 h-4 rounded border-neutral-300 accent-rose-500 cursor-pointer"
        />
        <div>
          <span className="text-sm font-medium text-charcoal-800">
            Je suis ouverte aux opportunités
          </span>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Un badge "Disponible" apparaîtra sur votre profil.
          </p>
        </div>
      </label>

      <Button type="submit" variant="primary" size="md" isLoading={isPending}>
        {isPending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}
