"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  POKEMON_GENERATIONS,
  parseGenerationParam,
} from "@/lib/pokemon-filter";

export function GenerationFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentGen = parseGenerationParam(searchParams.get("gen"));

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const nextGen = event.target.value;
    const params = new URLSearchParams(searchParams.toString());

    if (nextGen) {
      params.set("gen", nextGen);
    } else {
      params.delete("gen");
    }

    params.delete("page");

    const queryString = params.toString();
    startTransition(() => {
      router.replace(queryString ? `/?${queryString}` : "/", {
        scroll: false,
      });
    });
  }

  return (
    <div className="relative sm:w-56">
      <label htmlFor="pokemon-gen-filter" className="sr-only">
        Filtrar Pokémon por geração
      </label>

      <select
        id="pokemon-gen-filter"
        value={currentGen ? String(currentGen) : ""}
        onChange={handleChange}
        className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-zinc-200 bg-white pr-10 pl-4 text-sm text-zinc-900 focus:border-blue-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:focus:border-blue-400"
      >
        <option
          value=""
          className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
        >
          Todas as gerações
        </option>
        {POKEMON_GENERATIONS.map((gen) => (
          <option
            key={gen.id}
            value={String(gen.id)}
            className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
          >
            {gen.label}
          </option>
        ))}
      </select>

      {isPending ? (
        <span
          aria-label="Filtrando geração"
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-zinc-300 border-t-blue-500 dark:border-zinc-700 dark:border-t-blue-400"
        />
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

export function GenerationFilterSkeleton() {
  return (
    <div className="h-11 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100 sm:w-56 dark:border-zinc-800 dark:bg-zinc-900" />
  );
}