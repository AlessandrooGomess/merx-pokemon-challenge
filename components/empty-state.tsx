import Link from "next/link";

interface EmptyStateProps {
  hasFilters?: boolean;
}

export function EmptyState({ hasFilters = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-800">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        Nenhum Pokémon encontrado
      </h2>
      <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
        Não encontramos nenhum Pokémon com os critérios informados. Tente buscar
        por outro nome ou número.
      </p>
      {hasFilters && (
        <Link
          href="/"
          className="mt-5 inline-flex items-center justify-center rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Limpar filtros
        </Link>
      )}
    </div>
  );
}