# Sessão 5 · Effects e dados de uma API

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 2.ª 14 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · 👀 SÓ VER é para ver no ecrã do formador, sem escrever · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

**Nos blocos de código:** `// 🆕 NOVO` marca o que se acrescenta, `// ✏️ MUDA` o que se altera (com o antes) e `// ❌ SAI` o que se apaga, sempre em relação à versão anterior do mesmo ficheiro. O que não tem marca fica como estava.

- Antes de começar: onde ficámos 3 · o ciclo do useState (solução do 4.2) 4
- Parte 1 · Effects: side effects 6 · useEffect 7 → juntos 8 · cleanup 9 → juntos 10 · as quatro formas 11 · sozinhos 12 · solução 13 · intervalo 14 (20:20)
- Parte 2 · Dados de uma API: de onde vêm os dados 16 → juntos 17 · fetch e os três states 18 → juntos 19
- Parte 3 · A vossa API Java: CORS 21 · o proxy do Vite 22 → juntos 23
- Fecho: cábula 24 · resumo 25 · até 4.ª 26

---

## Antes de começar

- `git pull` na pasta do repositório. O ponto de partida é o vosso mymovies da sessão 4 (ou o do repositório, na tag `sessao-04`).
- Vamos instalar dois pacotes novos: é preciso internet.

### 📋 RESUMO · O ciclo do useState (a solução do 4.2) · slide 4

```text
  1 · clique              2 · re-render                      3 · ecrã
  onClick       ──────▶   o React chama StarRating()  ──────▶  ★★★☆☆ 3/5
  setMyRating(3)          outra vez: myRating vale 3
     ▲                                                            │
     └──────────── o próximo clique recomeça o ciclo ◀────────────┘
```


```jsx
// src/components/StarRating.jsx
import { useState } from 'react';

const STARS = [1, 2, 3, 4, 5];

export default function StarRating() {
  // 1 · o state é a memória do componente; 0 = sem nota
  const [myRating, setMyRating] = useState(0);

  return (
    <div className="stars">
      {STARS.map((n) => (
        // 2 · só muda com o set, e cada set faz um novo render
        <button key={n} className="star" onClick={() => setMyRating(n)}>
          {n <= myRating ? '★' : '☆'}
        </button>
      ))}
      {myRating > 0 && (
        <>
          <span className="score">{myRating}/5</span>
          <button className="clear" onClick={() => setMyRating(0)}>Limpar</button>
        </>
      )}
    </div>
  );
}

// src/components/MovieCard.jsx: por baixo do coração
<StarRating />
```

- **O state é a memória do componente:** `const [myRating, setMyRating] = useState(0)`. O `useState` devolve o valor atual e a função para o mudar; o `0` é o valor inicial.
- **Só muda com o `set`:** `setMyRating(n)`, nunca `myRating = 3`. Cada `set` faz o React desenhar o componente outra vez (re-render) com o valor novo.
- **Cada componente tem a sua memória:** cada cartão tem o seu `StarRating`, e por isso a sua nota. O mesmo filme noutra lista tem outra nota. Para a partilhar, subia-se o state para o `App`, como os favoritos (lifting state up).
- **O erro clássico:** `myRating = 3` muda a variável, mas o React não sabe: não há re-render e o ecrã fica igual. Só o `set` avisa o React.
- `onClick={() => setMyRating(n)}`: com uma arrow function, porque queremos passar o `n`. Sem ela, o `set` corria logo no render ("Too many re-renders").

## Parte 1 · Effects

### 📖 TEORIA · Side effects · slide 6

- Um componente é uma **função pura**: as mesmas props e o mesmo state dão sempre o mesmo JSX (UI = f(state)). O render pode correr muitas vezes, por isso não pode mexer fora do componente.
- Um **side effect** é tudo o que toca no mundo de fora: o título da página (`document.title`), o `localStorage`, eventos da janela (`addEventListener`), timers (`setInterval`, `setTimeout`), medir o DOM, pedidos à rede (`fetch`).
- Primeiro: o título, o `localStorage` e a janela; no exercício 5.1, um timer; depois do intervalo, os pedidos à API.

### 📖 TEORIA · useEffect · slide 7

```jsx
import { useEffect, useState } from 'react';

useEffect(() => {
  // o effect: corre depois do render
  document.title = `MyMovies (${favoriteIds.length} ❤️)`;
}, [favoriteIds]); // as dependências
```

