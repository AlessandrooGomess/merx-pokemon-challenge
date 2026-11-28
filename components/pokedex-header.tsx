"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RETURN_HREF_KEY } from "@/components/back-to-catalog-link";
import { useFavorites } from "@/lib/favorites";
import { parseGenerationParam } from "@/lib/pokemon-filter";
import { REGION_THEMES, type RegionTheme } from "@/lib/pokemon-regions";

interface PokedexHeaderProps {
  activeTab: "catalog" | "favorites";
}

function PokedexHeaderShell({
  activeTab,
  regionTheme,
  returnHref,
}: {
  activeTab: "catalog" | "favorites";
  regionTheme: RegionTheme | null;
  returnHref?: string;
}) {
  const favorites = useFavorites();
  const count = favorites.length;

  useEffect(() => {
    if (!returnHref) return;
    try {
      window.sessionStorage.setItem(RETURN_HREF_KEY, returnHref);
    } catch {
      // Ignore storage errors
    }
  }, [returnHref]);

  const barGradient = regionTheme
    ? regionTheme.gradientBarClass
    : "from-red-500 via-amber-400 to-emerald-500 opacity-75";

  return (
    <header className="relative mb-6 overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/70 px-6 py-5 transition-colors duration-300">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${barGradient}`}
      />

      {regionTheme && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-linear-to-r ${regionTheme.glowClass}`}
        />
      )}

      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl font-bold tracking-wide text-zinc-100">
              Pokédex
            </h1>

            <span aria-hidden="true" className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>

            {regionTheme && (
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${regionTheme.badgeClass}`}
              >
                Região de {regionTheme.region}
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-zinc-400">
            {regionTheme
              ? `Pokédex de ${regionTheme.region} • ${regionTheme.games}`
              : "Explore os Pokémon da Pokédex Nacional."}
          </p>
        </div>

        <nav
          aria-label="Seções da Pokédex"
          className="inline-flex self-start rounded-xl border border-zinc-800 bg-zinc-950/70 p-1 sm:self-auto"
        >
          <Link
            href="/"
            aria-current={activeTab === "catalog" ? "page" : undefined}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === "catalog"
                ? "bg-blue-300 text-zinc-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            Catálogo
          </Link>

          <Link
            href="/favorites"
            aria-current={activeTab === "favorites" ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeTab === "favorites"
                ? "bg-blue-300 text-zinc-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <span>Favoritos</span>
            {count > 0 && (
              <span className="rounded-full bg-rose-400/20 px-1.5 py-0.5 font-mono text-[11px] text-rose-300">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function CatalogThemedHeader() {
  const searchParams = useSearchParams();
  const genId = parseGenerationParam(searchParams.get("gen"));
  const regionTheme = genId ? (REGION_THEMES[genId] ?? null) : null;
  const query = searchParams.toString();
  const returnHref = query ? `/?${query}` : "/";

  return (
    <PokedexHeaderShell
      activeTab="catalog"
      regionTheme={regionTheme}
      returnHref={returnHref}
    />
  );
}

export function PokedexHeader({ activeTab }: PokedexHeaderProps) {
  if (activeTab === "favorites") {
    return (
      <PokedexHeaderShell
        activeTab="favorites"
        regionTheme={null}
        returnHref="/favorites"
      />
    );
  }

  return (
    <Suspense
      fallback={<PokedexHeaderShell activeTab="catalog" regionTheme={null} />}
    >
      <CatalogThemedHeader />
    </Suspense>
  );
}
