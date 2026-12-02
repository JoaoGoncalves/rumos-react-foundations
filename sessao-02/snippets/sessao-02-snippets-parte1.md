# Sessão 2 · Imutabilidade, assíncrono e o primeiro React

**React Foundations · Rumos · joaogoncalves.net** · o código para seguir a sessão · 4.ª 2 dez

Escrevam vocês o código, porque copiar não conta. Usem esta folha só se encravarem, e para rever depois.

**Como ler esta folha:** 📖 TEORIA é só para consulta · ✍️ STOP é o que escrevemos juntos, cada um no seu ficheiro · 🧑‍💻 SOZINHOS são os vossos exercícios · ✅ SOLUÇÃO vem depois · 📋 RESUMO é a cábula.

- Antes de começar: onde ficámos 3
- Parte 1 · Imutabilidade: teoria 5 e 6 → juntos 7 → soluções 01 a 04, 8 e 9
- Parte 2 · Arrays e assíncrono: teoria 11, 12 e 13 → juntos 14 · uma só thread 15 → juntos 16 → o event loop 17 a 20 · teoria 21 → juntos 22 · para casa 23 → intervalo 24
- Parte 3 · O primeiro componente: porquê o React 26 a 28 · juntos 29 · teoria 30 e 31 → juntos 32 (o Header)
- O resto da Parte 3 (o MovieCard, o JSX com os dados dos filmes e os exercícios 2.1 e 2.2) fica para a sessão 3

---

## Antes de começar

- `git pull` na pasta do repositório e copiar a pasta `sessao-02` para a vossa `react-trabalho` (ao lado da `sessao-01`).
- As Partes 1 e 2 continuam em `react-trabalho/sessao-01/js-moderno` (no Windows, Git Bash):

```bash
cd react-trabalho/sessao-01/js-moderno
pwd     # deve terminar em .../react-trabalho/sessao-01/js-moderno
ls      # dados  exercicios  juntos  package.json  testes  verificar
```

---

## Parte 1 · Imutabilidade

### 📖 TEORIA · Valores e referências · slide 5

- **Primitivos** (`number`, `string`, `boolean`…): `b = a` copia o **valor**. Duas variáveis, dois valores.
- **Objetos e arrays:** `b = a` copia a **referência** (o "endereço"). Duas variáveis, o **mesmo** objeto: alterar um é alterar o outro.
- **`===` compara referências**, não o conteúdo: `{ id: 1 } === { id: 1 }` dá `false`.
- **`const` não é imutável:** impede trocar a referência (`lista = []`), não alterar o objeto (`lista.push(3)`).

### 📖 TEORIA · Porque é que o React precisa disto · slide 6

- O React decide se volta a desenhar comparando o estado **antes === depois**. Compara referências porque é rápido.
- Se alterarmos o objeto (`movie.rating = 9.5`) e o entregarmos de volta, é o **mesmo** objeto: `true`, e o ecrã **não** atualiza.
- Se criarmos um objeto **novo** (`{ ...movie, rating: 9.5 }`), a comparação dá `false` e o React redesenha.
- Por isso, em React, o estado **nunca se altera: substitui-se**. Vemos o `useState` na sessão 3.

### ✍️ STOP · ESCREVER JUNTOS · Imutabilidade · slide 7

> **Agora escrevemos todos.** Ficheiro: `juntos/04-imutabilidade.js`. Correr com `node juntos/04-imutabilidade.js`.

