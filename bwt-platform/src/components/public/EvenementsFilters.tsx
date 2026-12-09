"use client";

import { useFilters } from "@/hooks/useFilters";

type EvenementsFiltersProps = {
  typeOptions: { value: string; label: string }[];
};

export function EvenementsFilters({ typeOptions }: EvenementsFiltersProps) {
  const { getFilter, setFilter, clearFilters, hasActiveFilters } = useFilters();

  const type   = getFilter("type") ?? "";
  const active = hasActiveFilters();

  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap items-start">
      {/* Filtre type d'événement */}
      <select
        value={type}
        onChange={(e) => setFilter("type", e.target.value || null)}
        className="h-11 px-3 pr-8 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors appearance-none cursor-pointer min-w-[180px]"
        aria-label="Filtrer par type d'événement"
      >
        <option value="">Tous les formats</option>
        {typeOptions.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {/* Effacer */}
      {active && (
        <button
          onClick={() => setFilter("type", null)}
          className="h-11 px-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-400 hover:text-charcoal-800 hover:border-neutral-300 transition-colors whitespace-nowrap"
          aria-label="Effacer le filtre"
        >
          Effacer ×
        </button>
      )}
    </div>
  );
}
