# Exercícios 2.1 e 2.2 · O vosso primeiro componente (sozinhos)

React Foundations · Sessão 2 · no vosso projeto `mymovies`, criado na sessão. Um ficheiro por componente, em `src/components`.

## 2.1 · O cartão do formando

1. Criar `src/components/TraineeCard.jsx`.
2. Num objeto `trainee`, os vossos dados: `firstName`, `lastName`, `city`, `previousJob`, `birthYear` e `knowsJavaScript` (`true` ou `false`).
3. O componente `TraineeCard` mostra, num `<article className="card">`:
   - o nome completo **em maiúsculas**, seguido das iniciais entre parênteses: `RITA MARQUES (RM)`;
   - a idade (calculada a partir do ano de nascimento), a cidade e a profissão anterior;
   - com um **ternário**: “Já programa em JavaScript” ou “A aprender JavaScript”.
4. Usá-lo no `App`, por cima dos filmes.

Dicas: destructuring para tirar os valores do objeto; um template literal para o nome completo; `firstName[0]` dá a primeira letra. Querem cores? Usem as classes do `MovieCard`: `className="badge high"` ou `"badge normal"`.

## 2.2 · O desafio: um Footer

1. Criar `src/components/Footer.jsx`.
2. Um objeto `course` com `name`, `provider` e `sessions`.
3. Antes do `return`, montar o texto com um template literal: `React Foundations · Rumos · 9 sessões`.
4. Devolver um `<footer className="footer">` com esse texto e usá-lo no fim do `App`.

A solução chega ao repositório no fim da sessão (`git pull`), no projeto `mymovies/`, na raiz do repositório. Não espreitem antes de tentar!
