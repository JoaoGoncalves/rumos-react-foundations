# Sessão 3 · Componentes, props, listas e state

**React Foundations · Rumos · 6.ª, 4 dez 2026 · 18:45–21:45**

Objetivos da sessão:

1. Corrigir juntos os exercícios 05 e 06 (arrays e async).
2. Escrever JSX com dados: expressões dentro de `{ }`, ternários e `&&`.
3. Passar dados de um componente para outro com **props**.
4. Mostrar listas com `map` e perceber para que serve a `key`.
5. Dar memória a um componente com **`useState`** e reagir a cliques com `onClick`.

---

## Antes da sessão

1. `git pull` na pasta do repositório.
2. Copiar a pasta `sessao-03` para a vossa `react-trabalho` (ao lado da `sessao-02`).
3. **Mover o vosso `mymovies` para a raiz da `react-trabalho`.** A partir de hoje é sempre o mesmo projeto, até ao fim do curso, por isso deixa de estar dentro da `sessao-02`. Com o `npm run dev` parado:

```bash
cd ~/Documents/react-trabalho
mv sessao-02/mymovies .
cd mymovies
npm run dev
```

No Windows, na PowerShell, os mesmos comandos funcionam. Confirmem que arranca e mostra o `Header`.

**Não arranca?** Usem o do repositório: copiem `rumos-react-foundations/mymovies` para a vossa `react-trabalho/` e, lá dentro, `npm install` e `npm run dev`.

Continuamos **no mesmo projeto**, `react-trabalho/mymovies`, até ao fim do curso: não é preciso criar outro.

---

## O que fazemos

| Parte | Tema | Onde |
|---|---|---|
| 1 | Correção dos exercícios 05 e 06 | `react-trabalho/sessao-01/js-moderno` |
| 2 | JSX com dados: o `MovieCard` e compor componentes | `src/components/MovieCard.jsx`, `src/App.jsx` |
| 3 | Exercícios 2.1 e 2.2 | [`../sessao-02/primeiro-componente-exercicio.md`](../sessao-02/primeiro-componente-exercicio.md) |
| 4 | Props: o filme chega de fora | `MovieCard({ movie })` |
| 5 | Listas com `map` e `key` | os 45 filmes no `App` |
| 6 | Exercício 3.1 | [`exercicio-3.1-movielist.md`](exercicio-3.1-movielist.md) |
| 7 | `useState` e `onClick`: o botão de favorito | `MovieCard` |
| 8 | Exercício 3.2, para casa: a minha nota | [`exercicio-3.2-a-minha-nota.md`](exercicio-3.2-a-minha-nota.md) |

`ficheiros-mymovies/index.css` — o `index.css` com os estilos novos (títulos das listas, botão de favorito e, para o 3.2, as estrelas e as décadas). Copiem-no para o `src/` do vosso `mymovies` quando chegarmos ao exercício 3.1.
