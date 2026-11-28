"use client";

import { useSyncExternalStore } from "react";
import type { Pokemon } from "@/types/pokeapi";

export type FavoritePokemon = Pick<
  Pokemon,
  "id" | "name" | "sprites" | "types"
>;

const STORAGE_KEY = "pokedex:favorites";
const SERVER_SNAPSHOT: FavoritePokemon[] = [];

let cachedRaw: string | null = null;
let cachedList: FavoritePokemon[] = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      emitChange();
    }
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): FavoritePokemon[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (raw === cachedRaw) {
      return cachedList;
    }

    cachedRaw = raw;
    if (!raw) {
      cachedList = SERVER_SNAPSHOT;
      return cachedList;
    }

    const parsed: unknown = JSON.parse(raw);
    cachedList = Array.isArray(parsed)
      ? (parsed as FavoritePokemon[])
      : SERVER_SNAPSHOT;
    return cachedList;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getServerSnapshot(): FavoritePokemon[] {
  return SERVER_SNAPSHOT;
}

export function toggleFavoritePokemon(pokemon: FavoritePokemon): void {
  const current = getSnapshot();
  const exists = current.some((item) => item.id === pokemon.id);

  const next = exists
    ? current.filter((item) => item.id !== pokemon.id)
    : [
        ...current,
        {
          id: pokemon.id,
          name: pokemon.name,
          sprites: pokemon.sprites,
          types: pokemon.types,
        },
      ].sort((a, b) => a.id - b.id);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    emitChange();
  } catch {
    // Ignore storage quota errors
  }
}

export function useFavorites(): FavoritePokemon[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useIsFavorite(pokemonId: number): boolean {
  const favorites = useFavorites();
  return favorites.some((item) => item.id === pokemonId);
}