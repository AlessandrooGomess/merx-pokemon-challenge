"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <div
        role="alert"
        className="max-w-md rounded-2xl border border-red-200 bg-red-50/60 p-8 dark:border-red-900/60 dark:bg-red-950/30"
      >
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          Não foi possível carregar os Pokémon
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Ocorreu uma falha ao buscar os dados na PokéAPI. Verifique sua conexão
          e tente novamente.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Tentar novamente
        </button>
      </div>
    </main>
  );
}