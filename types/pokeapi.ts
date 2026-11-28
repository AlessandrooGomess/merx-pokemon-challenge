export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}

export interface PokemonType {
  slot: number;
  type: NamedAPIResource;
}

export interface PokemonStat {
  base_stat: number;
  stat: NamedAPIResource;
}

export interface PokemonAbility {
  ability: NamedAPIResource;
  is_hidden: boolean;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number; // decimeters
  weight: number; // hectograms
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  species: NamedAPIResource;
  cries?: {
    latest: string | null;
    legacy: string | null;
  };
  sprites: {
    front_default: string | null;
    other: {
      "official-artwork": {
        front_default: string | null;
      };
      showdown?: {
        front_default: string | null;
      };
    };
  };
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: NamedAPIResource;
}

export interface Genus {
  genus: string;
  language: NamedAPIResource;
}

export interface PokemonSpecies {
  id: number;
  name: string;
  flavor_text_entries: FlavorTextEntry[];
  genera: Genus[];
  generation: NamedAPIResource;
  evolution_chain: { url: string };
}

export interface ChainLink {
  species: NamedAPIResource;
  evolves_to: ChainLink[];
}

export interface EvolutionChain {
  id: number;
  chain: ChainLink;
}

export interface TypeResponse {
  id: number;
  name: string;
  pokemon: { slot: number; pokemon: NamedAPIResource }[];
}

export interface GenerationResponse {
  id: number;
  name: string;
  pokemon_species: NamedAPIResource[];
}