- O React corre o effect **depois** de o ecrã estar atualizado: render → ecrã → effect.
- As **dependências** são os valores de props ou state que o effect usa. Depois de cada render, o React compara-os com os do render anterior e, se algum mudou, corre o effect outra vez.

| | Quando corre | Exemplo |
|---|---|---|
| `useEffect(fn)` | depois de cada render | quase nunca é o que queremos |
| `useEffect(fn, [])` | só depois do 1.º render | ligar um listener à janela |
| `useEffect(fn, [favoriteIds])` | quando `favoriteIds` muda | o título, o `localStorage` |

### ✍️ STOP · ESCREVER JUNTOS · O título da página e o localStorage · slide 8

> `src/App.jsx` (só as partes que mudam; o resto fica como no fim da sessão 4)

```jsx
import { useEffect, useState } from 'react'; // ✏️ MUDA: junta-se o useEffect (antes: import { useState } from 'react';)

// ✏️ MUDA: o valor inicial (antes: useState([]))
// Os favoritos começam com o que ficou guardado no localStorage.
// Com uma função, o useState só a corre no 1.º render (lazy initial state).
const [favoriteIds, setFavoriteIds] = useState(
  () => JSON.parse(localStorage.getItem('favoriteIds')) ?? [] // <- MUDAR
);

// 🆕 NOVO: os dois effects, depois dos useState
// Effect 1 · o título da página: corre depois do render, sempre que favoriteIds muda
useEffect(() => {
  document.title = `MyMovies (${favoriteIds.length} ❤️)`;
}, [favoriteIds]);

// Effect 2 · guardar os favoritos no browser, para sobreviverem ao F5
useEffect(() => {
  localStorage.setItem('favoriteIds', JSON.stringify(favoriteIds));
}, [favoriteIds]);
```

- Ponham um `console.log` no effect 1: corre quando clicam num coração, e **não** quando escrevem na pesquisa. São as dependências a trabalhar. Tirem o `[favoriteIds]` e vejam a diferença (e voltem a pô-lo).
- O `localStorage` guarda pares chave → **texto**, no browser, e sobrevive ao F5. Por isso `JSON.stringify` para gravar e `JSON.parse` para ler.
- Ler não é um effect: é o **valor inicial** do state. Com uma função, `useState(() => …)`, só se lê no 1.º render. (Também se pode ler num `useEffect` com `[]` e fazer `set`, mas isso dá um render a mais, com o valor vazio primeiro.)
- Na primeira visita não há nada guardado: o `getItem` devolve `null`, o `JSON.parse(null)` também, e o `?? []` dá o array vazio.
- Vejam a chave em **F12 › Application › Local Storage › localhost:5173**.

### 📖 TEORIA · Cleanup · slide 9

- Alguns effects ligam-se a algo que continua a existir: um event listener, um timer. Se o componente sai do ecrã e ninguém os desliga, ficam a correr.
- Por isso o effect pode **devolver uma função**, a *cleanup function*. O React chama-a:
  - quando o componente **sai do ecrã** (unmount);
  - e, se as dependências mudarem, **antes de correr o effect outra vez**.
- **StrictMode**, só em desenvolvimento: o React monta, desmonta e volta a montar cada componente, para apanhar effects sem cleanup. Na consola aparece effect → cleanup → effect. Em produção, só o effect.

### ✍️ STOP · ESCREVER JUNTOS · O tamanho da janela · slide 10

> `src/components/WindowSize.jsx` (novo)

```jsx
// 🆕 NOVO: o ficheiro todo
import { useEffect, useState } from 'react';

// Sessão 5: um effect com cleanup.
// O effect liga-se a algo fora do React (o window); o cleanup desliga-o.
function getSize() {
  return { width: window.innerWidth, height: window.innerHeight };
}

export default function WindowSize() {
  // getSize sem parênteses: lazy initial state, o React só a chama no 1.º render
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    function handleResize() {
      setSize(getSize());
    }

    window.addEventListener('resize', handleResize);
    console.log('➕ addEventListener');

    // Cleanup: o React corre-o quando o componente sai do ecrã
    // (e antes de repetir o effect, se as dependências mudarem)
    return () => {
      window.removeEventListener('resize', handleResize);
      console.log('➖ removeEventListener');
    };
  }, []); // [] = ligar uma vez, quando o componente aparece

  return <p className="window-size">📐 {size.width} × {size.height}px</p>;
}
```

