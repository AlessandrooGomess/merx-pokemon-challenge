import Image from "next/image";
import Link from "next/link";

export interface EvolutionStageItem {
  id: number;
  name: string;
  imageUrl: string | null;
}

interface EvolutionChainProps {
  stages: EvolutionStageItem[][];
  currentPokemonId: number;
}

export function EvolutionChain({
  stages,
  currentPokemonId,
}: EvolutionChainProps) {
  const doesNotEvolve = stages.length === 1 && stages[0].length === 1;

  return (
    <section
      aria-labelledby="evolution-heading"
      className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="evolution-heading"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
        >
          Cadeia de evolução
        </h2>
        {doesNotEvolve && (
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Este Pokémon não possui evoluções.
          </span>
        )}
      </div>

      <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-6">
        {stages.map((stage, stageIndex) => (
          <div
            key={stageIndex}
            className="flex flex-col items-center gap-4 md:flex-row md:gap-6"
          >
            {stageIndex > 0 && (
              <span
                aria-hidden="true"
                className="text-xl font-medium text-zinc-400 dark:text-zinc-500"
              >
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3">
              {stage.map((member) => {
                const isCurrent = member.id === currentPokemonId;
                const formattedId = `#${String(member.id).padStart(4, "0")}`;

                return (
                  <Link
                    key={member.id}
                    href={`/pokemon/${member.id}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex w-36 flex-col items-center rounded-xl border p-3 transition focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none ${
                      isCurrent
                        ? "border-blue-400 bg-blue-50/60 dark:border-blue-400 dark:bg-blue-950/30"
                        : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/60"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {formattedId}
                    </span>

                    <div className="my-1 flex h-20 w-20 items-center justify-center">
                      {member.imageUrl ? (
                        <Image
                          src={member.imageUrl}
                          alt={member.name}
                          width={80}
                          height={80}
                          className="h-20 w-20 object-contain"
                        />
                      ) : (
                        <span className="text-[11px] text-zinc-400">
                          Sem imagem
                        </span>
                      )}
                    </div>

                    <span className="text-sm font-medium capitalize text-zinc-900 dark:text-zinc-100">
                      {member.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}