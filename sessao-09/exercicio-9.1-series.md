# Exercício 9.1 · A página "Séries"

**Sessão 9 · avaliação · individual · começa na aula (95 minutos) · entrega até 2.ª, 4 de janeiro de 2027**

![O que se pretende: a página das séries](imagens/ex91-series.png)

## O que se pretende

Uma página nova no `mymovies`, com cartões de séries. Cada cartão conta os episódios que já viram: "3 de 7 episódios".

O exercício tem três níveis. Façam-nos **por ordem** e gravem no fim de cada um: um nível 1 completo vale mais do que três a meio. Podem consultar o vosso código, os snippets, os slides e a documentação.

## Antes de começar

1. Copiem a lista `"series"` do ficheiro `sessao-09/series.json` para o vosso `db.json`, ao lado de `"movies"` (o `git pull` não o faz por vocês, porque trabalham na vossa cópia):

```json
{
  "movies": [ … ],
  "series": [ … ]
}
```

2. Abram http://localhost:3000/series: têm de aparecer 5 séries. Se não aparecerem, parem e voltem a correr o `npm start`.
3. Colem no fim do `src/index.css`:

```css
/* Exercício 9.1: o botão desativado */
.theme-toggle:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

O resto do CSS já existe.

## Nível 1 · O cartão

Um componente `src/components/SeriesCard.jsx`, que recebe uma série por props: `SeriesCard({ series })`.

- Mostra o título, o ano e a nota (as classes são as do `MovieCard`: `card`, `details`, `badge`).
- Mostra quantos episódios já viram: "0 de 7 episódios" (`<p className="subtitle">`).
- Um botão "+ 1 episódio" (`className="theme-toggle"`) soma um.
- No último episódio, o texto passa a "Terminada 🎉" e o botão fica desativado.

Para o verem, ainda sem a API, usem-no por agora na `AboutPage` com uma série escrita no ficheiro:

```jsx
const series = { id: "1", title: "The Queen's Gambit", year: 2020, episodes: 7, rating: 8.5 };
```

## Nível 2 · A página

Uma página `src/pages/SeriesPage.jsx`, no endereço `/series`.

- As séries vêm de `http://localhost:3000/series`, com `useEffect` e `fetch`.
- Enquanto carrega: "A carregar as séries…". Se falhar: uma mensagem de erro.
- Um `SeriesCard` por série, dentro de um `<section className="grid">`.
- A rota no `main.jsx` e um `NavLink` "📺 Séries" no `Header`.
- Tirem o cartão de teste da `AboutPage`.

**Opcional, para quem quiser ir mais longe:** ponham o `fetch` num custom hook, `src/hooks/useSeries.js`, como fizeram com o `useMovies`. Devolve `{ series, isLoading, error }` e a página fica mais limpa. Com o `useEffect` diretamente na página também está certo.

## Nível 3 · O extra

Vejam alguns episódios, mudem para "Filmes" e voltem a "Séries": o contador voltou a zero. Porquê?

Façam com que os episódios vistos não se percam, nem com F5, usando o `useLocalStorage` que já têm. Atenção: cada série tem de ter o seu próprio contador.

**Pista:** se o contador estiver dentro de cada cartão, a chave do localStorage tem de levar o `id` da série, por exemplo `` `series-${id}-watched` ``. Com a mesma chave em todos, os cartões gravam uns por cima dos outros.

## Como testar

- Cada cartão conta sozinho: somar num não muda os outros.
- "When They See Us" tem 4 episódios: ao 4.º clique aparece "Terminada 🎉" e o botão deixa de funcionar.
- Com a API parada, `/series` mostra a mensagem de erro.
- Nível 3: F12 › Application › Local Storage tem uma chave por série.
- A consola (F12) não tem erros nem o aviso da `key`.

## Entrega

**Até 2.ª, 4 de janeiro de 2027.** Quem acabar na aula pode entregar logo.

### Num repositório privado no GitHub (preferido)

**Se já partilham comigo o repositório do vosso `mymovies`,** usem esse mesmo: confirmem no GitHub que está *Private*, façam commit e push. Não precisam de criar outro.

**Se ainda não partilham:**

1. Se ainda não têm conta, criem uma em https://github.com.
2. Abram no VS Code a **vossa** pasta `mymovies` (a de trabalho, não a do repositório do curso).
3. Source Control (Ctrl+Shift+G) › **Publish to GitHub** › escolham **private repository**. Deem-lhe o nome `mymovies-avaliacao`. O VS Code pede para iniciarem sessão no GitHub.
   - Se a pasta já estiver num repositório vosso, basta fazer commit e push.
4. No GitHub, na página do repositório: **Settings › Collaborators › Add people** e convidem **`JoaoGoncalves`**.
5. Confirmem no site que os vossos ficheiros estão lá e que a pasta `node_modules` não está.

### Pelo Moodle ou por email (alternativa)

Quem não conseguir usar o GitHub envia os ficheiros que criou ou mudou: `SeriesCard.jsx`, `SeriesPage.jsx`, `main.jsx`, `Header.jsx`. De preferência **pelo Moodle**, para ficarem no dossier do curso; se não der, por email, para edu@joaogoncalves.net.

Não os publiquem no fórum da turma: a entrega é individual e o fórum é visto por todos.

### Nos dois casos

Mandem uma mensagem curta, **pelo Moodle** ou para edu@joaogoncalves.net, com o vosso nome, o link do repositório (se for o caso) e até que nível chegaram.

A solução é publicada no repositório do curso depois dessa data.
