import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { FavoritesGrid } from "@/components/favorites-grid";
import { Pagination } from "@/components/pagination";
import { PokemonCard } from "@/components/pokemon-card";
import type { FavoritePokemon } from "@/lib/favorites";

const MOCK_PIKACHU: FavoritePokemon = {
  id: 25,
  name: "pikachu",
  types: [
    {
      slot: 1,
      type: { name: "electric", url: "https://pokeapi.co/api/v2/type/13/" },
    },
  ],
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    other: {
      "official-artwork": {
        front_default:
          "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
      },
    },
  },
};

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe("PokemonCard e persistência de favoritos", () => {
  it("renderiza número, nome com link de detalhes e tipos em português", () => {
    render(<PokemonCard pokemon={MOCK_PIKACHU} />);

    expect(screen.getByText("#0025")).toBeDefined();
    expect(screen.getByText("Elétrico")).toBeDefined();

    const detailLink = screen.getByRole("link", { name: "pikachu" });
    expect(detailLink.getAttribute("href")).toBe("/pokemon/25");
  });

  it("adiciona e remove dos favoritos atualizando aria-pressed e localStorage", () => {
    render(<PokemonCard pokemon={MOCK_PIKACHU} />);

    const addButton = screen.getByRole("button", {
      name: /adicionar pikachu aos favoritos/i,
    });
    expect(addButton.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(addButton);

    const removeButton = screen.getByRole("button", {
      name: /remover pikachu dos favoritos/i,
    });
    expect(removeButton.getAttribute("aria-pressed")).toBe("true");
    expect(window.localStorage.getItem("pokedex:favorites")).toContain(
      "pikachu",
    );

    fireEvent.click(removeButton);
    expect(window.localStorage.getItem("pokedex:favorites")).toBe("[]");
  });
});

describe("FavoritesGrid", () => {
  it("mostra estado vazio quando nenhum Pokémon foi favoritado", () => {
    render(<FavoritesGrid />);

    expect(
      screen.getByRole("heading", {
        name: /sua lista de favoritos está vazia/i,
      }),
    ).toBeDefined();
  });

  it("lista os Pokémon salvos no localStorage", () => {
    window.localStorage.setItem(
      "pokedex:favorites",
      JSON.stringify([MOCK_PIKACHU]),
    );

    render(<FavoritesGrid />);

    expect(screen.getByText("1 Pokémon salvo nos favoritos")).toBeDefined();
    expect(screen.getByRole("link", { name: "pikachu" })).toBeDefined();
  });
});

describe("Pagination", () => {
  it("marca a página ativa com aria-current e preserva filtros nos links", () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={4}
        preservedParams={{ q: "char", type: "fire" }}
      />,
    );

    const page1 = screen.getByRole("link", { name: "1" });
    expect(page1.getAttribute("aria-current")).toBe("page");

    const page2 = screen.getByRole("link", { name: "2" });
    expect(page2.getAttribute("href")).toBe("/?q=char&type=fire&page=2");
  });

  it("não renderiza nada quando há apenas 1 página", () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} />,
    );
    expect(container.firstChild).toBeNull();
  });
});