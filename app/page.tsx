import { Suspense } from "react";
import { Pagination } from "@/components/pagination";
import { PokemonCard } from "@/components/pokemon-card";
import { PokemonGridSkeleton } from "@/components/pokemon-grid-skeleton";
import { getPokemon, getPokemonIndex } from "@/lib/pokeapi";
import { EmptyState } from "@/components/empty-state";

const PAGE_SIZE = 12;

function parsePageParam(raw: string | string[] | undefined): number {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

async function PokemonCatalog({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const allSpecies = await getPokemonIndex();

  const totalItems = allSpecies.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const currentPage = Math.min(parsePageParam(params.page), totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = allSpecies.slice(startIndex, startIndex + PAGE_SIZE);
  const pokemonList = await Promise.all(
    pageItems.map((item) => getPokemon(item.id)),
  );

  if (pokemonList.length === 0) {
    return <EmptyState />;
  }
  const rangeStart = totalItems === 0 ? 0 : startIndex + 1;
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

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Pokédex</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Explore os Pokémon da Pokédex Nacional.
        </p>
      </header>

      <Suspense fallback={<PokemonGridSkeleton count={PAGE_SIZE} />}>
        <PokemonCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
