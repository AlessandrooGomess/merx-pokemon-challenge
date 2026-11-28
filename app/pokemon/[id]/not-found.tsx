import Link from "next/link";

export default function PokemonNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Pokémon não encontrado
      </h1>
      <p className="mt-2 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
        Não existe nenhum Pokémon na Pokédex Nacional com o identificador
        informado na URL.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
      >
        ← Voltar para a Pokédex
      </Link>
    </main>
  );
}