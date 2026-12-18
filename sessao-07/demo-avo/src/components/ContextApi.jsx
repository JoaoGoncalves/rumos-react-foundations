import { createContext, use, useState } from "react";

// 1 · Criar o context
const AppContext = createContext();

export default function ContextApi() {
  const [name, setName] = useState("João");

  return (
    <section className="box avo">
      <h2>Com Context</h2>
      <p className="tag">Avô · ContextApi</p>
      <p>Nome no avô: <strong>{name}</strong></p>
      {/* 2 · Disponibilizar: tudo o que está lá dentro pode ler o value */}
      <AppContext value={{ name, setName }}>
        <Hello />
      </AppContext>
    </section>
  );
}

// O pai: não recebe nada, não sabe de nada
function Hello() {
  return (
    <section className="box pai">
      <p className="tag">Pai · Hello</p>
      <p className="nota">sem props</p>
      <Greetings />
    </section>
  );
}

// O neto: 3 · Ler o context diretamente
function Greetings() {
  const { name, setName } = use(AppContext);

  return (
    <section className="box neto">
      <p className="tag">Neto · Greetings</p>
      <h3>Olá, {name}</h3>
      <button onClick={() => setName("Maria")}>Mudar o nome</button>
    </section>
  );
}
