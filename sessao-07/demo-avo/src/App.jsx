import PropDrilling from "./components/PropDrilling";
import ContextApi from "./components/ContextApi";

// O exemplo do avô: o mesmo ecrã, com props (à esquerda) e com Context (à direita)
export default function App() {
  return (
    <main className="app">
      <h1>O exemplo do avô</h1>
      <p className="lead">
        O avô guarda o nome. O neto mostra-o e muda-o. O pai (Hello) está no meio.
      </p>
      <div className="columns">
        <PropDrilling />
        <ContextApi />
      </div>
    </main>
  );
}
