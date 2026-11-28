"use client";

import Link from "next/link";
import { PokemonCard } from "@/components/pokemon-card";
import { useFavorites } from "@/lib/favorites";

export function FavoritesGrid() {
  const favorites = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-800">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Sua lista de favoritos está vazia
        </h2>
        <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
          Clique no ícone de coração em qualquer card ou página de detalhes para
          salvar seus Pokémon preferidos aqui.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center justify-center rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Explorar catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
        {favorites.length}{" "}
        {favorites.length === 1
          ? "Pokémon salvo nos favoritos"
          : "Pokémon salvos nos favoritos"}
      </p>

      <section
        aria-label="Pokémon favoritos"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {favorites.map((pokemon, index) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            preload={index < 4}
          />
        ))}
      </section>
    </>
  );
}