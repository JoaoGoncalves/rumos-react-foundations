# O exemplo do avô · props e Context

O teu `PropDrilling` / `ContextApi` da FLAG (`FLAG/formacao/Full-Stack-2025-2/sessoes-aulas/flag-react-set/context-api`), lado a lado, atualizado para o React 19: `<AppContext value>` e `use(AppContext)`, no lugar do `.Provider` e do `useContext`.

```bash
npm install
npm run dev
```

- À esquerda, com props: o `Hello` (a vermelho) recebe `name` e `changeName` só para os passar ao `Greetings`.
- À direita, com Context: o `Hello` não recebe nada; o `Greetings` lê o nome com `use(AppContext)`.
- Em ambos, o botão do neto muda o nome no avô.