```js
// 04-imutabilidade.js — copiar, nunca alterar
import { livros } from '../dados/livros.js';

// 1. primitivos (number, string, boolean…): copia-se o VALOR
let a = 10;
let b = a;
b = 20;
console.log('1.', a, b);                          // 10 20

// 2. objetos e arrays: copia-se a REFERÊNCIA (o "endereço"), não o objeto
const livro = livros[0];
const outro = livro;
outro.disponivel = false;                         // parece que alteramos o "outro"…
console.log('2.', livro.disponivel, livro === outro);   // false true: é o MESMO objeto

// 3. o === compara referências, não o conteúdo
console.log('3.', { id: 1 } === { id: 1 });       // false: são dois objetos

// 4. a forma imutável: um objeto NOVO, com as alterações por cima
const devolvido = { ...livro, disponivel: true };
console.log('4.', livro === devolvido, livro.disponivel, devolvido.disponivel); // false false true

// 5. cuidado: o spread faz uma shallow copy (só copia o primeiro nível), não uma deep copy
const copia = { ...livro };
console.log('5.', copia.tags === livro.tags);     // true: o array tags é partilhado!
const copiaCerta = { ...livro, tags: [...livro.tags, 'react'] };
console.log('   ', livro.tags, copiaCerta.tags);  // o original não mudou

// 6. arrays: há métodos que alteram o original e métodos que devolvem um novo
const anos = [2018, 2008, 2017];
const ordenados = anos.toSorted();                // novo (o sort() alteraria o original)
console.log('6.', anos, ordenados);
const maisUm = [...anos, 2026];                   // em vez de anos.push(2026)
console.log('   ', anos.length, maisUm.length);

// 7. const NÃO quer dizer imutável: só não deixa trocar a referência
const lista = [1, 2];
lista.push(3);                                    // permitido: o array é o mesmo
console.log('7.', lista);
// lista = [];                                    // TypeError: Assignment to constant variable.
```

- **Alteram o original:** `sort`, `push`, `pop`, `splice`, `reverse`. **Devolvem um novo:** `toSorted`, `map`, `filter`, `concat`, o spread `[...lista]`.
- O spread faz uma **shallow copy**: só copia o primeiro nível, e os objetos e arrays lá dentro continuam partilhados. Para uma **deep copy** (todos os níveis) existe o `structuredClone`:

```js
// deep copy: o structuredClone copia todos os níveis
const clone = structuredClone(livro);
console.log(clone.tags === livro.tags, clone.autor === livro.autor); // false false
clone.autor.nome = 'Uncle Bob';
console.log(livro.autor.nome);                    // Robert C. Martin: o original não mudou
```

- Antes fazia-se `JSON.parse(JSON.stringify(livro))`: funciona para dados simples, mas as `Date` viram strings, os `Map`/`Set` viram `{}` e os campos `undefined` desaparecem. O `structuredClone` não tem esses problemas.
- O `structuredClone` não copia funções (dá erro) nem mantém classes. Em React raramente é preciso: copia-se com spread só o que muda, como no `copiaCerta`.

### ✅ SOLUÇÃO · Exercícios 01 a 04 · slides 8 e 9

> Só depois de tentarem. Os ficheiros completos estão em `js-moderno/solucoes/`. Para ver o resultado de cada uma: `node solucoes/ver-01.js` a `node solucoes/ver-04.js`. Para verem o vosso exercício, mudem o import do `ver-0X.js` para `../exercicios/…`.

**01 · Módulos e template literals**

```js
export const IVA = 0.23;

export function formatarPreco(valor) {
  return `${valor.toFixed(2).replace('.', ',')} €`;
}

export function descreverLivro(livro) {
  return `"${livro.titulo}" de ${livro.autor.nome} (${livro.ano})`;
}

export default function precoComIva(valor) {
  return Math.round(valor * (1 + IVA) * 100) / 100;
}

// Re-export: torna `livros` disponível a partir deste módulo
export { livros } from '../dados/livros.js';
```

**02 · Arrow functions**

```js
export const dobro = (n) => n * 2;

export const saudar = (nome = 'formando') => `Olá, ${nome}!`;

export const ehPar = (n) => n % 2 === 0;

// Arrow function que devolve um objeto literal: os parênteses são obrigatórios
export const criarPonto = (x, y) => ({ x, y });

export const criarContador = (inicial = 0) => {
  let valor = inicial;
  return {
    incrementar: () => ++valor,
    valor: () => valor,
  };
};
```

**03 · Destructuring**

