import { PokemonCard } from "@/components/pokemon-card";
import { getPokemon, getPokemonIndex } from "@/lib/pokeapi";

const PAGE_SIZE = 20;

export default async function Home() {
  const allSpecies = await getPokemonIndex();
  const pageItems = allSpecies.slice(0, PAGE_SIZE);
  const pokemonList = await Promise.all(
    pageItems.map((item) => getPokemon(item.id)),
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Pokédex</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Explore os {allSpecies.length} Pokémon da Pokédex Nacional.
        </p>
      </header>

      <section
        aria-label="Lista de Pokémon"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {pokemonList.map((pokemon, index) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            preload={index < 4}
          />
        ))}
      </section>
    </main>
  );
}