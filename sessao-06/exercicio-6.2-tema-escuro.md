# Exercício 6.2 · O tema escuro com Context

**Sessão 6 · para casa · entrega até domingo, 20/12, no fórum**

![O que se pretende: o mymovies com o tema escuro](imagens/ex62-tema-escuro.png)

## O que se pretende

No `Footer` do mymovies, um botão `🌙 Escuro` muda a aplicação para o tema escuro; no tema escuro, o botão passa a `☀️ Claro`. O tema escolhido fica guardado: depois de um F5, continua o mesmo.

O tema é lido por toda a aplicação, por isso é um bom caso para a Context API. São os mesmos três passos dos favoritos.

## Passos

1. **Criar e ler:** `src/contexts/theme-context.js`, como o `favorites-context.js` da aula:
   - `export const ThemeContext = createContext(null);`
   - `export function useTheme()`, que lê o context com `use(ThemeContext)` e faz `throw` se não houver provider por cima.
2. **Disponibilizar:** `src/contexts/ThemeProvider.jsx`, um componente que recebe `children`:
   - o tema num state, `'light'` ou `'dark'`, guardado com o nosso `useLocalStorage('theme', 'light')`;
   - uma função `toggleTheme` que alterna o tema com o updater: `setTheme((prev) => …)`;
   - um `useEffect` que põe o tema no `<html>`: `document.documentElement.dataset.theme = theme;` (dependências?);
   - devolve `<ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>`.
3. **Dois ficheiros, como na aula:** o context e o hook num `.js`, o provider num `.jsx` (o oxlint não quer misturar).
4. No `main.jsx`, o `<ThemeProvider>` à volta do `<FavoritesProvider>`.
5. No `Footer`, `import { useTheme } from '../contexts/theme-context';` e `const { theme, toggleTheme } = useTheme();` e um botão com `className="footer-toggle"`, que mostra `🌙 Escuro` ou `☀️ Claro` conforme o tema.

O CSS, no fim do `index.css` (só muda as variáveis de cor quando o `<html>` tem `data-theme="dark"`):

```css
:root[data-theme='dark'] {
  --text: #e6edf3;
  --text-muted: #9198a1;
  --background: #0d1117;
  --card-bg: #161b22;
  --border: #30363d;
  --accent: #6f7cff;
  --high: #3fb950;
  --normal: #9198a1;
}

:root[data-theme='dark'] .badge.high {
  background: #12261e;
}

:root[data-theme='dark'] .badge.normal {
  background: #21262d;
}

:root[data-theme='dark'] .search input {
  color: var(--text);
}
```

## Como testar

- O botão alterna entre claro e escuro.
- F12 › Elements: o `<html>` tem `data-theme="dark"` ou `data-theme="light"`.
- F12 › Application › Local Storage: a chave `theme`. Depois de um F5, o tema mantém-se.
- Os favoritos continuam a funcionar (os dois providers vivem bem um dentro do outro).

## EXTRA · O tema do sistema operativo

Na primeira visita (sem nada no `localStorage`), o tema inicial vem do sistema operativo:

```js
window.matchMedia('(prefers-color-scheme: dark)').matches // true se o sistema estiver em modo escuro
```

## Links

- React, "Passing Data Deeply with Context": https://react.dev/learn/passing-data-deeply-with-context
- MDN, `data-*` e `dataset`: https://developer.mozilla.org/pt-BR/docs/Web/API/HTMLElement/dataset
- MDN, `prefers-color-scheme`: https://developer.mozilla.org/pt-BR/docs/Web/CSS/@media/prefers-color-scheme
