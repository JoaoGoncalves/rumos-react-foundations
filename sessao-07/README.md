# Sessão 7 · Context, outra vez, e routing

**React Foundations · Rumos · 6.ª 18 dez 2026 · 18:45–21:45**

## Antes da sessão

- `git pull` na pasta do repositório.
- Hoje todos partem do `mymovies/` do repositório: os favoritos por props (como na sessão 4), com os custom hooks da sessão 6. Quem quiser guardar a sua versão de 4.ª, copie a pasta antes do `git pull`.
- `npm start` (a API e o Vite). O pacote novo (`react-router`) instala-se na aula, depois do intervalo.

## O que fazemos

0. **O exemplo do avô** (`demo-avo/`): o mesmo ecrã com props (prop drilling) e com Context, lado a lado. Para correr: `cd sessao-07/demo-avo`, `npm install`, `npm run dev`.
1. **Context, mais simples:** os favoritos saem das props para a Context API, em 4 passos (criar, guardar o state no provider, embrulhar, ler com `use`). Depois comparamos com a versão de 4.ª (com o `useFavorites()`): é a mesma.
2. **Exercício 6.2** (na aula): o tema escuro com Context. Enunciado: `exercicio-6.2-tema-escuro.md`.
3. **Routing com React Router:** a lista passa a página (`HomePage`), o `App` passa a layout com `<Outlet />`, uma página por filme (`/movies/:id`, com `useParams`), `Link`, `NavLink`, a 404, o `<title>` do React 19 em cada página e o lazy loading (`lazy()` e `<Suspense>`).
4. **Exercício 7.1** (começa na aula, acaba em casa): a página dos favoritos. Enunciado: `exercicio-7.1-pagina-dos-favoritos.md`.

## Depois da sessão (`git pull` e `npm install`)

- `mymovies/`, na raiz: o projeto de hoje (tag `sessao-07`). Há um pacote novo: corram `npm install`.
- `sessao-07/snippets/`: o código da sessão.
- `sessao-07/slides/`: os slides em PDF.
- `sessao-07/solucoes/`: as soluções dos exercícios 6.2 e 7.1 (com o EXTRA, `HomePage-EXTRA.jsx`).

## Para casa

- Acabar o **exercício 7.1**, até 2.ª, 21/12.
