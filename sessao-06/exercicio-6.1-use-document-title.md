# Exercício 6.1 · O useDocumentTitle

**Sessão 6 · sozinhos, na aula · cerca de 18 minutos**

![O que se pretende: o título do separador continua a contar os favoritos, agora através do hook](imagens/ex61-titulo.png)

## O que se pretende

O título do separador continua igual (`My Movies (2 💚)`), mas o `App` deixa de ter o `useEffect` do título: passa a chamar o nosso custom hook, `useDocumentTitle`.

É o custom hook mais pequeno possível: um `useEffect` com um nome.

## Passos

1. Criem `src/hooks/useDocumentTitle.js`, com uma função `useDocumentTitle(title)`, exportada por omissão (`export default`).
2. Lá dentro, um `useEffect` que faz `document.title = title`.
3. Escolham as dependências: o effect tem de voltar a correr quando o título muda.
4. O hook não devolve nada.
5. No `App`, tirem o `useEffect` do título e chamem `useDocumentTitle(...)` com o mesmo texto.

## Como testar

- Marquem e desmarquem favoritos: o número no título do separador acompanha.
- O `App` já não tem nenhum `useEffect` para o título.

## EXTRA · O useLocalStorage

Um hook que se usa como o `useState`, mas que guarda o valor no `localStorage`:

```jsx
const [favoriteIds, setFavoriteIds] = useLocalStorage('favoriteIds', []);
```

1. Criem `src/hooks/useLocalStorage.js`, com `useLocalStorage(key, initialValue)`.
2. O valor inicial vem do `localStorage` (com `JSON.parse`) ou, se não houver nada guardado, do `initialValue`. Usem o lazy initial state: `useState(() => …)`.
3. Um `useEffect` guarda o valor (com `JSON.stringify`) sempre que ele muda. Que valores entram nas dependências?
4. O hook devolve `[value, setValue]`, como o `useState`.
5. No `App`, substituam o `useState` dos favoritos e o effect do storage por uma linha.

O EXTRA é opcional, mas na solução todos o aplicamos: a Context da Parte 2 usa-o.

## Links

- React, "Reusing Logic with Custom Hooks": https://react.dev/learn/reusing-logic-with-custom-hooks
- MDN, `Document.title`: https://developer.mozilla.org/pt-BR/docs/Web/API/Document/title
- MDN, `localStorage`: https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage
