
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';

import db from '../db.json';
import MovieList from './components/MovieList';

function App() {

  const movies = db.movies
  const bestMovies = db.movies.filter( m => m.rating >= 9);
  const thisCentury = db.movies.filter( m => m.year >= 2000);
  const fromTheFuture = db.movies.filter( m => m.year >= 2026);

  return (
    <>
      <main className="app">
        <Header />
        <MovieList title='Os Melhores' movies={bestMovies} />
        <MovieList title='Deste Século' movies={thisCentury} />
        <MovieList title='Do Futuro' movies={fromTheFuture} />
        <MovieList title='Todos Os Filmes' movies={movies} />
      </main>
      <Footer />
    </>
  )
}

export default App
