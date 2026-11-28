export function PokemonGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div>
      <div className="mb-4 h-4 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />

      <div
        aria-busy="true"
        aria-label="Carregando Pokémon"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {Array.from({ length: count }, (_, index) => (
          <div
            key={index}
            className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="h-4 w-12 self-end animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="my-2 h-36 w-36 animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-800/70" />
            <div className="mt-1 h-5 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="mt-3 flex gap-1.5">
              <div className="h-5 w-14 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-5 w-14 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}