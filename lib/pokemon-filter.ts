import type { PokemonIndexEntry } from "@/lib/pokeapi";

export function matchesSearchQuery(
  pokemon: PokemonIndexEntry,
  rawQuery: string,
): boolean {
  const normalized = rawQuery.trim().toLowerCase();

  if (!normalized) {
    return true;
  }

  if (pokemon.name.toLowerCase().includes(normalized)) {
    return true;
  }

  const withoutHash = normalized.replace(/^#/, "");
  if (/^\d+$/.test(withoutHash)) {
    return Number(withoutHash) === pokemon.id;
  }

  return false;
}

export interface PokemonFilterOptions {
  query?: string;
  allowedIds?: Set<number>;
}

export function filterPokemonIndex(
  items: PokemonIndexEntry[],
  { query = "", allowedIds }: PokemonFilterOptions,
): PokemonIndexEntry[] {
  return items.filter((pokemon) => {
    if (allowedIds && !allowedIds.has(pokemon.id)) {
      return false;
    }

    return matchesSearchQuery(pokemon, query);
  });
}
