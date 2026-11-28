import { describe, expect, it } from "vitest";
import { getIdFromUrl } from "@/lib/pokeapi";
import {
  extractEvolutionStages,
  extractFlavorText,
  formatHeightMeters,
  formatWeightKg,
} from "@/lib/pokemon-details";
import {
  filterPokemonIndex,
  intersectIdLists,
  parseGenerationParam,
} from "@/lib/pokemon-filter";
import type { ChainLink, PokemonSpecies } from "@/types/pokeapi";

const SAMPLE_INDEX = [
  { id: 1, name: "bulbasaur" },
  { id: 4, name: "charmander" },
  { id: 6, name: "charizard" },
  { id: 25, name: "pikachu" },
  { id: 125, name: "electabuzz" },
];

describe("getIdFromUrl", () => {
  it("extrai o ID numérico de URLs da PokéAPI", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon-species/25/")).toBe(25);
    expect(getIdFromUrl("https://pokeapi.co/api/v2/evolution-chain/10")).toBe(10);
  });

  it("lança erro quando a URL não contém ID válido", () => {
    expect(() => getIdFromUrl("https://pokeapi.co/api/v2/pokemon/")).toThrow();
  });
});

describe("filterPokemonIndex e filtros combinados", () => {
  it("realiza busca parcial por nome ignorando maiúsculas e espaços", () => {
    const result = filterPokemonIndex(SAMPLE_INDEX, { query: "  CHAR " });
    expect(result.map((p) => p.name)).toEqual(["charmander", "charizard"]);
  });

  it("busca exatamente pelo número da Pokédex com ou sem zeros e #", () => {
    expect(filterPokemonIndex(SAMPLE_INDEX, { query: "25" })).toEqual([
      { id: 25, name: "pikachu" },
    ]);
    expect(filterPokemonIndex(SAMPLE_INDEX, { query: "#0025" })).toEqual([
      { id: 25, name: "pikachu" },
    ]);
  });

  it("cruza conjuntos de IDs (tipo + geração) junto com a busca", () => {
    const fireIds = [4, 6, 155];
    const gen1Ids = [1, 4, 6, 25];
    const allowedIds = intersectIdLists([fireIds, gen1Ids]);

    const result = filterPokemonIndex(SAMPLE_INDEX, {
      query: "zard",
      allowedIds,
    });

    expect(result).toEqual([{ id: 6, name: "charizard" }]);
  });

  it("valida o parâmetro de geração aceitando apenas 1 a 9", () => {
    expect(parseGenerationParam("2")).toBe(2);
    expect(parseGenerationParam("0")).toBeNull();
    expect(parseGenerationParam("10")).toBeNull();
    expect(parseGenerationParam("abc")).toBeNull();
  });
});

describe("tratamento de dados de espécie e evolução", () => {
  it("limpa quebras de controle (\\f e \\n) e faz fallback para inglês", () => {
    const species: PokemonSpecies = {
      id: 1,
      name: "bulbasaur",
      genera: [],
      generation: { name: "generation-i", url: "" },
      evolution_chain: { url: "https://pokeapi.co/api/v2/evolution-chain/1/" },
      flavor_text_entries: [
        {
          flavor_text: "A strange seed was\nplanted on its\fback at birth.",
          language: { name: "en", url: "" },
        },
      ],
    };

    expect(extractFlavorText(species)).toBe(
      "A strange seed was planted on its back at birth.",
    );
  });

  it("agrupa cadeias de evolução lineares e ramificadas por estágio", () => {
    const eeveeChain: ChainLink = {
      species: {
        name: "eevee",
        url: "https://pokeapi.co/api/v2/pokemon-species/133/",
      },
      evolves_to: [
        {
          species: {
            name: "vaporeon",
            url: "https://pokeapi.co/api/v2/pokemon-species/134/",
          },
          evolves_to: [],
        },
        {
          species: {
            name: "jolteon",
            url: "https://pokeapi.co/api/v2/pokemon-species/135/",
          },
          evolves_to: [],
        },
      ],
    };

    const stages = extractEvolutionStages(eeveeChain);
    expect(stages).toHaveLength(2);
    expect(stages[0].map((m) => m.name)).toEqual(["eevee"]);
    expect(stages[1].map((m) => m.name)).toEqual(["vaporeon", "jolteon"]);
  });

  it("formata decímetros e hectogramas para metros e quilos", () => {
    expect(formatHeightMeters(7)).toBe("0,7 m");
    expect(formatWeightKg(69)).toBe("6,9 kg");
  });
});