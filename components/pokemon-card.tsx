import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/favorite-button";
import type { FavoritePokemon } from "@/lib/favorites";
import { getTypeMeta } from "@/lib/pokemon-types";

interface PokemonCardProps {
  pokemon: FavoritePokemon;
  preload?: boolean;
}

export function PokemonCard({ pokemon, preload = false }: PokemonCardProps) {
  const imageUrl =
    pokemon.sprites.other["official-artwork"].front_default ??
    pokemon.sprites.front_default;

  const formattedNumber = `#${String(pokemon.id).padStart(4, "0")}`;
  const primaryType = getTypeMeta(pokemon.types[0]?.type.name ?? "normal");

  return (
    <article
      className={`group relative flex h-full flex-col items-center rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-blue-400 dark:border-zinc-800 dark:bg-zinc-900 ${primaryType.hoverBorderClass}`}
    >
      <div className="flex w-full items-center justify-between">
        <FavoriteButton pokemon={pokemon} className="relative z-10" />
        <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {formattedNumber}
        </span>
      </div>

      <div className="relative my-2 flex h-36 w-36 items-center justify-center">
        <div
          aria-hidden="true"
          className={`absolute inset-2 rounded-full opacity-80 blur-2xl transition-opacity duration-200 group-hover:opacity-100 ${primaryType.glowClass}`}
        />
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={pokemon.name}
            width={144}
            height={144}
            preload={preload}
            className="relative h-36 w-36 object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100"
          />
        ) : (
          <span className="relative text-xs text-zinc-400">Sem imagem</span>
        )}
      </div>

      <h2 className="mt-1 text-lg font-semibold capitalize text-zinc-900 dark:text-zinc-100">
        <Link
          href={`/pokemon/${pokemon.id}`}
          className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
        >
          {pokemon.name}
        </Link>
      </h2>

      <ul
        className="mt-3 flex flex-wrap justify-center gap-1.5"
        aria-label="Tipos"
      >
        {pokemon.types.map(({ type }) => {
          const meta = getTypeMeta(type.name);
          return (
            <li
              key={type.name}
              className={`rounded-full px-3 py-0.5 text-xs font-medium ${meta.className}`}
            >
              {meta.label}
            </li>
          );
        })}
      </ul>
    </article>
  );
}