```js
export const resumoLivro = ({ titulo, ano, autor: { nome } }) =>
  `${titulo} — ${nome}, ${ano}`;

export const primeiroEUltimo = (lista) => {
  const [primeiro] = lista;
  const ultimo = lista.at(-1);
  return { primeiro, ultimo };
};

export const trocar = ([a, b]) => [b, a];

export const ligacao = ({ host = 'localhost', porta = 8080 } = {}) =>
  `http://${host}:${porta}`;

export const separarPrimeiro = ([primeiro, ...resto]) => ({ primeiro, resto });
```

**04 · Spread, rest e imutabilidade**

```js
export const somar = (...numeros) => numeros.reduce((total, n) => total + n, 0);

export const juntarListas = (a, b) => [...a, ...b];

export const atualizarLivro = (livro, alteracoes) => ({ ...livro, ...alteracoes });

export const adicionarTag = (livro, tag) => ({
  ...livro,
  tags: [...livro.tags, tag],
});

export const removerPorId = (lista, id) => lista.filter((item) => item.id !== id);
```

---

## Parte 2 · Arrays e assíncrono

### 📖 TEORIA · Imperativo vs declarativo · slide 11

```js
// imperativo: COMO fazer
const titulos = [];
for (const l of livros) {
  if (l.disponivel) {
    titulos.push(l.titulo);
  }
}

// declarativo: O QUE queremos
const titulos2 = livros
  .filter((l) => l.disponivel)
  .map((l) => l.titulo);
```

- Os dois fazem o mesmo. O segundo lê-se como uma frase: "dos livros, filtra os disponíveis e dá-me os títulos".
- `filter` e `map` **não alteram o original**: devolvem arrays novos.
- É assim que o React desenha listas: `movies.map((m) => <MovieCard … />)`, na sessão 3.

### 📖 TEORIA · Métodos de array · slide 12

| Parecido em Java (Streams) | Em JavaScript | Devolve |
|---|---|---|
| `.map(Livro::getTitulo)` | `.map((l) => l.titulo)` | um array novo |
| `.filter(l -> l.isDisponivel())` | `.filter((l) => l.disponivel)` | um array novo |
| `.mapToInt(...).sum()` | `.reduce((t, l) => t + l.paginas, 0)` | um valor |
| `.filter(...).findFirst()` | `.find((l) => l.id === 3)` | o elemento ou `undefined` |
| `.anyMatch(...)`, `.allMatch(...)` | `.some(...)`, `.every(...)` | `true` / `false` |
| `.sorted(...)` | `.toSorted(...)` | um array novo |

Não há `.stream()` nem `.toList()`: os métodos estão no próprio array. **Cuidado:** o `sort()` altera o array original; o `toSorted()` não.

**Imperativo vs declarativo.** Um `for` com `push` diz *como* fazer; `livros.filter(...).map(...)` diz *o que* queremos:

```js
// imperativo: como fazer, passo a passo
const titulos = [];
for (const l of livros) {
  if (l.disponivel) titulos.push(l.titulo);
}

// declarativo: o que queremos
const titulos2 = livros.filter((l) => l.disponivel).map((l) => l.titulo);
```

O React também é declarativo: descrevemos o ecrã para cada estado, e não mexemos no DOM à mão.

### 📖 TEORIA · Optional chaining e nullish coalescing · slide 13

- **`?.`** pára se o valor for `null` ou `undefined`, em vez de fazer throw de um `TypeError`.
- **`??`** dá um valor por defeito só para `null` ou `undefined`. O `||` substitui também o `0` e a string vazia.
- Juntos, parecido com o `Optional` do Java.

### ✍️ STOP · ESCREVER JUNTOS · Métodos de array, ?. e ?? · slide 14

> **Agora escrevemos todos.** Ficheiro: `juntos/05-metodos-array.js`.

```js
// 05-metodos-array.js
import { livros } from '../dados/livros.js';

// map: transformar cada elemento (em React: desenhar listas)
const titulos = livros.map((l) => l.titulo);
console.log(titulos);

