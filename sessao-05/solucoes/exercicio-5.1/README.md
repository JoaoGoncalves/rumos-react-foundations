# Solução · Exercício 5.1 · Um relógio no Header

- `Clock.jsx` vai para `src/components/`.
- `Header.jsx` substitui o vosso (é o Header da aula, com o WindowSize, e só acrescenta o import e o `<Clock />`).
- O EXTRA (a pesquisa no título), no `App.jsx`:

```jsx
useEffect(() => {
  const search = query ? ` · "${query}"` : '';
  document.title = `My Movies (${favoriteIds.length} 💚)${search}`; // ✏️ MUDA (antes: sem a pesquisa)
}, [favoriteIds, query]); // tudo o que o effect lê de props e state
```

- O CSS `.clock` (opcional), no fim do `index.css`:

```css
.clock {
  margin: 0;
  font-family: ui-monospace, Consolas, monospace;
  color: var(--text-muted);
}
```
