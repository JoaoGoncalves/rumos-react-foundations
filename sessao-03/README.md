# Sessão 3 · Componentes, props e listas

**React Foundations · Rumos · 6.ª, 4 dez 2026 · 18:45–21:45**

Objetivos da sessão:

1. Corrigir juntos os exercícios 05 e 06 (arrays e async).
2. Escrever JSX com dados: expressões dentro de `{ }`, ternários e `&&`.
3. Passar dados de um componente para outro com **props**.
4. Mostrar listas com `map` e perceber para que serve a `key`.

O state (`useState` e `onClick`) passou para o início da sessão 4.

---

## Antes da sessão

1. `git pull` na pasta do repositório.
2. Copiar a pasta `sessao-03` para a vossa `react-trabalho` (ao lado da `sessao-02`).
3. **Mover o vosso `mymovies` para a raiz da `react-trabalho`.** A partir de hoje é sempre o mesmo projeto, até ao fim do curso, por isso deixa de estar dentro da `sessao-02`. Com o `npm run dev` parado:

```bash
cd ~/Documents/react-trabalho
mv sessao-02/mymovies .
cd mymovies
npm run dev
```

No Windows, na PowerShell, os mesmos comandos funcionam. Confirmem que arranca e mostra o `Header`.

**Não arranca?** Usem o do repositório: copiem `rumos-react-foundations/mymovies` para a vossa `react-trabalho/` e, lá dentro, `npm install` e `npm run dev`.

Continuamos **no mesmo projeto**, `react-trabalho/mymovies`, até ao fim do curso: não é preciso criar outro.

---

## O que fazemos

| Parte | Tema | Onde |
|---|---|---|
| 1 | Correção dos exercícios 05 e 06 | `react-trabalho/sessao-01/js-moderno` |
| 2 | JSX com dados: o `MovieCard` e compor componentes | `src/components/MovieCard.jsx`, `src/App.jsx` |
| 3 | Exercícios 2.1 e 2.2 | [`../sessao-02/primeiro-componente-exercicio.md`](../sessao-02/primeiro-componente-exercicio.md) |
| 4 | Props: o filme chega de fora | `MovieCard({ movie })` |
| 5 | Listas com `map` e `key` | os 45 filmes no `App` |
| 6 | Exercício 3.1 | [`exercicio-3.1-movielist.md`](exercicio-3.1-movielist.md) |
| 7 | Exercício 3.2, para casa: números e realizadores | [`exercicio-3.2-numeros-e-realizadores.md`](exercicio-3.2-numeros-e-realizadores.md) |

`ficheiros-mymovies/index.css` — o `index.css` com os estilos novos (títulos das listas, e estilos que vamos usar nas próximas sessões). Copiem-no para o `src/` do vosso `mymovies` quando chegarmos ao exercício 3.1.

---

## Depois da sessão (`git pull`)

Na sessão de 4 dez corrigimos os exercícios 05 e 06, acabámos o `MovieCard` e o exercício 2.1/2.2, e vimos props, listas com `map` e `key` e o exercício 3.1, o `MovieList`. O state (`useState` e `onClick`) passou para o início da sessão 4. Já estão no repositório:

- `sessao-01/js-moderno/solucoes/` — as soluções dos exercícios 05 e 06 (`node solucoes/ver-05.js` e `ver-06.js`);
- `mymovies/`, na raiz — o projeto da aula: o `MovieCard` com props, o 2.1 e o 2.2, e o `MovieList` do 3.1 usado em quatro listas (`npm install` e `npm run dev`). A versão do fim desta sessão é a tag `sessao-03`;
- `snippets/sessao-03-snippets.md` (e `.txt`) — o código da sessão;
- `slides/Slides-Sessao-03.pdf` — os slides.

**Para a sessão 4 (4.ª, 9 dez):** o exercício 3.2 ([`exercicio-3.2-numeros-e-realizadores.md`](exercicio-3.2-numeros-e-realizadores.md)), com entrega até terça à noite. O EXTRA do 3.1 (ordenar pelo rating) continua de pé. E as leituras sobre state que estão no fim do enunciado do 3.2.

**Na 4.ª** começamos pelo state: hooks, `useState` e `onClick`, o botão de favorito em cada filme. Depois, a pesquisa por título (um input controlado e o state partilhado entre componentes) e os dados a chegar de uma API, com `useEffect` e `fetch`.