// filter: ficar só com alguns
const disponiveis = livros.filter((l) => l.disponivel);
console.log(disponiveis.length, 'disponíveis');

// encadear (parecido com as Streams de Java, mas sem .stream() nem .toList())
console.log(livros.filter((l) => l.ano >= 2018).map((l) => l.titulo));

// reduce: juntar tudo num só valor
const totalPaginas = livros.reduce((total, l) => total + l.paginas, 0);
console.log('Total de páginas:', totalPaginas);

// find: o primeiro que encaixa, ou undefined (não há Optional)
console.log(livros.find((l) => l.id === 3)?.titulo);
console.log(livros.find((l) => l.id === 99));

// some / every: true ou false
console.log(livros.some((l) => l.ano < 2000), livros.every((l) => l.paginas > 100));

// ordenar SEM alterar o original: toSorted (o sort altera!)
console.log(livros.toSorted((a, b) => a.ano - b.ano).map((l) => l.ano));

// ?. e ??: o livro 5 não tem editora
const semEditora = livros[4];
// console.log(semEditora.editora.nome);   // TypeError: Cannot read properties of undefined
console.log(semEditora.editora?.nome ?? 'Desconhecida');

// ?? só substitui null e undefined; || substitui também 0 e ''
const stock = 0;
console.log(stock ?? 10, stock || 10);   // 0 10
```

### 📖 TEORIA · Uma só thread · slide 15

- O JavaScript corre numa **só thread**: a **call stack**, uma coisa de cada vez. Se ela ficar parada, a página congela.
- O que demora (timers, `fetch`, eventos) é entregue às **Web APIs** (o browser, ou o Node), que tratam disso por fora.
- Quando acabam, a função a correr (o *callback*) vai para uma **fila**: **microtasks** (Promises) ou **tasks** (`setTimeout`, eventos).
- O **event loop**: quando a call stack fica vazia, corre **todas** as microtasks e depois **uma** task.
- Para ver a animação: o vídeo do Philip Roberts, "What the heck is the event loop anyway?" — https://www.youtube.com/watch?v=8aGhZQkoFbQ

### ✍️ STOP · ESCREVER JUNTOS · O event loop · slides 16 a 20

> **Agora escrevemos todos.** Ficheiro: `juntos/07-event-loop.js`. **Antes de correr**, escrevam no chat a ordem que esperam.

```js
// 07-event-loop.js — antes de correr: em que ordem aparecem as letras?
console.log('A');

setTimeout(() => console.log('B'), 0);            // uma task: o timer fica nas Web APIs

Promise.resolve().then(() => console.log('C'));   // uma microtask: vai para a fila das Promises

console.log('D');

// Resposta: A D C B
// 1.º todo o código síncrono · 2.º TODAS as microtasks (Promises) · 3.º uma task (setTimeout)

