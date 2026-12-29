import { use } from "react";
import MovieList from "../components/MovieList";
import useMovies from "../hooks/useMovies";
import { FavoritesContext } from "../contexts/favorites-context";

// Exercício 7.1: a página dos favoritos (/favorites)
export default function FavoritesPage() {
  const { movies, isLoading, error } = useMovies();
  const { favoriteIds } = use(FavoritesContext);

  const favoriteMovies = movies.filter((m) => favoriteIds.includes(m.id));

  if (isLoading) {
    return <p className="status">A carregar os filmes…</p>;
  }

  if (error) {
    return (
      <p className="status error">
        Não foi possível carregar os filmes ({error}).
      </p>
    );
  }

  return (
    <>
      <title>{`Os Meus Favoritos (${favoriteMovies.length}) · My Movies`}</title>
      <MovieList title="Os Meus Favoritos" movies={favoriteMovies} />
    </>
  );
}
