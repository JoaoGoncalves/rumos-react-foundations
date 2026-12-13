# Exercício 5.1 · Um relógio no Header

**Sessão 5 · sozinhos, na aula · cerca de 15 minutos**

![O que se pretende: a hora por baixo dos favoritos, no Header](imagens/ex51-relogio.png)

## O que se pretende

No `Header` do mymovies aparece a hora atual, a mudar a cada segundo: `🕒 21:03:15`.

É o mesmo padrão do `WindowSize`, mas com um timer em vez de um listener: o effect liga, o cleanup desliga.

## Passos

1. Criem `src/components/Clock.jsx`, um componente com a hora num state: `useState(() => new Date())`.
2. Num `useEffect`, liguem um `setInterval` que, a cada 1000 ms, faz `setNow(new Date())`.
3. O `setInterval` devolve um id. No cleanup (o `return` do effect), passem esse id ao `clearInterval`.
4. Escolham as dependências: o intervalo liga-se uma vez, quando o componente aparece.
5. Mostrem a hora com `now.toLocaleTimeString('pt-PT')`, num `<p className="clock">`.
6. Ponham o `<Clock />` no `Header`, por baixo do número de favoritos.

O CSS (opcional), no fim do `index.css`:

```css
.clock {
  margin: 0;
  font-family: ui-monospace, Consolas, monospace;
  color: var(--text-muted);
}
```

## Como testar

- A hora muda a cada segundo, sem saltos.
- Experimentem comentar o `clearInterval`: com o StrictMode, a hora passa a saltar de 2 em 2 segundos. Porquê? Voltem a pô-lo.

## EXTRA · A pesquisa no título

O título do separador também mostra o que se escreve na pesquisa: `MyMovies (2 ❤️) · "dark"`. Sem pesquisa, fica como estava.

Que valor tem de entrar nas dependências do effect do título?

## Links

- React, "Synchronizing with Effects": https://react.dev/learn/synchronizing-with-effects
- MDN, `setInterval()`: https://developer.mozilla.org/pt-BR/docs/Web/API/Window/setInterval
