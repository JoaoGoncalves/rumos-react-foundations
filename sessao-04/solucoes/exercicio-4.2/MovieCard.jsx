import StarRating from './StarRating'; // exercício 4.2
export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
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
      {/* Exercício 4.2: um componente com o seu próprio state (só este cartão precisa dele) */}
      <StarRating />
    </article>
  );
}
