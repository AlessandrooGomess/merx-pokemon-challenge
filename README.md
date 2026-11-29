# Pokédex - Desafio Prático MERX Energia

Aplicação web desenvolvida em Next.js e TypeScript para listagem e consulta de Pokémon, consumindo exclusivamente a API REST da [PokéAPI](https://pokeapi.co/).

## Tecnologias Utilizadas

- **Next.js 16 (App Router)** e **React 19**
- **TypeScript** para tipagem estática dos contratos da API e componentes
- **Tailwind CSS v4** para estilização e layout responsivo
- **Vitest** e **React Testing Library** para testes automatizados
- **Figma** para planejamento e registro da evolução visual da interface
- **pnpm** como gerenciador de pacotes

## Instalação e Execução Local

Pré-requisitos: ter o **Node.js (versão 20 ou superior)** e o **pnpm** instalados na máquina.

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/AlessandrooGomess/merx-pokemon-challenge.git
cd merx-pokemon-challenge
```

2. Instale as dependências:

```bash
pnpm install
```

3. Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

4. Abra `http://localhost:3000` no navegador.

Não é necessário configurar variáveis de ambiente (`.env`), já que a PokéAPI é pública e não exige chave de acesso.

### Outros comandos disponíveis

```bash
pnpm test    # Roda a suíte de testes automatizados com Vitest
pnpm lint    # Analisa o código com ESLint
pnpm build   # Gera a versão otimizada de produção
```

## Funcionalidades Implementadas

### Requisitos principais

- **Listagem paginada:** grade de cards exibindo número na Pokédex Nacional (`#0001`), arte oficial, nome e tipos traduzidos para português, com 12 Pokémon por página.
- **Busca por nome ou número:** permite pesquisar tanto por partes do nome (ex.: `char`) quanto pelo número exato com ou sem zeros à esquerda (`25`, `0025` ou `#25`), aplicando _debounce_ de 300ms para evitar requisições a cada tecla.
- **Filtro por tipo:** seletor com os 18 tipos em português funcionando em conjunto com a busca por texto e com a paginação.
- **Página de detalhes (`/pokemon/[id]`):** exibe descrição da espécie, altura convertida para metros, peso convertido para quilos, habilidades, barras de atributos base e a cadeia de evolução clicável (suportando tanto evoluções lineares quanto ramificadas, como o Eevee).
- **Estados de carregamento, vazio e erro:** _skeletons_ durante o carregamento das rotas, tela de "nenhum Pokémon encontrado" com botão para limpar filtros e tratamento de falhas da API com opção de tentar novamente.
- **Responsividade:** interface adaptada para telas de celular e desktop.

### Diferenciais e detalhes adicionais

- **Estado mantido na URL:** busca (`?q=`), tipo (`?type=`), geração (`?gen=`) e página (`?page=`) ficam sincronizados na URL, facilitando o compartilhamento de links filtrados. Ao abrir os detalhes de um Pokémon e clicar em voltar, o estado anterior dos filtros é preservado.
- **Filtro por geração:** permite filtrar da 1ª Geração (Kanto) até a 9ª Geração (Paldea), combinando com busca e tipo.
- **Temas dinâmicos por região:** ao selecionar uma geração, o cabeçalho adapta suas cores e subtítulo em referência aos jogos clássicos daquela região (como _Gold & Silver_ em Johto e _Ruby, Sapphire & Emerald_ em Hoenn).
- **Lista de favoritos persistida no navegador:** marcação rápida nos cards ou nos detalhes salva no `localStorage`, com contador no topo e página dedicada (`/favorites`).
- **Som oficial e animação de batalha:** na tela de detalhes é possível ouvir o som oficial (_cry_) do Pokémon nos jogos e alternar entre a ilustração HD e o sprite animado de batalha.
- **Página 404 personalizada:** rotas inexistentes exibem o Snorlax dormindo no caminho, em referência ao bloqueio clássico da Rota 12 nos jogos da franquia.
- **Acessibilidade e testes automatizados:** uso de HTML semântico, atributos `aria-label`, `aria-pressed` e `aria-current`, respeito à preferência de sistema `prefers-reduced-motion` e 15 testes automatizados validando regras de filtro, formatação de dados, paginação e favoritos.

## Decisões Tomadas e Dificuldades Encontradas

- **Combinação de busca, tipo, geração e paginação na PokéAPI:** a API REST não oferece um endpoint único que aceite todos esses parâmetros juntos. Para resolver isso sem sobrecarregar a rede, acabei optando por buscar e manter em cache o índice de espécies (`/pokemon-species`, que já evita listar formas alternativas e megas com ID acima de 10000), cruzar os IDs filtrados usando `Set` no código e disparar `Promise.all` apenas para os 12 Pokémon visíveis na página atual.
- **Paginação de 12 itens:** escolhi 12 cards por página em vez de 20 porque 12 é múltiplo de 1, 2, 3 e 4 colunas, evitando linhas incompletas na grade em qualquer largura de tela.
- **Tratamento dos textos da espécie:** ao testar o retorno de `/pokemon-species`, percebi duas particularidades: a PokéAPI praticamente não possui descrições em `pt-BR` (já que os jogos principais não têm localização oficial em português) e muitos textos antigos vinham com quebras de controle invisíveis (`\f` e `\n`) no meio das frases. Então, criei um dicionário local para traduzir os 18 tipos na interface, limpei os caracteres de controle via expressão regular e configurei a busca de descrição para priorizar `pt-BR` com _fallback_ automático para inglês (`en`).
- **Identidade visual e evolução no Figma:** registrei no Figma a evolução das telas desde o esqueleto inicial até a versão final, ajustando o layout conforme novas ideias surgiam no caminho. Optei por um tema escuro global neutro inspirado no visor da Pokédex (mantendo referências pontuais como os três LEDs no topo, o favicon de Pokébola e a fonte _Pixelify Sans_ apenas nos títulos maiores, já que em tamanhos menores nos cards ela deixava algumas letras difíceis de ler). Nas cores, cheguei a cogitar um vermelho vivo remetendo à carcaça da Pokédex, porém decidi não usá-lo de forma predominante para evitar conflito visual com as cores dos 18 tipos e das 9 regiões. Também realizei ajustes específicos após testes em janelas anônimas e telas pequenas de celular para evitar estouro horizontal nos botões de ação.
- **Áudios oficiais na PokéAPI:** durante a evolução do projeto, decidi investigar se a PokéAPI disponibilizava os sons dos Pokémon e encontrei o campo `cries` para utilizá-los na tela de detalhes. Nessa pesquisa, entendi que a API traz os efeitos sonoros originais dos jogos e não as vozes do anime, tanto por questões de direitos autorais das gravações de TV quanto pelo fato de a dublagem do anime mudar em cada país.

## Link do Deploy

- **Aplicação em produção (Vercel):** [https://merx-pokemon-challenge.vercel.app/](https://merx-pokemon-challenge.vercel.app/)
- **Protótipo e evolução das telas (Figma):** [Visualizar no Figma](https://www.figma.com/design/ba4NWmDZuq5Lg9m4YTz7jI/Project-Merx?node-id=0-1&t=z5deiI3a7P2xHzGn-1)