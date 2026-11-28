export interface TypeMeta {
  label: string;
  className: string;
}

export const POKEMON_TYPES: Record<string, TypeMeta> = {
  normal: {
    label: "Normal",
    className: "bg-stone-200 text-stone-800 dark:bg-stone-700 dark:text-stone-100",
  },
  fire: {
    label: "Fogo",
    className: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
  },
  water: {
    label: "Água",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  },
  electric: {
    label: "Elétrico",
    className: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  },
  grass: {
    label: "Planta",
    className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  },
  ice: {
    label: "Gelo",
    className: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200",
  },
  fighting: {
    label: "Lutador",
    className: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
  },
  poison: {
    label: "Venenoso",
    className: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
  },
  ground: {
    label: "Terrestre",
    className: "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200",
  },
  flying: {
    label: "Voador",
    className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200",
  },
  psychic: {
    label: "Psíquico",
    className: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-200",
  },
  bug: {
    label: "Inseto",
    className: "bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-200",
  },
  rock: {
    label: "Pedra",
    className: "bg-amber-200 text-amber-950 dark:bg-amber-900 dark:text-amber-100",
  },
  ghost: {
    label: "Fantasma",
    className: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  },
  dragon: {
    label: "Dragão",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
  },
  dark: {
    label: "Sombrio",
    className: "bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200",
  },
  steel: {
    label: "Aço",
    className: "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  },
  fairy: {
    label: "Fada",
    className: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  },
};

export function getTypeMeta(typeName: string): TypeMeta {
  return (
    POKEMON_TYPES[typeName] ?? {
      label: typeName,
      className: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
    }
  );
}