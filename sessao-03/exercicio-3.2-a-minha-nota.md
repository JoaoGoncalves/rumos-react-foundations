# Exercício 3.2 · A minha nota (para casa)

React Foundations · Sessão 3 · no vosso projeto `mymovies`. Um ficheiro por componente, em `src/components`. **Entrega até terça, 8 de dezembro, à noite.**

Cada filme já mostra o rating do IMDb. Agora cada um de vocês dá a **sua** nota, de 1 a 5 estrelas. Usa só o que vimos até hoje: props, listas com `map` e `key`, `useState` e `onClick`.

Os estilos (`.stars`, `.star`, `.score`, `.clear` e `.decades`) já estão no `index.css` novo da sessão 3 (`sessao-03/ficheiros-mymovies/index.css`). Se ainda não o copiaram no 3.1, copiem-no agora.

## 3.2 · O componente `StarRating`

1. Criar `src/components/StarRating.jsx` e usá-lo no `MovieCard`, por baixo do `card-footer`.
2. O `StarRating` guarda a nota com `useState`. Começa em `0`, que quer dizer "sem nota".
3. Dentro de um `<div className="stars">`, mostra **5 botões** (`className="star"`), gerados com `map` sobre `[1, 2, 3, 4, 5]` (com `key`). Cada botão mostra `★` se o número dele for **menor ou igual** à nota, e `☆` se não for.
4. Clicar numa estrela muda a nota para o número dessa estrela.
5. Quando há nota, aparecem ao lado:
   - `<span className="score">3/5</span>`;
   - um `<button className="clear">Limpar</button>` que volta a pôr a nota a `0`.

   Sem nota, nenhum dos dois aparece.
6. Cada cartão tem a sua nota, tal como o favorito.

**Dicas**

- Para passar o número da estrela, o `onClick` precisa de uma arrow function: `onClick={() => setMyRating(n)}`. Sem ela, `onClick={setMyRating(n)}` corria logo no render (o "Too many re-renders" que vimos na aula).
- Para mostrar várias coisas só quando há nota: `{myRating > 0 && ( <>…</> )}`. O `<>…</>` é um fragment: agrupa sem acrescentar um `<div>`.
- Acessibilidade: ``aria-label={`${n} estrelas`}`` em cada botão, para quem usa um leitor de ecrã.

## EXTRA · Filtrar por década

1. No `App`, um `useState` para a década escolhida. Começa em `null`, que quer dizer "todas".
2. As décadas calculadas a partir dos filmes, com os métodos de array da sessão 2:
   - `Math.floor(year / 10) * 10` transforma 1994 em 1990;
   - `new Set(...)` tira os repetidos;
   - `toSorted` ordena.
3. Um `<nav className="decades">` com um botão **Todas** e um botão por década (`1950s`, `1960s`…), gerados com `map`.
4. Clicar num botão muda a década. O botão escolhido tem a classe `active`.
5. A última lista do `App` passa a mostrar só os filmes da década escolhida, com o título `Década de 1990` (ou `Todos os filmes` quando não há década escolhida). As outras listas ficam como estão.

**Dica:** a lista filtrada não precisa de um state próprio. Calculem-na no `App` a partir da década, em cada render: `const visibleMovies = decade === null ? movies : movies.filter(...)`.

## Antes de entregar

- [ ] Um componente por ficheiro, em `src/components`.
- [ ] Props com destructuring.
- [ ] `key` em todas as listas.
- [ ] O state só muda com o `set`, nunca com `myRating = 3`.
- [ ] O `onClick` recebe uma função.
- [ ] Hooks só no topo dos componentes (Rules of Hooks).
- [ ] A consola do browser sem avisos, e `npm run lint` sem erros.

## Entregar

Até **terça, 8 de dezembro, à noite**, de uma destas formas:

- **Partilhar comigo o repositório** do vosso `mymovies` no GitHub (utilizador `JoaoGoncalves`);
- ou **enviar por email** para **edu@joaogoncalves.net** a pasta do projeto num `.zip`, **sem a `node_modules`** (e sem a `dist`). Em macOS ou Linux, na pasta que contém o `mymovies`:

```bash
zip -r mymovies-o-vosso-nome.zip mymovies -x "mymovies/node_modules/*" "mymovies/dist/*"
```

No Windows: apaguem primeiro a pasta `node_modules` (volta com `npm install`) e depois, no Explorador, botão direito › Comprimir para ficheiro ZIP.

A solução chega ao repositório na sessão 4.