// Extra: descomentem para ver um ciclo pesado a bloquear a única thread
// const inicio = Date.now();
// setTimeout(() => console.log(`E · o timeout de 0 ms chegou ao fim de ${Date.now() - inicio} ms`), 0);
// while (Date.now() - inicio < 2000) {}          // 2 segundos ocupado: nada mais corre
// console.log('ciclo pesado terminado');
```

- **Passo 1:** o `console.log('A')` corre na call stack → **A**.
- **Passo 2:** o `setTimeout` entrega o timer às Web APIs e segue; o `then` põe o C na fila das microtasks.
- **Passo 3:** o timer de 0 ms acaba e o B vai para a fila das tasks; o `console.log('D')` corre → **A D**.
- **Passo 4:** a stack ficou vazia: primeiro **todas** as microtasks (C), depois **uma** task (B) → **A D C B**.

### 🔍 OPCIONAL · Ver no debugger do browser · depois do slide 20

> O mesmo código, mas com cada callback em várias linhas. Numa linha só (`setTimeout(() => console.log('B'), 0)`) o breakpoint para no `setTimeout`, quando o timer é registado, e não dentro do callback, quando o B corre.

```js
console.log('A');
setTimeout(() => {
  console.log('B');
}, 0);
Promise.resolve().then(() => {
  console.log('C');
});
console.log('D');
```

1. Chrome → DevTools (`Cmd+Option+I`) → **Sources** → **Snippets** (pode estar atrás do `»`) → **New snippet**.
2. Colem o código acima e gravem com `Cmd+S` (o asterisco no nome tem de desaparecer).
3. Cliquem nos números das linhas **1, 3, 6 e 8** (os quatro `console.log`) para pôr os breakpoints. Se não pararem, vejam se o botão **Deactivate breakpoints** (a seta cortada, na barra do debugger) não está ativo: se estiver realçado, os breakpoints estão desligados.
4. `Esc` abre a consola em baixo. Corram com `Cmd+Enter` e avancem com **Resume** (`F8`).
5. As paragens são **A → D → C → B**. No **Call Stack**: no A e no D só está o snippet (código síncrono); no C aparece **`Promise.then`** (microtask); no B aparece **`setTimeout`** (task).

### 📖 TEORIA · Promises e async/await · slide 21

- **Uma Promise é um valor que chega mais tarde**, parecido com um `CompletableFuture`.
- **`.then()` / `.catch()`** ou **`async` / `await`** com `try` / `catch`: o mesmo, escrito de duas formas.
- **`Promise.all`** espera por várias em paralelo.
- **O `fetch` NÃO lança erro num 404 ou 500**: verificar sempre `resposta.ok`.

### ✍️ STOP · ESCREVER JUNTOS · Promises e async/await · slide 22

> **Agora escrevemos todos.** Ficheiro: `juntos/06-async.js`. A "API" falsa está em `dados/api-fake.js`.

```js
// 06-async.js
import { obterLivros, obterLivro } from '../dados/api-fake.js';

// uma Promise é um valor que chega mais tarde (como um CompletableFuture)
const promessa = obterLivros();
console.log(promessa);   // Promise { <pending> }

// com .then() e .catch()
promessa
  .then((livros) => console.log('then:', livros.length, 'livros'))
  .catch((erro) => console.error(erro.message));

// com async/await: lê-se como código síncrono
async function carregar() {
  try {
    const livro = await obterLivro(3);
    console.log('await:', livro.titulo);

    await obterLivro(99);               // esta rejeita
  } catch (erro) {
    console.error('erro:', erro.message);
  }
}
await carregar();

// várias em paralelo
const varios = await Promise.all([obterLivro(1), obterLivro(2)]);
console.log(varios.map((l) => l.titulo));

// fetch: o mesmo padrão, contra uma API a sério
async function buscarJson(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    // o fetch NÃO lança erro num 404 ou 500: temos de verificar
    throw new Error(`HTTP ${resposta.status}`);
  }
  return resposta.json();
}
// na sessão 4, no React: await buscarJson('http://localhost:8080/api/movies')
```

### 🧑‍💻 PARA CASA · Exercícios 05 e 06 · slide 23

Sozinhos, em `react-trabalho/sessao-01/js-moderno`. Entregam pelo Moodle **até 6.ª (4 dez)**: a resposta no tópico do fórum, ou o link de um repositório git para onde me convidem.

```bash
node verificar/ver-05.js   # criado por vocês, como o ver-01.js
node verificar/ver-06.js   # (no 06, as funções devolvem Promises: usem await)
```

Os testes (opcional):

```bash
npm run test:05
npm run test:06
```

- **05 · Métodos de array:** `titulos`, `disponiveis`, `totalPaginas`, `procurarPorIsbn`, `haAlgumAnterior`, `ordenarPorAno`, `nomeEditora`, `titulosDisponiveisDeJavaScript` e, EXTRA, `contarPorTag`. Sem ciclos `for` (exceto no EXTRA).
- **06 · Promises e async/await:** `carregarTitulosComThen`, `carregarTitulos`, `carregarLivroSeguro`, `carregarVarios` e, EXTRA, `buscarJson`.

---

## Parte 3 · O primeiro componente

### ✍️ STOP · ESCREVER JUNTOS · Criar o projeto com Vite · slide 29

> **Agora escrevemos todos.** Num terminal (no Windows, Git Bash), na pasta `react-trabalho/sessao-02`:

```bash
npm create vite@latest mymovies -- --template react
cd mymovies
npm install
cp ../ficheiros-mymovies/db.json .
cp ../ficheiros-mymovies/index.css src/
rm src/App.css
npm run dev
```

Abrir http://localhost:5173. Mudem o texto no `src/App.jsx` e gravem: a página atualiza-se sozinha (hot reload). Se o `npm create` fizer perguntas, aceitem os valores por defeito.

```text
mymovies/
  db.json           os 45 filmes (o contrato da API MyMovies)
  index.html        a única página
  package.json      a ficha do projeto (scripts e dependências)
  vite.config.js
  src/
    main.jsx        o ponto de entrada
    App.jsx         o componente raiz
    index.css       o aspeto (já feito)
