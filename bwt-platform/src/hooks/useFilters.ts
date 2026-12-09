"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

type FilterValue = string | string[] | null;

/**
 * Hook pour gérer les filtres d'URL de manière déclarative.
 * Synchronise les filtres avec les searchParams de l'URL.
 *
 * Usage :
 *   const { getFilter, setFilter, clearFilters } = useFilters();
 *   const domain = getFilter("domain"); // string | null
 *   setFilter("domain", "Data Science / IA");
 */
export function useFilters() {
  const router    = useRouter();
  const pathname  = usePathname();
  const searchParams = useSearchParams();

  const getFilter = useCallback(
    (key: string): string | null => searchParams.get(key),
    [searchParams],
  );

  const getFilters = useCallback(
    (key: string): string[] => searchParams.getAll(key),
    [searchParams],
  );

  const setFilter = useCallback(
    (key: string, value: FilterValue) => {
      const params = new URLSearchParams(searchParams.toString());

      if (value === null || value === "" || (Array.isArray(value) && value.length === 0)) {
        params.delete(key);
      } else if (Array.isArray(value)) {
        params.delete(key);
        value.forEach((v) => params.append(key, v));
      } else {
        params.set(key, value);
      }

      // Reset la pagination quand les filtres changent
      params.delete("page");

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams],
  );

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  const hasActiveFilters = useCallback((): boolean => {
    return searchParams.size > 0;
  }, [searchParams]);

  return { getFilter, getFilters, setFilter, clearFilters, hasActiveFilters };
}
