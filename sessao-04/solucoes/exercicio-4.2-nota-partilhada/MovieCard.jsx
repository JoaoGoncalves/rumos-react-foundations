import StarRating from './StarRating'; // exercício 4.2
export default function MovieCard({ movie, isFavorite, onToggleFavorite, myRating, onRate }) {
  const {id, title, director, rating, year } = movie;

  return (
    <article className="card">
      <h2>{title}</h2>
      <p className="subtitle">{director}</p>
      <p className="details">{year}</p>
      <span className={`badge ${rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <button className="favorite" onClick={()=>onToggleFavorite(id)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
      {/* Exercício 4.2 (variante): a nota vem do App e o clique sobe para o App */}
      <StarRating value={myRating} onChange={(n) => onRate(id, n)} />
    </article>
  );
}
