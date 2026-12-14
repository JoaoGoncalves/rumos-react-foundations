// Exercício 4.2 · variante com a nota PARTILHADA (lifting state up).
// O StarRating deixa de ter state: recebe a nota (value) e avisa quando muda (onChange),
// como o SearchBar com o query. A nota vive no App, por isso o mesmo filme
// tem a mesma nota em todas as listas.
const STARS = [1, 2, 3, 4, 5];

export default function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {STARS.map((n) => (
        <button
          key={n}
          className="star"
          onClick={() => onChange(n)}
          aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
        >
          {n <= value ? '★' : '☆'}
        </button>
      ))}
      {value > 0 && (
        <>
          <span className="score">{value}/5</span>
          <button className="clear" onClick={() => onChange(0)}>
            Limpar
          </button>
        </>
      )}
    </div>
  );
}