> `src/components/Footer.jsx`

```jsx
import WindowSize from './WindowSize'; // 🆕 NOVO

const course = {
    name: 'React Foundations',
    provider: 'Rumos',
    sessions: 9,
}

export const Footer = () => {

    const {name, provider, sessions} = course;
    const description = `${name} • ${provider} • ${sessions} sessões`;

  // ✏️ MUDA: o return passa a ter várias linhas (antes: return <footer className="footer">{description}</footer>)
  return (
    <footer className="footer">
      {description}
      <WindowSize /> {/* 🆕 NOVO: sempre visível */}
    </footer>
  )
}
```

- **`useState(getSize)` e não `useState(getSize())`:** reparem nos parênteses.

```jsx
useState(getSize());  // passa o RESULTADO: getSize() corre em cada render (a cada resize),
                      // e o React só usa o valor do 1.º render; os outros vão fora
useState(getSize);    // passa a FUNÇÃO: o React só a chama no 1.º render (lazy initial state)
useState(() => JSON.parse(localStorage.getItem('favoriteIds')) ?? []);  // o mesmo, com uma arrow function
```

Aqui o custo é pequeno (ler o tamanho da janela é rápido), mas com o `localStorage` ou com um cálculo pesado faz diferença. É a mesma ideia do `onClick={toggleFavorite}` contra `onClick={toggleFavorite()}`: a função, ou o resultado de a chamar já.
- O `handleResize` fica **dentro** do effect: o `removeEventListener` tem de receber a mesma função que o `addEventListener`.
- O `WindowSize` está sempre no Footer, por isso nunca sai do ecrã. O cleanup fica na mesma: corre se o componente sair (unmount) e o StrictMode testa-o ao abrir.
- **Consola:** ao abrir, `➕ ➖ ➕` (o StrictMode a testar que o cleanup desfaz o que o effect fez). Regra: o que o effect liga, o cleanup desliga.
- **Experimentem partir tudo** (sem o `[]` e sem o `return`), para ver porque é que os dois existem:

```jsx
useEffect(() => {
  function handleResize() {
    console.log('resize', window.innerWidth);   // para se ver cada listener a disparar
    setSize(getSize());
  }
  window.addEventListener('resize', handleResize);
  console.log('➕ addEventListener');
  // ❌ SAI (só para experimentar): o return do cleanup
});                                              // ❌ SAI (só para experimentar): o []
```

  Redimensionem durante uns segundos: cada render acrescenta mais um listener e ninguém remove nenhum. Cada resize faz `setSize` → render → mais um listener. A consola enche e a página fica cada vez mais lenta (pode mesmo congelar). Na consola do browser, `getEventListeners(window).resize?.length ?? 0` mostra o número a crescer.

  Depois reponham, por esta ordem:
  1. **O `return` (o cleanup):** passa a ➖ ➕ a cada resize, mas sempre com **1** listener. A página já não pesa.
  2. **O `[]`:** só **1** ➕ ao abrir. É a versão certa.

  Sem cleanup e sem dependências, cada render deixa lixo para trás. O cleanup arruma; as dependências evitam o trabalho.
- É o mesmo padrão para um `setInterval` (com `clearInterval` no cleanup) (o exercício 5.1) e, na Parte 2, para um `fetch`.

### 📋 RESUMO · O useEffect em quatro formas · slide 11

```jsx
// 1 · depois de cada render (sem array): raramente é o que queremos
useEffect(() => {
  console.log('render');
});

// 2 · só quando o componente aparece (array vazio)
useEffect(() => {
  console.log('montado');
}, []);

// 3 · quando um valor muda (os valores que o effect usa)
useEffect(() => {
  document.title = `MyMovies (${favoriteIds.length} ❤️)`;
}, [favoriteIds]);

// 4 · com cleanup: ao sair do ecrã e antes de repetir o effect
useEffect(() => {
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);
```

### 🧑‍💻 SOZINHOS · Exercício 5.1 · Um relógio no Header · slide 12

O enunciado completo está em `sessao-05/exercicio-5.1-relogio.md`. Cerca de 15 minutos.

**Antes de começar: duas peças de JavaScript**

