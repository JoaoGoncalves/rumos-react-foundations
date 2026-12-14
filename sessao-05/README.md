# Sessão 5 · Effects e dados de uma API

**React Foundations · Rumos · 2.ª 14 dez 2026 · 18:45–21:45**

## Antes da sessão

- `git pull` na pasta do repositório.
- O ponto de partida é o vosso mymovies da sessão 4 (ou o do repositório, na tag `sessao-04`).
- Vamos instalar dois pacotes (`json-server` e `npm-run-all2`): é preciso internet.
- Quem tiver a API MyMovies do módulo anterior (Spring Boot, porta 8081): tragam-na a correr. É opcional.

## O que fazemos

1. **Effects:** o `useEffect` e as dependências; o título da página e os favoritos no `localStorage`; a cleanup function, com o tamanho da janela.
2. **Exercício 5.1** (na aula): um relógio no Header, com `setInterval` e cleanup. Enunciado: `exercicio-5.1-relogio.md`.
3. **Dados de uma API:** o json-server com `npm start`, o `fetch` dentro de um effect e os três states (a carregar, erro, dados).
4. **A vossa API Java:** o CORS e o proxy do Vite.

## Depois da sessão (`git pull`)

- `mymovies/`, na raiz: o projeto de hoje (tag `sessao-05`). A partir de hoje: `npm install` e `npm start`.
- `sessao-05/snippets/`: o código da sessão.
- `sessao-05/slides/`: os slides em PDF.
- `sessao-05/solucoes/`: a solução do exercício 5.1.

## Para casa

- O exercício 5.1 (o relógio), que não fizemos na aula: `exercicio-5.1-relogio.md`. Tentem primeiro sem olhar para a solução.
- Opcional: o mymovies com a vossa API Spring Boot, pelo proxy.
