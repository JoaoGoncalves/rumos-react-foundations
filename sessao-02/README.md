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
| `juntos/04-imutabilidade.js` | valores e referências, `===`, shallow copy vs deep copy, `const` não é imutável |
| `juntos/05-metodos-array.js` | `map`, `filter`, `reduce`, `find`, `some`/`every`, `toSorted`, `?.` e `??` |
| `juntos/07-event-loop.js` | em que ordem aparecem as letras? |
| `juntos/06-async.js` | Promises, `.then()`, `async`/`await`, `Promise.all`, `fetch` |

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

No fim da sessão entram no repositório: o código que escrevemos juntos, as soluções dos exercícios 01 a 04, o projeto `mymovies` da aula, os snippets e os slides.

**Para a sessão 3 (6.ª, 4 dez):** os exercícios 05 e 06 (arrays e async) em `sessao-01/js-moderno`, e acabar o exercício 2.1/2.2.