```js
// 1 · A hora atual
const now = new Date();                 // um objeto com a data e a hora deste momento
now.toLocaleTimeString('pt-PT');        // "18:45:03": só a hora, em texto

// 2 · Repetir uma função de X em X milissegundos
const id = setInterval(() => {
  console.log('tick');                  // corre a cada 1000 ms = 1 segundo
}, 1000);

clearInterval(id);                      // pára o intervalo (precisa do id)
```

- Para quem vem do Java: `new Date()` é "agora", como o `new Date()` / `LocalDateTime.now()`. O `setInterval` é um Timer que repete: devolve um **id**, e o `clearInterval(id)` cancela-o.
- O `setInterval` é como o listener do resize: liga-se a algo fora do React e fica a correr. Por isso vai para um `useEffect` com `[]`, e o `clearInterval` vai para o cleanup. É o mesmo padrão do WindowSize.

- Um componente novo, `src/components/Clock.jsx`, com a hora num state.
- Um `useEffect` com `setInterval` de 1000 ms que atualiza a hora; o cleanup chama `clearInterval`.
- Mostrar o `<Clock />` no `Header`.
- **EXTRA:** o título do separador também mostra o que se escreve na pesquisa: `MyMovies (2 ❤️) · "dark"`.

## ☕ Intervalo · slide 14

---

## Parte 2 · Dados de uma API

### 📖 TEORIA · De onde vêm os dados · slide 16

- O **json-server** é uma API REST falsa: lê o `db.json` e responde em JSON, como a API MyMovies do módulo anterior.
- O React faz um pedido HTTP com o `fetch` e recebe um array de filmes. O contrato: `GET /movies` → `[{ id, title, director, year, rating }, …]`.
- O `run-p`, do pacote **npm-run-all2**, corre dois scripts em paralelo: a API e o Vite, com um só `npm start`. `Ctrl+C` pára os dois.

### ✍️ STOP · ESCREVER JUNTOS · A API com json-server · slide 17

Parar o `npm run dev` e, na pasta do mymovies:

```bash
npm i -D json-server npm-run-all2
```

> `package.json` (os scripts). 🆕 NOVO: as linhas `"api"` e `"start"`; o resto fica igual. O `npm i -D` também junta o `json-server` e o `npm-run-all2` às `devDependencies` (isso é automático). Não escrevam comentários no `package.json`: o JSON não os aceita.

```json
"scripts": {
  "dev": "vite",
  "api": "json-server db.json --port 3000",
  "start": "run-p api dev",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview"
},
```

```bash
npm start
```

- Abram http://localhost:3000/movies (os 45 filmes) e http://localhost:3000/movies/1 (um filme).
- O json-server 1.x já relê o `db.json` quando muda: não é preciso o `--watch`.
- Atenção: um `POST`, `PUT`, `PATCH` ou `DELETE` grava no `db.json`. Hoje só lemos.
- O json-server devolve os ids como texto (`"1"`). Os favoritos guardados antes (`[1,3]`) deixam de bater certo: limpem o `localStorage` (F12 › Application › Local Storage › botão direito › Clear).

### 📖 TEORIA · Dados de uma API: três states · slide 18

- Um pedido à rede demora: o 1.º render acontece **sem dados**. Por isso o state começa vazio (`[]`) e com `isLoading` a `true`.
- Três states, três ecrãs: a carregar, erro ou as listas.
- O `useEffect` não pode ser `async`: a função `async` fica lá dentro e chama-se logo a seguir.
- O `fetch` só rejeita quando não há rede. Um 404 ou um 500 chegam como resposta normal: por isso o `res.ok`.
- `[]` no fim: só depois do 1.º render. Sem ele, cada `setMovies` fazia um render, que fazia outro `fetch`… em ciclo.

### ✍️ STOP · ESCREVER JUNTOS · Os filmes da API · slide 19

> `src/App.jsx` (completo, com o endereço do json-server; sai o `import db`)

