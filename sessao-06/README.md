# Sessão 6 · Custom hooks e Context API

**React Foundations · Rumos · 4.ª 16 dez 2026 · 18:45–21:45**

## Antes da sessão

- `git pull` na pasta do repositório.
- O ponto de partida é o vosso mymovies da sessão 5 (ou o do repositório, na tag `sessao-05`).
- Hoje não instalamos nada: `npm start` (a API e o Vite).

## O que fazemos

1. **Custom hooks:** a lógica sai dos componentes para funções nossas: `useWindowSize()` e `useMovies()` (o `fetch` sai do `App`). E, só para ver, o TanStack Query.
2. **Exercício 6.1** (na aula): o `useDocumentTitle`; EXTRA: o `useLocalStorage`. Enunciado: `exercicio-6.1-use-document-title.md`.
3. **Context API:** os favoritos chegam ao `MovieCard` e ao `Header` sem passar pelo `MovieList` (sem prop drilling), e o updater do setter: `setFavoriteIds(prev => …)`.

## Depois da sessão (`git pull`)

- `mymovies/`, na raiz: o projeto de hoje (tag `sessao-06`), tal como ficou na aula: os custom hooks (`useWindowSize`, `useMovies`, `useDocumentTitle`, `useLocalStorage`) e os favoritos em Context.
- `sessao-06/snippets/`: o código da sessão, até onde chegámos (slide 19).
- `sessao-06/slides/`: os slides em PDF (1 a 19).
- `sessao-06/solucoes/`: a solução do exercício 6.1.

## Na próxima sessão (6.ª 18 dez)

Ficámos no slide 19. Começamos com uma revisão do Context, vemos quando usar Context e o **exercício 6.2** (o tema escuro com Context, enunciado em `exercicio-6.2-tema-escuro.md`), e depois seguimos para o routing com React Router.
