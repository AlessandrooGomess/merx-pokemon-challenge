"use client";

import { useState } from "react";
import Image from "next/image";

interface PokemonArtworkViewerProps {
  name: string;
  artworkUrl: string | null;
  animatedUrl: string | null;
  glowClass: string;
}

export function PokemonArtworkViewer({
  name,
  artworkUrl,
  animatedUrl,
  glowClass,
}: PokemonArtworkViewerProps) {
  const [mode, setMode] = useState<"artwork" | "animated">("artwork");

  const showAnimated = mode === "animated" && Boolean(animatedUrl);
  const activeUrl = showAnimated ? animatedUrl : artworkUrl;

  return (
    <div className="relative flex min-h-64 w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-zinc-800/40 p-4 sm:min-h-72 sm:p-6">
      <div
        aria-hidden="true"
        className={`absolute h-56 w-56 rounded-full blur-3xl ${glowClass}`}
      />

      <div className="relative flex h-48 w-48 sm:h-60 sm:w-60 items-center justify-center">
        {activeUrl ? (
          showAnimated ? (
            <Image
              src={activeUrl}
              alt={`Animação de batalha de ${name}`}
              width={144}
              height={144}
              unoptimized
              onError={() => setMode("artwork")}
              className="h-36 w-36 object-contain [image-rendering:pixelated]"
            />
          ) : (
            <Image
              src={activeUrl}
              alt={name}
              width={260}
              height={260}
              preload
              className="h-48 w-48 object-contain sm:h-60 sm:w-60"
            />
          )
        ) : (
          <span className="text-sm text-zinc-400">Sem imagem disponível</span>
        )}
      </div>

      {artworkUrl && animatedUrl && (
        <div
          role="group"
          aria-label="Modo de visualização do Pokémon"
          className="relative mt-2 inline-flex rounded-xl border border-zinc-800 bg-zinc-950/80 p-1"
        >
          <button
            type="button"
            onClick={() => setMode("artwork")}
            aria-pressed={!showAnimated}
            className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition ${
              !showAnimated
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Arte HD
          </button>
          <button
            type="button"
            onClick={() => setMode("animated")}
            aria-pressed={showAnimated}
            className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition ${
              showAnimated
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Animação
          </button>
        </div>
      )}
    </div>
  );
}
