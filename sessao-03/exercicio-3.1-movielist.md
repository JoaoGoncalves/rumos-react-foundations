# Exercício 3.1 · Uma lista de filmes reutilizável (sozinhos)

React Foundations · Sessão 3 · no vosso projeto `mymovies`. Um ficheiro por componente, em `src/components`.

Na aula, o `App` passou a mostrar todos os filmes com um `map`. Agora queremos **várias listas**, cada uma com o seu título, sem repetir código.

## 3.1 · O componente `MovieList`

1. Criar `src/components/MovieList.jsx`.
2. O `MovieList` recebe **duas props**: `title` (texto) e `movies` (um array de filmes).
3. Mostra, dentro de uma `<section>`:
   - um `<h2 className="section-title">` com o título e, entre parênteses, quantos filmes tem a lista: `Os melhores (4)`;
   - um `<div className="grid">` com um `MovieCard` por filme (`map`, e não se esqueçam da `key`).
4. Se a lista vier **vazia**, em vez da grelha mostra `<p className="empty">Nenhum filme</p>`.
5. No `App`, com os métodos de array da sessão 2, criar os arrays e usar o `MovieList` várias vezes:
   - `"Os melhores"`: rating igual ou superior a 9;
   - `"Deste século"`: do ano 2000 em diante;
   - `"Do futuro"`: depois de 2026 (tem de aparecer "Nenhum filme");
   - `"Todos os filmes"`.

Dicas: `function MovieList({ title, movies })` tira as props com destructuring; um ternário no JSX escolhe entre a mensagem e a grelha; o `MovieCard` não muda.

Para ficar com bom aspeto, copiem o `index.css` novo: na pasta `react-trabalho/mymovies`,

```bash
cp ../sessao-03/ficheiros-mymovies/index.css src/
```

## EXTRA (opcional) · Ordenar pelo rating

1. O `MovieList` passa a aceitar uma prop opcional `sortByRating` (`true`/`false`, por omissão `false`).
2. Se for `true`, mostra os filmes do **maior para o menor rating**, sem alterar o array que recebeu (lembram-se do `toSorted`?).
3. Os filmes **sem rating** (`null`) ficam no fim.
4. No `App`: `<MovieList title="Os melhores" movies={bestMovies} sortByRating />` (uma prop sem valor é `true`).

Pergunta para pensarem: marquem **The Dark Knight** como favorito em "Os melhores". Porque é que não fica marcado em "Deste século"? Falamos disto na sessão 4.

A solução do 3.1 chega ao repositório no fim da sessão (`git pull`), no `mymovies/` da raiz. A do EXTRA, na sessão 4.
