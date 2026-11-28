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

export function filterPokemonIndex(
  items: PokemonIndexEntry[],
  query: string,
): PokemonIndexEntry[] {
  if (!query.trim()) {
    return items;
  }

  return items.filter((pokemon) => matchesSearchQuery(pokemon, query));
}