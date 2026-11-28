export interface RegionTheme {
  id: number;
  region: string;
  games: string;
  gradientBarClass: string;
  glowClass: string;
  badgeClass: string;
}

export const REGION_THEMES: Record<number, RegionTheme> = {
  1: {
    id: 1,
    region: "Kanto",
    games: "Red, Blue & Yellow",
    gradientBarClass: "from-red-500 via-blue-500 to-amber-400",
    glowClass: "from-red-500/15 via-blue-500/10 to-amber-400/15",
    badgeClass: "border-red-500/40 bg-red-950/60 text-red-200",
  },
  2: {
    id: 2,
    region: "Johto",
    games: "Gold, Silver & Crystal",
    gradientBarClass: "from-amber-400 via-yellow-200 to-slate-300",
    glowClass: "from-amber-400/20 via-yellow-300/10 to-slate-400/15",
    badgeClass: "border-amber-400/40 bg-amber-950/60 text-amber-200",
  },
  3: {
    id: 3,
    region: "Hoenn",
    games: "Ruby, Sapphire & Emerald",
    gradientBarClass: "from-emerald-400 via-red-500 to-blue-500",
    glowClass: "from-emerald-500/20 via-red-500/10 to-blue-500/20",
    badgeClass: "border-emerald-400/40 bg-emerald-950/60 text-emerald-200",
  },
  4: {
    id: 4,
    region: "Sinnoh",
    games: "Diamond, Pearl & Platinum",
    gradientBarClass: "from-sky-300 via-indigo-400 to-pink-400",
    glowClass: "from-sky-400/15 via-indigo-500/10 to-pink-400/15",
    badgeClass: "border-sky-400/40 bg-sky-950/60 text-sky-200",
  },
  5: {
    id: 5,
    region: "Unova",
    games: "Black & White",
    gradientBarClass: "from-zinc-100 via-zinc-400 to-zinc-700",
    glowClass: "from-zinc-200/15 via-zinc-400/10 to-zinc-700/20",
    badgeClass: "border-zinc-400/40 bg-zinc-800/80 text-zinc-200",
  },
  6: {
    id: 6,
    region: "Kalos",
    games: "Pokémon X & Y",
    gradientBarClass: "from-blue-500 via-indigo-400 to-rose-500",
    glowClass: "from-blue-500/20 via-indigo-500/10 to-rose-500/15",
    badgeClass: "border-blue-400/40 bg-blue-950/60 text-blue-200",
  },
  7: {
    id: 7,
    region: "Alola",
    games: "Sun & Moon",
    gradientBarClass: "from-orange-400 via-amber-300 to-violet-500",
    glowClass: "from-orange-400/20 via-amber-300/10 to-violet-500/20",
    badgeClass: "border-orange-400/40 bg-orange-950/60 text-orange-200",
  },
  8: {
    id: 8,
    region: "Galar",
    games: "Sword & Shield",
    gradientBarClass: "from-cyan-400 via-blue-500 to-rose-500",
    glowClass: "from-cyan-400/20 via-blue-500/10 to-rose-500/20",
    badgeClass: "border-cyan-400/40 bg-cyan-950/60 text-cyan-200",
  },
  9: {
    id: 9,
    region: "Paldea",
    games: "Scarlet & Violet",
    gradientBarClass: "from-red-500 via-orange-500 to-violet-500",
    glowClass: "from-red-500/20 via-orange-500/10 to-violet-500/20",
    badgeClass: "border-violet-400/40 bg-violet-950/60 text-violet-200",
  },
};