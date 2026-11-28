"use client";

import {
  toggleFavoritePokemon,
  useIsFavorite,
  type FavoritePokemon,
} from "@/lib/favorites";

interface FavoriteButtonProps {
  pokemon: FavoritePokemon;
  showLabel?: boolean;
  className?: string;
}

export function FavoriteButton({
  pokemon,
  showLabel = false,
  className = "",
}: FavoriteButtonProps) {
  const isFavorite = useIsFavorite(pokemon.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavoritePokemon(pokemon)}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remover ${pokemon.name} dos favoritos`
          : `Adicionar ${pokemon.name} aos favoritos`
      }
      title={isFavorite ? "Remover dos favoritos" : "Favoritar"}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl transition focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none ${
        showLabel
          ? `border px-3 py-2 text-xs font-medium ${
              isFavorite
                ? "border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/40 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`
          : `h-8 w-8 ${
              isFavorite
                ? "text-rose-500 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
            }`
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={isFavorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4"
      >
        <path
          d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showLabel && <span>{isFavorite ? "Favorito" : "Favoritar"}</span>}
    </button>
  );
}