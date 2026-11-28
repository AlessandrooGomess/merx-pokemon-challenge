import { getIdFromUrl } from "@/lib/pokeapi";
import type { ChainLink, PokemonSpecies } from "@/types/pokeapi";

export interface EvolutionMember {
  id: number;
  name: string;
}

const PREFERRED_LANGUAGES = ["pt-BR", "pt", "en"];

export function extractFlavorText(species: PokemonSpecies): string {
  for (const lang of PREFERRED_LANGUAGES) {
    const entry = species.flavor_text_entries.find(
      (item) => item.language.name === lang,
    );

    if (entry) {
      return entry.flavor_text
        .replace(/[\f\n\r]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
  }

  return "Descrição não disponível para esta espécie.";
}

export function extractGenus(species: PokemonSpecies): string | null {
  for (const lang of PREFERRED_LANGUAGES) {
    const entry = species.genera.find((item) => item.language.name === lang);
    if (entry) {
      return entry.genus;
    }
  }

  return null;
}

export function extractEvolutionStages(root: ChainLink): EvolutionMember[][] {
  const stages: EvolutionMember[][] = [];

  function traverse(node: ChainLink, depth: number) {
    if (!stages[depth]) {
      stages[depth] = [];
    }

    stages[depth].push({
      id: getIdFromUrl(node.species.url),
      name: node.species.name,
    });

    for (const next of node.evolves_to) {
      traverse(next, depth + 1);
    }
  }

  traverse(root, 0);
  return stages;
}

export function formatHeightMeters(decimeters: number): string {
  const meters = decimeters / 10;
  return `${meters.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} m`;
}

export function formatWeightKg(hectograms: number): string {
  const kilograms = hectograms / 10;
  return `${kilograms.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} kg`;
}

export const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
  "special-attack": "Atq. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidade",
};