```

### 📖 TEORIA · Como arranca · slide 30

O React toma conta de um único `<div id="root">` do `index.html`. Tudo o resto é desenhado por componentes. Não mexemos no `main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### 📖 TEORIA · Um componente é uma função que devolve JSX · slide 31

- Nome em **PascalCase**: `Header`, não `header`.
- Devolve **um único elemento raiz**.
- **`className`** em vez de `class`.
- **Todas as tags fechadas**: `<img />`, `<br />`.
- **`{ }`** para pôr JavaScript dentro do JSX: só expressões (que dão um valor), não `if` nem `for`.

### ✍️ STOP · ESCREVER JUNTOS · O Header · slide 32

> Passo 1: `src/components/Header.jsx` (criar a pasta `components`).

```jsx
// O componente mais simples possível:
// uma função com nome em PascalCase que devolve JSX.

function Header() {
  return (
    <header className="header">
      <h1>🎬 MyMovies</h1>
      <p>O meu primeiro componente React</p>
    </header>
  );
}

export default Header;
```

---

## Para sexta (4 dez)

- **Exercícios 05 e 06** (arrays e async), sozinhos, em `react-trabalho/sessao-01/js-moderno`. Entregam pelo Moodle até 6.ª: a resposta no tópico do fórum, ou o link de um repositório git para onde me convidem.
- Confirmem que o vosso `mymovies` arranca com `npm run dev` e mostra o Header. Se não arrancar, digam no fórum.
- **Na 6.ª:** revemos o arranque do projeto React, fazemos juntos o `MovieCard` (o JSX com os dados dos filmes, com `{ }`) e os exercícios 2.1 e 2.2 na aula. Depois, props, listas com `map` e `key`.

---

## Links

- React, o guia oficial: https://react.dev/learn
- React, "Your First Component": https://react.dev/learn/your-first-component
- React, "Passing Props to a Component": https://react.dev/learn/passing-props-to-a-component
- Vite, importar JSON: https://vite.dev/guide/features#json
- O event loop, Philip Roberts (JSConf EU 2014): https://www.youtube.com/watch?v=8aGhZQkoFbQ
- MDN, o event loop: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model
- javascript.info, microtasks: https://javascript.info/microtask-queue
- Vite, o guia: https://vite.dev/guide/
- MDN, o guia de JavaScript (em português): https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide
- MDN, arrow functions: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Functions/Arrow_functions
- MDN, destructuring: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
- MDN, spread: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Spread_syntax
- MDN, métodos de array: https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array
- MDN, async/await: https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Asynchronous/Promises
- javascript.info, o tutorial moderno de JavaScript (em inglês): https://javascript.info/
- HTML e CSS (para quem nunca fez; não faz parte do módulo):
  - MDN, Learn web development (HTML e CSS): https://developer.mozilla.org/en-US/docs/Learn_web_development/Core
  - web.dev, Learn HTML: https://web.dev/learn/html
  - web.dev, Learn CSS: https://web.dev/learn/css
  - freeCodeCamp, Responsive Web Design (interativo): https://www.freecodecamp.org/learn/
