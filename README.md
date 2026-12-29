# React Foundations · Rumos

**Academia Programador Java · Ação 103057 · 27 horas · 9 sessões · Live Training**

Formador: **João Gonçalves** · [joaogoncalves.net](https://joaogoncalves.net) · edu@joaogoncalves.net

Este repositório é o material do módulo de React: os ficheiros de cada sessão, os exercícios, as soluções, os snippets e os slides.

> **Antes de cada sessão, façam `git pull`.** O repositório é atualizado na véspera (ficheiros iniciais e exercícios) e **no fim de cada sessão** (o código feito na aula, as soluções, os snippets e os slides em PDF).

---

## Índice

1. [O módulo](#1-o-módulo)
2. [Datas e horário](#2-datas-e-horário)
3. [Antes da 1.ª sessão: instalar](#3-antes-da-1ª-sessão-instalar)
4. [Obter e atualizar o repositório](#4-obter-e-atualizar-o-repositório)
5. [Como trabalhamos](#5-como-trabalhamos)
6. [O que há no repositório](#6-o-que-há-no-repositório)
7. [Certificado e avaliação](#7-certificado-e-avaliação)
8. [Dúvidas e contactos](#8-dúvidas-e-contactos)
9. [Referências](#9-referências)

---

## 1. O módulo

Vão aprender a construir a "cara" das aplicações: uma **Single Page Application (SPA) em React** que fala, por JSON, com uma **API REST em Spring Boot** como a que fizeram no módulo anterior.

```
Browser (React, este módulo)  ⇄  JSON  ⇄  API REST Spring Boot  ⇄  Base de dados
```

Ao longo das sessões construímos um mini-projeto que cresce de sessão em sessão: componentes, state, dados da API, Context, routing e formulários.

## 2. Datas e horário

Todas as sessões das **18:45 às 21:45**, em **Live Training**.

| # | Data | Tema (pode ser ajustado) |
|---|---|---|
| 1 | 6.ª, 27 nov 2026 | Setup e JavaScript moderno |
| 2 | 4.ª, 2 dez 2026 | Imutabilidade, métodos de array, JavaScript assíncrono (event loop, Promises) e o primeiro projeto React (Vite) |
| 3 | 6.ª, 4 dez 2026 | JSX e componentes; props, listas e `key` |
| 4 | 4.ª, 9 dez 2026 | State e eventos: hooks, `useState` e `onClick`; formulários controlados e lifting state up |
| 5 | 2.ª, 14 dez 2026 | Side effects e dados: `useEffect`, `fetch` a uma API com json-server |
| 6 | 4.ª, 16 dez 2026 | Custom hooks e uma primeira versão da Context API |
| 7 | 6.ª, 18 dez 2026 | Context API, mais simples; routing com React Router |
| 8 | 2.ª, 21 dez 2026 | O fim do routing (uma página por filme, lazy loading) e formulários com o React 19 |
| 9 | 3.ª, 29 dez 2026 | Soluções dos exercícios, avaliação final e fecho do curso |

## 3. Antes da 1.ª sessão: instalar

Contem com uns 20 minutos. **Cheguem à 1.ª sessão com tudo instalado e a funcionar:** no primeiro dia não vai haver tempo para resolver instalações. Se o portátil for da empresa e não tiverem permissões de administrador, peçam com antecedência ao apoio informático da vossa empresa. Se ficarem bloqueados noutro passo, partilhem o erro no fórum da turma: um colega pode já ter resolvido o mesmo problema.

### 3.1 Node.js (e o npm)

O Node.js corre JavaScript fora do browser (parecido com a JVM, para o Java). O **npm** vem incluído e é o gestor de dependências e de scripts.

- Instalar a versão **LTS** em [nodejs.org](https://nodejs.org) (hoje, o **Node.js 26 LTS**; o 24 LTS também serve; mínimo **22.12**).
- Quem já usa o **nvm** (macOS/Linux) ou o **nvm-windows**:

```bash
nvm install --lts
nvm alias default lts/*      # no nvm-windows: nvm use <versão>
```

### 3.2 Git

- **Windows:** [git-scm.com](https://git-scm.com/download/win) (aceitar as opções por omissão; inclui o Git Bash).
  **No Windows, usem sempre o Git Bash como terminal**, para os comandos serem iguais aos das aulas (que são em macOS). No VS Code: Terminal › New Terminal e, na seta ao lado do **+**, *Select Default Profile* › *Git Bash*.
- **macOS:** `xcode-select --install` num terminal, ou `brew install git`.
- **Linux:** `sudo apt install git` (ou o equivalente da vossa distribuição).

Para obter o material não é preciso conta no GitHub: o repositório é público. Precisam de uma para me entregarem os exercícios e a avaliação num repositório vosso, privado, com convite para `JoaoGoncalves` (em alternativa, podem entregar pelo Moodle ou por email).

### 3.3 Visual Studio Code

- Instalar em [code.visualstudio.com](https://code.visualstudio.com).
- Extensões (Extensions › pesquisar pelo nome):
  - **ES7+ React/Redux/React-Native snippets** (dsznajder)
  - **Prettier – Code formatter**
  - **Error Lens** (opcional, mas muito útil)

### 3.4 Um browser atualizado

Chrome, Edge ou Firefox, com a extensão **React Developer Tools**.

### 3.5 Confirmar que está tudo bem

Num terminal (no Windows, o Git Bash):

```bash
node -v     # v26.x (ou 22.12 ou superior)
npm -v
git --version
```

**Teste opcional** (confirma que o React corre no vosso computador):

```bash
npm create vite@latest teste-react -- --template react
cd teste-react
npm install
npm run dev
```

Abram http://localhost:5173: se aparecer a página do Vite + React, está tudo pronto. Podem apagar a pasta `teste-react` a seguir.

## 4. Obter e atualizar o repositório

### A primeira vez: clonar

```bash
cd ~/Documents              # ou outra pasta à vossa escolha
git clone https://github.com/JoaoGoncalves/rumos-react-foundations.git
```

### Antes de cada sessão (e no fim): atualizar

```bash
cd ~/Documents/rumos-react-foundations
git pull
```

Façam `git pull` **na véspera de cada sessão**, porque o material ainda pode ser atualizado até lá, e outra vez **no fim da sessão**, para receber o código da aula e as soluções.

### Trabalhem numa pasta vossa, fora do repositório

O repositório é para **ler**. Para não terem conflitos no `git pull`, criem uma pasta de trabalho ao lado, por exemplo `react-trabalho`, e copiem para lá a pasta da sessão:

```text
Documents/
  rumos-react-foundations/     ← o repositório: só git pull
  react-trabalho/              ← a vossa pasta: é aqui que escrevem código
    sessao-01/
      js-moderno/
    mymovies/                  ← o projeto React, o mesmo do início ao fim
```

## 5. Como trabalhamos

Cada sessão tem sempre o mesmo ritmo:

1. **Teoria curta** — só o essencial, com exemplos.
2. **Fazemos juntos** — paro e escrevemos o código em conjunto, cada um no seu ficheiro.
3. **Exercícios** — vocês resolvem sozinhos, com tempo marcado. Muitos têm testes automáticos que dizem se está certo.
4. **Solução** — corrigimos sempre juntos. Errar aqui é o objetivo.

Nos slides, um selo no canto diz em que fase estamos: TEORIA, JUNTOS, EXERCÍCIO, SOLUÇÃO.

## 6. O que há no repositório

Uma pasta por sessão. Cada uma cresce em dois momentos:

| Quando | O que entra |
|---|---|
| **Na véspera** | O README da sessão, os ficheiros iniciais e os enunciados dos exercícios |
| **No fim da sessão** | O código escrito na aula (`juntos/`), as soluções, os snippets (`.md` e `.txt`) e os slides em PDF |

```text
rumos-react-foundations/
  README.md                  ← este ficheiro
  mymovies/                  ← o projeto React: cresce de sessão em sessão, até ao fim
  sessao-01/
    README.md                ← o plano e as instruções da sessão
    js-moderno/              ← exercícios de JavaScript com testes
    primeiro-componente-exercicio.md
  sessao-02/ …
```

O `mymovies` é **um só projeto**, que evolui até ao fim do curso. Para verem como estava no fim de uma sessão, há uma tag por sessão: `git checkout sessao-02` (e `git checkout main` para voltar).

### Correr os exercícios

```bash
cd react-trabalho/sessao-01/js-moderno
node verificar/ver-01.js   # o exemplo: mostra o resultado do exercício 01 (os outros, criam vocês)
```

Os testes (opcional):

```bash
npm test              # todos os testes
npm run test:01       # só os do exercício 01
npm run test:watch    # volta a correr os testes sempre que gravam
```

Não é preciso `npm install`: os testes usam o test runner que já vem com o Node.

## 7. Certificado e avaliação

- **Na 1.ª sessão**, confirmem os vossos dados no Portal do Formando (ou no formulário que receberam por email): o certificado depende disso.
- **Na última sessão (29 dez)** há uma avaliação e um questionário de avaliação do módulo. **O certificado e o badge Credly só são emitidos depois de responderem ao questionário** (confirmem a pasta de spam).

## 8. Dúvidas e contactos

- **Durante a aula:** o chat do Live Training, ou partilhem o ecrã quando bloquearem.
- **Fora da aula:** o fórum da turma ou edu@joaogoncalves.net. Mandem o código (ou um print) e a mensagem de erro completa.

## 9. Referências

- React, o guia oficial: https://react.dev/learn
- Vite: https://vite.dev/guide/
- MDN, o guia de JavaScript (em português): https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide
- javascript.info, o tutorial moderno de JavaScript (em inglês): https://javascript.info/
- **Leitura obrigatória** para quem quer dominar JavaScript: *Modern Asynchronous JavaScript*, Faraz K. Kelhini (Pragmatic Bookshelf, 2021): https://pragprog.com/titles/fkajs/modern-asynchronous-javascript/
- Mais livros, o vídeo sobre o event loop e sítios para praticar: [sessao-01/referencias-javascript-moderno.md](sessao-01/referencias-javascript-moderno.md)
- HTML e CSS (não fazem parte deste módulo, mas ajudam a ler o JSX; para quem nunca fez):
  - MDN, Learn web development (HTML e CSS): https://developer.mozilla.org/en-US/docs/Learn_web_development/Core
  - web.dev, Learn HTML: https://web.dev/learn/html · Learn CSS: https://web.dev/learn/css
  - freeCodeCamp, Responsive Web Design (interativo): https://www.freecodecamp.org/learn/
- Git, o livro oficial: https://git-scm.com/book/pt-br/v2
