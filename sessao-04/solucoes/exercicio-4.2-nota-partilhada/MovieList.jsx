import MovieCard from "./MovieCard";

export default function MovieList({ title, movies, favoriteIds, onToggleFavorite, ratings, onRate }) {
    
  function renderMovies(movies) {
    return movies.map((m) => (
      <MovieCard 
        key={m.id} 
        movie={m} 
        isFavorite={favoriteIds.includes(m.id)}
        onToggleFavorite={onToggleFavorite}
        myRating={ratings[m.id] ?? 0}
        onRate={onRate}
      />
    ));
  }

  return (
    <section>
      <h2 className="section-title">
        {title} <small>({movies.length})</small>
      </h2>
      {movies.length === 0 ? (
        <p className="empty">Nenhum Filme</p>
      ) : (
        <section className="grid">
          {renderMovies(movies)}
        </section>
      )}
    </section>
  );
}
