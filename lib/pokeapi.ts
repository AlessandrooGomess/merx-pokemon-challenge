import { cacheLife } from "next/cache";
import type {
  EvolutionChain,
  GenerationResponse,
  Pokemon,
  PokemonListResponse,
  PokemonSpecies,
  TypeResponse,
} from "@/types/pokeapi";

const API_BASE_URL = "https://pokeapi.co/api/v2";

export interface PokemonIndexEntry {
  id: number;
  name: string;
}

export function getIdFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);

  if (!match) {
    throw new Error(`Could not extract id from URL: ${url}`);
  }

  return Number(match[1]);
}

async function fetchFromApi<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`PokéAPI request failed (${response.status}): ${path}`);
  }

  return response.json() as Promise<T>;
}

/**
 * Lists every Pokémon species (name + national dex number).
 * Uses /pokemon-species instead of /pokemon so alternate forms
 * (megas, regional forms, ids above 10000) are left out.
 */
export async function getPokemonIndex(): Promise<PokemonIndexEntry[]> {
  "use cache";
  cacheLife("days");

  const data = await fetchFromApi<PokemonListResponse>(
    "/pokemon-species?limit=10000",
  );

  return data.results.map((species) => ({
    id: getIdFromUrl(species.url),
    name: species.name,
  }));
}

export async function getPokemon(id: number): Promise<Pokemon> {
  "use cache";
  cacheLife("days");

  return fetchFromApi<Pokemon>(`/pokemon/${id}`);
}

export async function getPokemonSpecies(id: number): Promise<PokemonSpecies> {
  "use cache";
  cacheLife("days");

  return fetchFromApi<PokemonSpecies>(`/pokemon-species/${id}`);
}

export async function getEvolutionChain(id: number): Promise<EvolutionChain> {
  "use cache";
  cacheLife("days");

  return fetchFromApi<EvolutionChain>(`/evolution-chain/${id}`);
}

export async function getPokemonIdsByType(typeName: string): Promise<number[]> {
  "use cache";
  cacheLife("days");

  const data = await fetchFromApi<TypeResponse>(`/type/${typeName}`);
  return data.pokemon.map((entry) => getIdFromUrl(entry.pokemon.url));
}

export async function getPokemonIdsByGeneration(
  generationId: number,
): Promise<number[]> {
  "use cache";
  cacheLife("days");

  const data = await fetchFromApi<GenerationResponse>(
    `/generation/${generationId}`,
  );
  return data.pokemon_species.map((species) => getIdFromUrl(species.url));
}
