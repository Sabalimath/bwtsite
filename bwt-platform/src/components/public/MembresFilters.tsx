"use client";

import { useFilters } from "@/hooks/useFilters";

type MembresFiltersProps = {
  domains: string[];
};

export function MembresFilters({ domains }: MembresFiltersProps) {
  const { getFilter, setFilter, clearFilters, hasActiveFilters } = useFilters();

  const search  = getFilter("search") ?? "";
  const domain  = getFilter("domain") ?? "";
  const country = getFilter("country") ?? "";
  const active  = hasActiveFilters();

  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap items-start">
      {/* Recherche textuelle */}
      <div className="relative flex-1 min-w-[220px]">
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-200 text-sm"
          aria-hidden="true"
        >
          🔍
        </span>
        <input
          type="search"
          placeholder="Rechercher par nom, compétence…"
          value={search}
          onChange={(e) => setFilter("search", e.target.value || null)}
          className="h-11 w-full pl-9 pr-4 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors"
          aria-label="Rechercher une membre"
        />
      </div>

      {/* Filtre domaine */}
      <select
        value={domain}
        onChange={(e) => setFilter("domain", e.target.value || null)}
        className="h-11 px-3 pr-8 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors appearance-none cursor-pointer min-w-[180px]"
        aria-label="Filtrer par domaine"
      >
        <option value="">Tous les domaines</option>
        {domains.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      {/* Filtre pays */}
      <input
        type="text"
        placeholder="Pays (ex. Bénin)"
        value={country}
        onChange={(e) => setFilter("country", e.target.value || null)}
        className="h-11 px-3 rounded-lg border border-neutral-200 bg-white text-sm text-charcoal-800 placeholder:text-charcoal-200 focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-colors min-w-[160px]"
        aria-label="Filtrer par pays"
      />

      {/* Effacer les filtres */}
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
