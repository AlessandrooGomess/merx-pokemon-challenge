import type { Metadata } from "next";
import { FavoritesGrid } from "@/components/favorites-grid";
import { PokedexHeader } from "@/components/pokedex-header";

export const metadata: Metadata = {
  title: "Favoritos | Pokédex",
};

export default function FavoritesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <PokedexHeader activeTab="favorites" />
      <FavoritesGrid />
    </main>
  );
}
