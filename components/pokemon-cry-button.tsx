"use client";

import { useEffect, useRef, useState } from "react";

interface PokemonCryButtonProps {
  cryUrl: string;
  pokemonName: string;
}

export function PokemonCryButton({
  cryUrl,
  pokemonName,
}: PokemonCryButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  async function handlePlay() {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      return;
    }

    const audio = new Audio(cryUrl);
    audio.volume = 0.5;
    audioRef.current = audio;

    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);

    try {
      setIsPlaying(true);
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={
        isPlaying
          ? `Parar som de ${pokemonName}`
          : `Ouvir som de ${pokemonName}`
      }
      title="Ouvir som do Pokémon"
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none ${
        isPlaying
          ? "border-blue-400 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-300"
          : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/40 dark:text-zinc-300 dark:hover:bg-zinc-800"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`h-4 w-4 ${isPlaying ? "animate-pulse" : ""}`}
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" strokeLinecap="round" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" strokeLinecap="round" />
      </svg>
      <span>{isPlaying ? "Ouvindo..." : "Som"}</span>
    </button>
  );
}