"use client";

import { useFilters } from "@/hooks/useFilters";
import type { ArticleType } from "@/types/database";

type ActualitesFiltersProps = {
  typeOptions: [ArticleType, string][];
};

export function ActualitesFilters({ typeOptions }: ActualitesFiltersProps) {
  const { getFilter, setFilter, hasActiveFilters, clearFilters } = useFilters();

  const type   = getFilter("type") ?? "";
  const search = getFilter("search") ?? "";
  const active = hasActiveFilters();

  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap items-start">
      {/* Recherche */}
      <div className="relative flex-1 min-w-[220px]">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-200 text-sm" aria-hidden="true">
          🔍
        </span>
        <input
          type="search"
          placeholder="Rechercher un article…"
          value={search}
          onChange={(e) => setFilter("search", e.target.value || null)}
          className="h-11 w-full pl-9 pr-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          aria-label="Rechercher un article"
        />
      </div>

      {/* Filtre type */}
      <select
        value={type}
        onChange={(e) => setFilter("type", e.target.value || null)}
        className="h-11 px-3 pr-8 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors appearance-none cursor-pointer min-w-[180px]"
        aria-label="Filtrer par type de contenu"
      >
        <option value="">Tous les contenus</option>
        {typeOptions.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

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
