import { FavoriteButton } from "@/components/favorite-button";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  EvolutionChain,
  type EvolutionStageItem,
} from "@/components/evolution-chain";
import {
  getEvolutionChain,
  getIdFromUrl,
  getPokemon,
  getPokemonIndex,
  getPokemonSpecies,
} from "@/lib/pokeapi";
import {
  extractEvolutionStages,
  extractFlavorText,
  extractGenus,
  formatHeightMeters,
  formatWeightKg,
  STAT_LABELS,
} from "@/lib/pokemon-details";
import { getTypeMeta } from "@/lib/pokemon-types";
import { PokemonCryButton } from "@/components/pokemon-cry-button";

const MAX_BASE_STAT = 255;

async function PokemonDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pokemonId = Number(id);

  if (!Number.isInteger(pokemonId) || pokemonId < 1) {
    notFound();
  }

  const allSpecies = await getPokemonIndex();
  const existsInIndex = allSpecies.some((item) => item.id === pokemonId);

  if (!existsInIndex) {
    notFound();
  }

  const [pokemon, species] = await Promise.all([
    getPokemon(pokemonId),
    getPokemonSpecies(pokemonId),
  ]);

  const chainId = getIdFromUrl(species.evolution_chain.url);
  const evolutionChain = await getEvolutionChain(chainId);
  const rawStages = extractEvolutionStages(evolutionChain.chain);

  const uniqueMemberIds = Array.from(
    new Set(rawStages.flat().map((member) => member.id)),
  );
  const memberPokemonList = await Promise.all(
    uniqueMemberIds.map((memberId) => getPokemon(memberId)),
  );
  const spriteById = new Map(
    memberPokemonList.map((item) => [
      item.id,
      item.sprites.other["official-artwork"].front_default ??
        item.sprites.front_default,
    ]),
  );

  const stages: EvolutionStageItem[][] = rawStages.map((stage) =>
    stage.map((member) => ({
      id: member.id,
      name: member.name,
      imageUrl: spriteById.get(member.id) ?? null,
    })),
  );

  const imageUrl =
    pokemon.sprites.other["official-artwork"].front_default ??
    pokemon.sprites.front_default;
  const formattedNumber = `#${String(pokemon.id).padStart(4, "0")}`;
  const description = extractFlavorText(species);
  const genus = extractGenus(species);
  const primaryType = getTypeMeta(pokemon.types[0]?.type.name ?? "normal");
  const cryUrl = pokemon.cries?.latest ?? pokemon.cries?.legacy ?? null;

  const prevId = pokemonId > 1 ? pokemonId - 1 : null;
  const nextId = pokemonId < allSpecies.length ? pokemonId + 1 : null;

  return (
    <>
      <nav
        aria-label="Navegação de detalhes"
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          <span aria-hidden="true">←</span> Voltar ao catálogo
        </Link>

        <div className="flex items-center gap-2">
          {prevId && (
            <Link
              href={`/pokemon/${prevId}`}
              className="rounded-xl border border-zinc-200 px-3 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              ‹ #{String(prevId).padStart(4, "0")}
            </Link>
          )}
          {nextId && (
            <Link
              href={`/pokemon/${nextId}`}
              className="rounded-xl border border-zinc-200 px-3 py-2 font-mono text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              #{String(nextId).padStart(4, "0")} ›
            </Link>
          )}
        </div>
      </nav>

      <section className="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-200 bg-white p-6 md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-100/80 p-6 dark:bg-zinc-800/40">
          <div
            aria-hidden="true"
            className={`absolute h-56 w-56 rounded-full blur-3xl ${primaryType.glowClass}`}
          />
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={pokemon.name}
              width={260}
              height={260}
              preload
              className="relative h-60 w-60 object-contain"
            />
          ) : (
            <span className="relative text-sm text-zinc-400">
              Sem imagem disponível
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {formattedNumber}
                </span>
                {genus && (
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    • {genus}
                  </span>
                )}
              </div>

              <h1 className="mt-1 text-3xl font-bold capitalize text-zinc-900 dark:text-zinc-100">
                {pokemon.name}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {cryUrl && (
                <PokemonCryButton cryUrl={cryUrl} pokemonName={pokemon.name} />
              )}
              <FavoriteButton pokemon={pokemon} showLabel />
            </div>
          </div>

          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tipos">
            {pokemon.types.map(({ type }) => {
              const meta = getTypeMeta(type.name);
              return (
                <li
                  key={type.name}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium ${meta.className}`}
                >
                  {meta.label}
                </li>
              );
            })}
          </ul>

          <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 text-sm dark:border-zinc-800 dark:bg-zinc-800/30">
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                Altura
              </dt>
              <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                {formatHeightMeters(pokemon.height)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400">Peso</dt>
              <dd className="mt-0.5 font-semibold text-zinc-900 dark:text-zinc-100">
                {formatWeightKg(pokemon.weight)}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                Habilidades
              </dt>
              <dd className="mt-0.5 font-medium capitalize text-zinc-900 dark:text-zinc-100">
                {pokemon.abilities
                  .map(({ ability }) => ability.name.replace(/-/g, " "))
                  .join(", ")}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="stats-heading"
        className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <h2
          id="stats-heading"
          className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100"
        >
          Atributos base
        </h2>

        <dl className="space-y-3">
          {pokemon.stats.map(({ stat, base_stat }) => {
            const label = STAT_LABELS[stat.name] ?? stat.name;
            const widthPercent = Math.min(
              100,
              Math.round((base_stat / MAX_BASE_STAT) * 100),
            );

            return (
              <div
                key={stat.name}
                className="grid grid-cols-[6rem_2.5rem_1fr] items-center gap-3 text-sm"
              >
                <dt className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {label}
                </dt>
                <dd className="text-right font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {base_stat}
                </dd>
                <div
                  aria-hidden="true"
                  className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
                >
                  <div
                    className={`h-full rounded-full ${primaryType.barClass}`}
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </dl>
      </section>

      <EvolutionChain stages={stages} currentPokemonId={pokemon.id} />
    </>
  );
}

function PokemonDetailsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Carregando detalhes do Pokémon">
      <div className="mb-6 h-9 w-40 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-zinc-200 bg-white p-6 md:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="h-72 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800/60" />
        <div className="space-y-4 py-4">
          <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-8 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-16 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800/50" />
        </div>
      </div>
    </div>
  );
}

export default function PokemonDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <Suspense fallback={<PokemonDetailsSkeleton />}>
        <PokemonDetailsContent params={params} />
      </Suspense>
    </main>
  );
}
