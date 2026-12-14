// Exercício 4.2: a nota de cada um, de 1 a 5 estrelas.
// Cada cartão tem a sua: state local, fica no StarRating.
import { useState } from 'react';

const STARS = [1, 2, 3, 4, 5];

export default function StarRating() {
  // 0 = sem nota
  const [myRating, setMyRating] = useState(0);

  return (
    <div className="stars">
      {STARS.map((n) => (
        <button
          key={n}
          className="star"
          // arrow function porque queremos passar um argumento:
          // onClick={setMyRating(n)} corria já no render ("Too many re-renders")
          onClick={() => setMyRating(n)}
          aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`}
        >
          {n <= myRating ? '★' : '☆'}
        </button>
      ))}
      {/* && : só aparece quando há nota */}
      {myRating > 0 && (
        <>
          <span className="score">{myRating}/5</span>
          <button className="clear" onClick={() => setMyRating(0)}>
            Limpar
          </button>
        </>
      )}
    </div>
  );
}
