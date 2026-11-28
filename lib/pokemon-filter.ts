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

export function intersectIdLists(
  lists: (number[] | null | undefined)[],
): Set<number> | undefined {
  const validLists = lists.filter((list): list is number[] =>
    Array.isArray(list),
  );

  if (validLists.length === 0) {
    return undefined;
  }

  const [first, ...rest] = validLists;
  let result = new Set(first);

  for (const list of rest) {
    const nextSet = new Set(list);
    result = new Set([...result].filter((id) => nextSet.has(id)));
  }

  return result;
}

export const POKEMON_GENERATIONS = [
  { id: 1, label: "1ª Geração (Kanto)" },
  { id: 2, label: "2ª Geração (Johto)" },
  { id: 3, label: "3ª Geração (Hoenn)" },
  { id: 4, label: "4ª Geração (Sinnoh)" },
  { id: 5, label: "5ª Geração (Unova)" },
  { id: 6, label: "6ª Geração (Kalos)" },
  { id: 7, label: "7ª Geração (Alola)" },
  { id: 8, label: "8ª Geração (Galar)" },
  { id: 9, label: "9ª Geração (Paldea)" },
] as const;

const VALID_GEN_IDS = new Set<number>(POKEMON_GENERATIONS.map((g) => g.id));

export function parseGenerationParam(
  raw: string | undefined | null,
): number | null {
  if (!raw) return null;
  const parsed = Number(raw);
  return Number.isInteger(parsed) && VALID_GEN_IDS.has(parsed) ? parsed : null;
}