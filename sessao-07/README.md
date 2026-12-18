# Sessão 7 · Context, outra vez, e routing

**React Foundations · Rumos · 6.ª 18 dez 2026 · 18:45–21:45**

## O que fizemos

0. **O exemplo do avô** (`demo-avo/`): o mesmo ecrã com props (prop drilling) e com Context, lado a lado. Para correr: `cd sessao-07/demo-avo`, `npm install`, `npm run dev`.
1. **Context, mais simples:** os favoritos saíram das props para a Context API, em 4 passos (criar, guardar o state no provider, embrulhar, ler com `use`). Comparámos com a versão de 4.ª (com o `useFavorites()`, na tag `sessao-06`): é a mesma.
2. **Exercício 6.2** (na aula): o tema escuro com Context, com o botão no `Header`. Enunciado: `exercicio-6.2-tema-escuro.md`; solução em `solucoes/exercicio-6.2/`.
3. **Routing com React Router:** `npm i react-router`, a lista passou a página (`HomePage`), o `App` passou a layout com `<Outlet />`, as rotas no `main.jsx` (`BrowserRouter`, `Routes`, `Route`, `index`), a página 404 (`path="*"`) e uma página simples (`/about`) com um menu (`Link` e `NavLink`).

## Depois da sessão (`git pull` e `npm install`)

- `mymovies/`, na raiz: o projeto como ficou na aula (tag `sessao-07`). Há um pacote novo, o `react-router`: corram `npm install` dentro de `mymovies/`.
- `sessao-07/snippets/`: o código da sessão, até onde chegámos.
- `sessao-07/slides/`: os slides em PDF (1 a 18).
- `sessao-07/solucoes/exercicio-6.2/`: a solução do tema escuro.

## Na 2.ª feira (21 dez)

- Continuamos o routing: parâmetros no URL (`useParams`), uma página para cada filme, o `<title>` do React 19 e o lazy loading.
- O exercício 7.1 (a página dos favoritos, `exercicio-7.1-pagina-dos-favoritos.md`) fica para depois disso.
- Depois, formulários com `useActionState`.

## Para casa

- Quem não acabou o 6.2 na aula: acabar, com a ajuda da solução.
