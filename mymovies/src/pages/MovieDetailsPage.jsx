import { useNavigate, useParams } from "react-router"
import useMovie from '../hooks/useMovie';
import RatingForm from '../components/RatingForm';
import { use } from "react";
import { FavoritesContext } from '../contexts/favorites-context';


export default function MovieDetailsPage() {

    const {id} = useParams();
    const navigate = useNavigate();
    const {movie, isLoading} = useMovie(id);
    const {favoriteIds, toggleFavorite} = use(FavoritesContext);


    if(isLoading){
        return <p className="status">A carregar o Filme ....</p>
    }

    if(!movie){
        return <p className="status error">Não há nenhum filme com o id {id}.</p>
    }

    const isFavorite = favoriteIds.includes(movie.id);

  return (
    <article className="movie-details">
      <title>{`${movie.title} · My Movies`}</title>
      <button className="back" onClick={() => navigate(-1)}>
        ← Voltar
      </button>
      <h2>{movie.title}</h2>
      <p className="subtitle">
        {movie.director} · {movie.year}
      </p>
      <RatingForm movie={movie} />
      <button className="favorite" onClick={() => toggleFavorite(movie.id)}>
        {isFavorite ? "💚" : "🤍"}
      </button>
    </article>
  )
}
