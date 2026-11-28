import { Suspense } from "react";
import { EmptyState } from "@/components/empty-state";
import {
  GenerationFilter,
  GenerationFilterSkeleton,
} from "@/components/generation-filter";
import { Pagination } from "@/components/pagination";
import { PokemonCard } from "@/components/pokemon-card";
import { PokemonGridSkeleton } from "@/components/pokemon-grid-skeleton";
import { SearchInput, SearchInputSkeleton } from "@/components/search-input";
import { TypeFilter, TypeFilterSkeleton } from "@/components/type-filter";
import {
  getPokemon,
  getPokemonIdsByGeneration,
  getPokemonIdsByType,
  getPokemonIndex,
} from "@/lib/pokeapi";
import {
  filterPokemonIndex,
  intersectIdLists,
  parseGenerationParam,
} from "@/lib/pokemon-filter";
import { POKEMON_TYPES } from "@/lib/pokemon-types";

const PAGE_SIZE = 12;

function parsePageParam(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

function parseStringParam(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value?.trim() ?? "";
}

async function PokemonCatalog({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const query = parseStringParam(params.q);
  const rawType = parseStringParam(params.type).toLowerCase();
  const selectedType = rawType in POKEMON_TYPES ? rawType : "";
  const selectedGen = parseGenerationParam(parseStringParam(params.gen));

  const [allSpecies, typeIds, genIds] = await Promise.all([
    getPokemonIndex(),
    selectedType ? getPokemonIdsByType(selectedType) : Promise.resolve(null),
    selectedGen
      ? getPokemonIdsByGeneration(selectedGen)
      : Promise.resolve(null),
  ]);

  const filteredSpecies = filterPokemonIndex(allSpecies, {
    query,
    allowedIds: intersectIdLists([typeIds, genIds]),
  });

  const totalItems = filteredSpecies.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(parsePageParam(params.page), totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredSpecies.slice(startIndex, startIndex + PAGE_SIZE);
  const pokemonList = await Promise.all(
    pageItems.map((item) => getPokemon(item.id)),
  );

  if (pokemonList.length === 0) {
    return (
      <EmptyState hasFilters={Boolean(query || selectedType || selectedGen)} />
    );
  }

  const rangeStart = startIndex + 1;
  const rangeEnd = startIndex + pokemonList.length;

  return (
    <>
      <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
        Mostrando {rangeStart}–{rangeEnd} de {totalItems} Pokémon
      </p>

      <section
        aria-label="Lista de Pokémon"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {pokemonList.map((pokemon, index) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} preload={index < 4} />
        ))}
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        preservedParams={{
          q: query || undefined,
          type: selectedType || undefined,
          gen: selectedGen ? String(selectedGen) : undefined,
        }}
      />
    </>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <header className="mb-6">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-4xl font-bold tracking-wide">
            Pokédex
          </h1>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
        </div>

        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Explore os Pokémon da Pokédex Nacional.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <Suspense fallback={<SearchInputSkeleton />}>
          <SearchInput />
        </Suspense>
        <Suspense fallback={<TypeFilterSkeleton />}>
          <TypeFilter />
        </Suspense>
        <Suspense fallback={<GenerationFilterSkeleton />}>
          <GenerationFilter />
        </Suspense>
      </div>

      <Suspense fallback={<PokemonGridSkeleton count={PAGE_SIZE} />}>
        <PokemonCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}