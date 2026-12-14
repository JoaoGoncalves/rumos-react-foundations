
import { Footer } from './components/Footer';
import Header from './components/Header';

import db from '../db.json';
import MovieList from './components/MovieList';
import { useState } from 'react';
import SearchBar from './components/SearchBar';

function App() {

  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState([])

  // Exercício 4.2 (EXTRA): a década escolhida; null = todas
  const [decade, setDecade] = useState(null);

  function toggleFavorite(id){
    setFavoriteIds(
      favoriteIds.includes(id)
        ? favoriteIds.filter( favId => favId !== id)
        : [...favoriteIds, id]
    )
  }

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = db.movies.filter( m => m.title.toLowerCase().includes(text));


  const bestMovies = visibleMovies.filter( m => m.rating >= 9);
  const thisCentury = visibleMovies.filter( m => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter( m => m.year >= 2026);

  // Exercício 4.2 (EXTRA): as décadas saem dos filmes (1994 → 1990).
  // Nem as décadas nem a lista filtrada precisam de state: são calculadas em cada render.
  const toDecade = (year) => Math.floor(year / 10) * 10;
  const decades = [...new Set(db.movies.map( m => toDecade(m.year)))].toSorted((a, b) => a - b);
  const decadeMovies = decade === null
    ? visibleMovies
    : visibleMovies.filter( m => toDecade(m.year) === decade);

  return (
    <>
      <main className="app">
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        <MovieList title='Os Melhores' movies={bestMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title='Deste Século' movies={thisCentury} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Do Futuro' movies={fromTheFuture} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <nav className="decades">
          <button className={decade === null ? 'active' : ''} onClick={() => setDecade(null)}>
            Todas
          </button>
          {decades.map( d => (
            <button key={d} className={decade === d ? 'active' : ''} onClick={() => setDecade(d)}>
              {d}s
            </button>
          ))}
        </nav>
        <MovieList title={decade === null ? 'Todos Os Filmes' : `Década de ${decade}`} movies={decadeMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
      </main>
      <Footer />
    </>
  )
}

export default App
