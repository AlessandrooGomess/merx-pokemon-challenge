"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

export const RETURN_HREF_KEY = "pokedex:return-href";

function subscribe(): () => void {
  return () => {};
}

function getSnapshot(): string {
  try {
    const stored = window.sessionStorage.getItem(RETURN_HREF_KEY);
    if (stored && stored.startsWith("/") && !stored.startsWith("//")) {
      return stored;
    }
    return "/";
  } catch {
    return "/";
  }
}

function getServerSnapshot(): string {
  return "/";
}

export function BackToCatalogLink() {
  const returnHref = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const label =
    returnHref === "/favorites"
      ? "Voltar aos favoritos"
      : "Voltar ao catálogo";

  return (
    <Link
      href={returnHref}
      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
    >
      <span aria-hidden="true">←</span> {label}
    </Link>
  );
}