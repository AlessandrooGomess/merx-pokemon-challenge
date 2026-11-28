import Image from "next/image";
import Link from "next/link";

const SNORLAX_ANIMATED_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/143.gif";

export default function GlobalNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <div className="relative mb-4 flex h-36 w-36 items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full bg-teal-500/20 blur-2xl"
        />
        <Image
          src={SNORLAX_ANIMATED_URL}
          alt="Snorlax dormindo no caminho"
          width={128}
          height={128}
          unoptimized
          className="relative h-28 w-28 object-contain [image-rendering:pixelated]"
        />
        <span
          aria-hidden="true"
          className="font-display absolute top-1 right-2 animate-pulse text-sm text-teal-300/80 motion-reduce:animate-none"
        >
          Zzz...
        </span>
      </div>

      <span className="font-mono text-xs font-semibold tracking-widest text-zinc-500">
        ERRO 404
      </span>

      <h1 className="mt-1.5 font-display text-3xl font-bold tracking-wide text-zinc-100">
        Página não encontrada
      </h1>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
        Um Snorlax adormecido bloqueou esta rota! O endereço que você tentou
        acessar não existe na Pokédex.
      </p>

      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
      >
        ← Voltar para o catálogo
      </Link>
    </main>
  );
}