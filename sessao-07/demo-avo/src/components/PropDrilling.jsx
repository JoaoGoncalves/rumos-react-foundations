import { useState } from "react";

// Com props: o nome desce do avô ao neto, passando pelo Hello (que não o usa)
export default function PropDrilling() {
  const [name, setName] = useState("João");

  return (
    <section className="box avo">
      <h2>Com props (prop drilling)</h2>
      <p className="tag">Avô · PropDrilling</p>
      <p>Nome no avô: <strong>{name}</strong></p>
      <Hello name={name} changeName={() => setName("Maria")} />
    </section>
  );
}

// O pai: recebe name e changeName só para os passar ao neto
function Hello(props) {
  return (
    <section className="box pai passa">
      <p className="tag">Pai · Hello</p>
      <p className="nota">recebe name e changeName, não os usa: só passa</p>
      <Greetings name={props.name} changeName={props.changeName} />
    </section>
  );
}

// O neto: usa o nome e o botão
function Greetings(props) {
  return (
    <section className="box neto">
      <p className="tag">Neto · Greetings</p>
      <h3>Olá, {props.name}</h3>
      <button onClick={props.changeName}>Mudar o nome</button>
    </section>
  );
}
