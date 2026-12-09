"use client";

import { useFilters } from "@/hooks/useFilters";
import type { OpportunityType } from "@/types/database";

type OpportunitesFiltersProps = {
  typeLabels: [OpportunityType, string][];
};

export function OpportunitesFilters({ typeLabels }: OpportunitesFiltersProps) {
  const { getFilter, setFilter, clearFilters, hasActiveFilters } = useFilters();

  const type    = getFilter("type") ?? "";
  const search  = getFilter("search") ?? "";
  const country = getFilter("country") ?? "";
  const archives = getFilter("archives") ?? "";
  const active  = hasActiveFilters();

  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap items-start">
      {/* Recherche */}
      <div className="relative flex-1 min-w-[220px]">
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-200 text-sm"
          aria-hidden="true"
        >
          🔍
        </span>
        <input
          type="search"
          placeholder="Rechercher une opportunité…"
          value={search}
          onChange={(e) => setFilter("search", e.target.value || null)}
          className="h-11 w-full pl-9 pr-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          aria-label="Rechercher une opportunité"
        />
      </div>

      {/* Filtre type */}
      <select
        value={type}
        onChange={(e) => setFilter("type", e.target.value || null)}
        className="h-11 px-3 pr-8 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors appearance-none cursor-pointer min-w-[180px]"
        aria-label="Filtrer par type"
      >
        <option value="">Tous les types</option>
        {typeLabels.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      {/* Filtre pays */}
      <input
        type="text"
        placeholder="Pays / Région"
        value={country}
        onChange={(e) => setFilter("country", e.target.value || null)}
        className="h-11 px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors min-w-[160px]"
        aria-label="Filtrer par pays"
      />

      {/* Toggle archives */}
      <label className="flex items-center gap-2 h-11 px-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-600 cursor-pointer hover:border-neutral-300 transition-colors">
        <input
          type="checkbox"
          checked={archives === "1"}
          onChange={(e) => setFilter("archives", e.target.checked ? "1" : null)}
          className="accent-rose-500"
          aria-label="Inclure les opportunités expirées"
        />
        Archives
      </label>

      {/* Effacer */}
      {active && (
        <button
          onClick={clearFilters}
          className="h-11 px-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-400 hover:text-charcoal-800 hover:border-neutral-300 transition-colors whitespace-nowrap"
          aria-label="Effacer tous les filtres"
        >
          Effacer ×
        </button>
      )}
    </div>
  );
}
