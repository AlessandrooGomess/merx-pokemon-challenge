export interface TypeMeta {
  label: string;
  className: string;
  glowClass: string;
  hoverBorderClass: string;
  barClass: string;
}

export const POKEMON_TYPES: Record<string, TypeMeta> = {
  normal: {
    label: "Normal",
    className:
      "bg-stone-200 text-stone-800 dark:bg-stone-700 dark:text-stone-100",
    glowClass: "bg-stone-400/25 dark:bg-stone-400/20",
    hoverBorderClass:
      "group-hover:border-stone-400 dark:group-hover:border-stone-500",
    barClass: "bg-stone-500 dark:bg-stone-400",
  },
  fire: {
    label: "Fogo",
    className:
      "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
    glowClass: "bg-orange-400/30 dark:bg-orange-500/30",
    hoverBorderClass:
      "group-hover:border-orange-400 dark:group-hover:border-orange-500/70",
    barClass: "bg-orange-500 dark:bg-orange-400",
  },
  water: {
    label: "Água",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
    glowClass: "bg-sky-400/30 dark:bg-sky-500/30",
    hoverBorderClass:
      "group-hover:border-sky-400 dark:group-hover:border-sky-500/70",
    barClass: "bg-sky-500 dark:bg-sky-400",
  },
  electric: {
    label: "Elétrico",
    className:
      "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
    glowClass: "bg-amber-300/35 dark:bg-amber-400/30",
    hoverBorderClass:
      "group-hover:border-amber-400 dark:group-hover:border-amber-400/70",
    barClass: "bg-amber-500 dark:bg-amber-400",
  },
  grass: {
    label: "Planta",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    glowClass: "bg-emerald-400/30 dark:bg-emerald-500/30",
    hoverBorderClass:
      "group-hover:border-emerald-400 dark:group-hover:border-emerald-500/70",
    barClass: "bg-emerald-500 dark:bg-emerald-400",
  },
  ice: {
    label: "Gelo",
    className: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200",
    glowClass: "bg-cyan-300/35 dark:bg-cyan-400/30",
    hoverBorderClass:
      "group-hover:border-cyan-400 dark:group-hover:border-cyan-400/70",
    barClass: "bg-cyan-500 dark:bg-cyan-400",
  },
  fighting: {
    label: "Lutador",
    className: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
    glowClass: "bg-red-400/30 dark:bg-red-500/30",
    hoverBorderClass:
      "group-hover:border-red-400 dark:group-hover:border-red-500/70",
    barClass: "bg-red-500 dark:bg-red-400",
  },
  poison: {
    label: "Venenoso",
    className:
      "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
    glowClass: "bg-purple-400/30 dark:bg-purple-500/30",
    hoverBorderClass:
      "group-hover:border-purple-400 dark:group-hover:border-purple-500/70",
    barClass: "bg-purple-500 dark:bg-purple-400",
  },
  ground: {
    label: "Terrestre",
    className:
      "bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200",
    glowClass: "bg-yellow-400/30 dark:bg-yellow-500/25",
    hoverBorderClass:
      "group-hover:border-yellow-500 dark:group-hover:border-yellow-500/70",
    barClass: "bg-yellow-600 dark:bg-yellow-400",
  },
  flying: {
    label: "Voador",
    className:
      "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200",
    glowClass: "bg-indigo-400/30 dark:bg-indigo-500/30",
    hoverBorderClass:
      "group-hover:border-indigo-400 dark:group-hover:border-indigo-500/70",
    barClass: "bg-indigo-500 dark:bg-indigo-400",
  },
  psychic: {
    label: "Psíquico",
    className: "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-200",
    glowClass: "bg-pink-400/30 dark:bg-pink-500/30",
    hoverBorderClass:
      "group-hover:border-pink-400 dark:group-hover:border-pink-500/70",
    barClass: "bg-pink-500 dark:bg-pink-400",
  },
  bug: {
    label: "Inseto",
    className: "bg-lime-100 text-lime-900 dark:bg-lime-950 dark:text-lime-200",
    glowClass: "bg-lime-400/30 dark:bg-lime-500/25",
    hoverBorderClass:
      "group-hover:border-lime-500 dark:group-hover:border-lime-500/70",
    barClass: "bg-lime-600 dark:bg-lime-400",
  },
  rock: {
    label: "Pedra",
    className:
      "bg-amber-200 text-amber-950 dark:bg-amber-900 dark:text-amber-100",
    glowClass: "bg-amber-500/25 dark:bg-amber-600/25",
    hoverBorderClass:
      "group-hover:border-amber-500 dark:group-hover:border-amber-600/70",
    barClass: "bg-amber-600 dark:bg-amber-500",
  },
  ghost: {
    label: "Fantasma",
    className:
      "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
    glowClass: "bg-violet-400/30 dark:bg-violet-500/30",
    hoverBorderClass:
      "group-hover:border-violet-400 dark:group-hover:border-violet-500/70",
    barClass: "bg-violet-500 dark:bg-violet-400",
  },
  dragon: {
    label: "Dragão",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    glowClass: "bg-blue-400/30 dark:bg-blue-500/30",
    hoverBorderClass:
      "group-hover:border-blue-400 dark:group-hover:border-blue-500/70",
    barClass: "bg-blue-500 dark:bg-blue-400",
  },
  dark: {
    label: "Sombrio",
    className: "bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-200",
    glowClass: "bg-zinc-400/25 dark:bg-zinc-500/25",
    hoverBorderClass:
      "group-hover:border-zinc-400 dark:group-hover:border-zinc-500",
    barClass: "bg-zinc-600 dark:bg-zinc-400",
  },
  steel: {
    label: "Aço",
    className:
      "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
    glowClass: "bg-slate-400/30 dark:bg-slate-400/25",
    hoverBorderClass:
      "group-hover:border-slate-400 dark:group-hover:border-slate-500",
    barClass: "bg-slate-500 dark:bg-slate-400",
  },
  fairy: {
    label: "Fada",
    className: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
    glowClass: "bg-rose-400/30 dark:bg-rose-500/30",
    hoverBorderClass:
      "group-hover:border-rose-400 dark:group-hover:border-rose-500/70",
    barClass: "bg-rose-500 dark:bg-rose-400",
  },
};

export function getTypeMeta(typeName: string): TypeMeta {
  return (
    POKEMON_TYPES[typeName] ?? {
      label: typeName,
      className:
        "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200",
      glowClass: "bg-zinc-400/20 dark:bg-zinc-500/20",
      hoverBorderClass:
        "group-hover:border-zinc-300 dark:group-hover:border-zinc-700",
      barClass: "bg-blue-500 dark:bg-blue-400",
    }
  );
}
