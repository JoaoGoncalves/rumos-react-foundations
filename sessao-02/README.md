# Sessão 2 · Imutabilidade, arrays, assíncrono e o primeiro React

**React Foundations · Rumos · 4.ª, 2 dez 2026 · 18:45–21:45**

Objetivos da sessão:

1. Perceber a imutabilidade (copiar, nunca alterar) e corrigir juntos os exercícios 01 a 04.
2. Escrever código declarativo com os métodos de array.
3. Perceber como o JavaScript faz coisas "ao mesmo tempo" com uma só thread: o event loop, as Promises e o `async`/`await`.
4. Criar o primeiro projeto React, já com filmes (o mesmo contrato da API MyMovies).

---

## Antes da sessão

1. `git pull` na pasta do repositório.
2. Copiar a pasta `sessao-02` para a vossa `react-trabalho` (ao lado da `sessao-01`).
3. Ter os exercícios 01 a 04 feitos (ou tentados!) em `react-trabalho/sessao-01/js-moderno`.
4. Ver o vídeo do Philip Roberts sobre o event loop: https://www.youtube.com/watch?v=8aGhZQkoFbQ

---

## Parte 1 e 2 · JavaScript moderno (continuação)

Continuamos na pasta `react-trabalho/sessao-01/js-moderno`. Os ficheiros que escrevemos juntos vão para `juntos/`:

| Ficheiro | Tema |
|---|---|
| `juntos/05-imutabilidade.js` | valores e referências, `===`, shallow copy vs deep copy, `const` não é imutável |
| `juntos/06-metodos-arrays.js` | `map`, `filter`, `reduce`, `find`, `?.` e `??` |
| `juntos/07-async.js` | Promises, `.then()`, `async`/`await`, `Promise.all`, `fetch` |

O event loop ("em que ordem aparecem as letras?") está nos snippets e nos slides 16 a 20.

Correr com `node juntos/<ficheiro>.js`.

---

## Parte 3 · O primeiro projeto React — `ficheiros-mymovies/`

Num terminal (no Windows, Git Bash), na pasta `react-trabalho/sessao-02`:

```bash
npm create vite@latest mymovies -- --template react
cd mymovies
npm install
cp ../ficheiros-mymovies/db.json .
cp ../ficheiros-mymovies/index.css src/
rm src/App.css
npm run dev
```

Abrir http://localhost:5173.

- `db.json` — 45 filmes com o mesmo contrato da API MyMovies do módulo de Spring Boot: `{ id, title, director, year, rating }`. Na sessão 4 passa a ser servido por uma API (json-server).
- `index.css` — o aspeto da app (não faz parte do módulo: é só para ficar apresentável).

O exercício da sessão está em [`primeiro-componente-exercicio.md`](primeiro-componente-exercicio.md).

---

## Depois da sessão (`git pull`)

Na sessão de 2 dez vimos a imutabilidade e corrigimos os exercícios 01 a 04, os métodos de array, o event loop e as Promises com `async`/`await`. No React, criámos o projeto `mymovies` com o Vite, vimos como arranca e escrevemos o primeiro componente, o `Header` (slide 31). Já estão no repositório:

- `sessao-01/js-moderno/juntos/` — o código que escrevemos juntos (`05-imutabilidade.js`, `06-metodos-arrays.js`, `07-async.js`);
- `sessao-01/js-moderno/solucoes/` — as soluções dos exercícios 01 a 04;
- `mymovies/` — o projeto React da aula, até ao `Header` (`npm install` e `npm run dev`). Desde a sessão 3 está na raiz do repositório, porque é o mesmo projeto até ao fim; a versão do fim desta sessão é a tag `sessao-02` (`git checkout sessao-02`, e `git checkout main` para voltar);
- `snippets/sessao-02-snippets-parte1.md` (e `.txt`) — o código da sessão até ao `Header`;
- `slides/Slides-Sessao-02-parte1.pdf` — os slides 1 a 31.

**Para a sessão 3 (6.ª, 4 dez), sozinhos: os exercícios 05 e 06** (arrays e async), na vossa pasta `react-trabalho/sessao-01/js-moderno`. Entregam pelo Moodle até 6.ª: a resposta no tópico do fórum, ou o link de um repositório git para onde me convidem.

**Na 6.ª** revemos o arranque do projeto React, fazemos juntos o `MovieCard` (o JSX com os dados dos filmes) e os exercícios 2.1 e 2.2 na aula. Depois, props e listas.