```jsx
import { useEffect, useState } from 'react';
// ❌ SAI: import db from '../db.json';

import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieList from './components/MovieList';
import SearchBar from './components/SearchBar';

function App() {

  // 🆕 NOVO: os três states do pedido
  // Sessão 5 · os filmes vêm da API: o state começa vazio e enche-se depois do fetch
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');

  // Os favoritos começam com o que ficou guardado no localStorage.
  // Com uma função, o useState só a corre no 1.º render (lazy initial state).
  const [favoriteIds, setFavoriteIds] = useState(
    () => JSON.parse(localStorage.getItem('favoriteIds')) ?? []
  );

  // 🆕 NOVO: o effect do fetch (os outros dois effects ficam como estavam)
  // Effect 1 · ir buscar os filmes depois do 1.º render ([] = só uma vez)
  useEffect(() => {
    async function loadMovies() {
      try {
        // O endereço completo do json-server (na Parte 3 passa a '/api/movies', com o proxy)
        const res = await fetch('http://localhost:3000/movies');
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`); // o fetch não rejeita num 404 ou 500
        }
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, []);

  // Effect 2 · o título da página: corre depois do render, sempre que favoriteIds muda
  // (EXTRA 5.1: com a pesquisa no título, query também entra nas dependências)
  useEffect(() => {
    const search = query ? ` · "${query}"` : '';
    document.title = `MyMovies (${favoriteIds.length} ❤️)${search}`;
  }, [favoriteIds, query]);

  // Effect 3 · guardar os favoritos no browser, para sobreviverem ao F5
  useEffect(() => {
    localStorage.setItem('favoriteIds', JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  function toggleFavorite(id){
    setFavoriteIds(
      favoriteIds.includes(id)
        ? favoriteIds.filter( favId => favId !== id)
        : [...favoriteIds, id]
    )
  }

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter( m => m.title.toLowerCase().includes(text)); // ✏️ MUDA (antes: db.movies.filter)

  const bestMovies = visibleMovies.filter( m => m.rating >= 9);
  const thisCentury = visibleMovies.filter( m => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter( m => m.year >= 2026);

  // 🆕 NOVO: escolhe o que mostrar (a carregar, erro ou as listas)
  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return <p className="status error">Não foi possível carregar os filmes ({error}).</p>;
    }
    return (
      <>
        <MovieList title='Os Melhores' movies={bestMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title='Deste Século' movies={thisCentury} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Do Futuro' movies={fromTheFuture} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Todos Os Filmes' movies={visibleMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
      </>
    );
  }
  // (as quatro MovieList saíram do return e vieram para aqui, sem mudar)

  return (
    <>
      <main className="app">
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        {/* ✏️ MUDA: no lugar das quatro MovieList */}
        {renderContent()}
      </main>
      <Footer />
    </>
  )
}

export default App
```

> `src/index.css` (🆕 NOVO: colar no fim)

```css
.status {
  margin-top: 2rem;
  color: var(--text-muted);
}

.status.error {
  padding: 0.75rem 1rem;
  border-radius: 12px;
  color: #a40e26;
  background: #ffebe9;
}
```

- O resto do App não mudou: o `visibleMovies`, os favoritos e as listas já trabalhavam sobre um array. Só mudou de onde vem: `db.movies` passou a `movies`.
- **F12 › Network:** o pedido `movies`, o status 200 e a resposta. No StrictMode aparecem dois pedidos (em produção, só um).
- Para ver o "A carregar…" (em localhost a resposta é quase instantânea): simular um servidor lento com uma linha **antes do `fetch`**, dentro do `try`. Depois da demonstração, apaguem-na.

```jsx
// 🆕 NOVO · só para a aula: esperar 2 segundos antes do pedido
await new Promise((resolve) => setTimeout(resolve, 2000));
```

  O `await` espera por uma Promise que só resolve ao fim de 2 s: o `setTimeout` "embrulhado" numa Promise, para se poder usar com `await`. Também se pode usar o throttling "Slow 4G" no Network, mas em localhost quase não se nota.
- Experimentem `/moviez`: HTTP 404, e é o nosso `res.ok` que o transforma em erro. Parar a API dá "Failed to fetch": aí é o `fetch` que rejeita.

---

## Parte 3 · A vossa API Java

### 📖 TEORIA · CORS · slide 21

- **Origem** = protocolo + domínio + porta. `localhost:5173` e `localhost:8081` são origens diferentes.
- O browser só deixa o JavaScript ler a resposta de outra origem se a API mandar o cabeçalho `Access-Control-Allow-Origin`. Se não mandar, a consola mostra "blocked by CORS policy".
- O json-server manda esse cabeçalho; a vossa API Spring Boot, por omissão, não.
- Duas soluções: configurar o CORS no backend (é trabalho do backend) ou, em desenvolvimento, o **proxy do Vite**: quem fala com a API é o Vite, servidor a servidor, e o CORS só existe no browser.

### 📖 TEORIA · O proxy do Vite · slide 22

- O React pede sempre `/api/movies` ao próprio Vite (mesma origem). O Vite reencaminha para a API.
- json-server: target na porta 3000 **com** `rewrite` (tira o `/api`, porque o json-server serve em `/movies`).
- Spring Boot: target na porta 8081 **sem** `rewrite` (os endpoints já começam por `/api`).
- Só existe em desenvolvimento (`npm run dev` / `npm start`).

### ✍️ STOP · ESCREVER JUNTOS · O proxy para /api · slide 23

> `vite.config.js`

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 🆕 NOVO: o bloco server, até ao fim
  // Sessão 5: o React pede sempre /api/movies; o Vite reencaminha o pedido.
  server: {
    proxy: {
      // Na aula: o json-server (npm run api), em http://localhost:3000/movies
      '/api': {
        target: 'http://localhost:3000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // Com a API Spring Boot do módulo anterior (opcional): só muda o target, sem rewrite
      // '/api': { target: 'http://localhost:8081' },
    },
  },
})
```

> `src/App.jsx` (só muda o `fetch`)

```jsx
// ✏️ MUDA (antes: fetch('http://localhost:3000/movies'))
const res = await fetch('/api/movies');
```

- Alterar o `vite.config.js` obriga a reiniciar o `npm start`.
- Abram http://localhost:5173/api/movies: o JSON, agora pelo Vite. No Network, o pedido é para `localhost:5173`.
- **Com a vossa API Spring Boot:** arranquem-na (porta 8081), comentem o `/api` do json-server, descomentem o da linha do Spring Boot e reiniciem o `npm start`. O React não muda.
- Se aparecerem cartões vazios, a API devolve outros nomes de campos: comparem a resposta no Network com o `db.json` (é o contrato).
- Se a API estiver parada, o Vite responde com erro (500 ou 502) e escreve "http proxy error" no terminal.
- **Mais à frente:** o que fizemos à mão (loading, erro e dados) é tão comum que há bibliotecas que o fazem por nós, como o TanStack Query. Primeiro é preciso perceber o que elas escondem. Na sessão 6, o `fetch` sai do App para o nosso custom hook, `useMovies()`.

---

## 📋 RESUMO · A sintaxe de hoje · slide 24

```jsx
// um timer, com cleanup
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);

// dados de uma API: três states
useEffect(() => {
  async function load() {
    try {
      const res = await fetch('/api/movies');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }
  load();
}, []);
```

```json
"api": "json-server db.json --port 3000",
"start": "run-p api dev"
```

## Resumo da sessão · slide 25

- **Effects:** o `useEffect` sincroniza com o que está fora do React; as dependências dizem quando volta a correr.
- **Cleanup:** o effect liga, o cleanup desliga (listeners, timers).
- **Dados de uma API:** `fetch` num effect, com loading, erro e dados.
- **Proxy e CORS:** o Vite fala com a API; o browser deixa de bloquear.

## Até 4.ª feira · slide 26

- **Sessão 6, 4.ª 16 dez:** o `fetch` sai do App para o nosso custom hook, `useMovies()`; os favoritos sem prop drilling, com a Context API.
- **Para casa:** opcional, o mymovies com a vossa API Spring Boot, pelo proxy.
- A partir de hoje: `npm install` (há pacotes novos) e `npm start`.

---

## Links

- React, "Synchronizing with Effects": https://react.dev/learn/synchronizing-with-effects
- React, "You Might Not Need an Effect": https://react.dev/learn/you-might-not-need-an-effect
- React, `useEffect` (inclui "Fetching data with Effects"): https://react.dev/reference/react/useEffect
- Dan Abramov (equipa do React), "A Complete Guide to useEffect": https://overreacted.io/a-complete-guide-to-useeffect/
- MDN, `setInterval()`: https://developer.mozilla.org/pt-BR/docs/Web/API/Window/setInterval
- MDN, Fetch API: https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch
- MDN, CORS: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/CORS
- json-server: https://github.com/typicode/json-server
- npm-run-all2 (`run-p`): https://github.com/bcomnes/npm-run-all2
- Vite, `server.proxy`: https://vite.dev/config/server-options#server-proxy
- TanStack Query: https://tanstack.com/query
- Dontpad da turma: https://dontpad.com/rumos-academia-java
