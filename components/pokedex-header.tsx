"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/favorites";

interface PokedexHeaderProps {
  activeTab: "catalog" | "favorites";
}

export function PokedexHeader({ activeTab }: PokedexHeaderProps) {
  const favorites = useFavorites();
  const count = favorites.length;

  return (
    <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="font-display text-4xl font-bold tracking-wide">
            Pokédex
          </h1>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
        </div>

        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Explore os Pokémon da Pokédex Nacional.
        </p>
      </div>

      <nav
        aria-label="Seções da Pokédex"
        className="inline-flex self-start rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 sm:self-auto dark:border-zinc-800 dark:bg-zinc-900"
      >
        <Link
          href="/"
          aria-current={activeTab === "catalog" ? "page" : undefined}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            activeTab === "catalog"
              ? "bg-blue-200 text-blue-950 dark:bg-blue-300 dark:text-zinc-950"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          Catálogo
        </Link>

        <Link
          href="/favorites"
          aria-current={activeTab === "favorites" ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            activeTab === "favorites"
              ? "bg-blue-200 text-blue-950 dark:bg-blue-300 dark:text-zinc-950"
              : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          <span>Favoritos</span>
          {count > 0 && (
            <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 font-mono text-[11px] text-rose-600 dark:bg-rose-400/20 dark:text-rose-300">
              {count}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}