
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';


import MovieList from './components/MovieList';
import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';

function App() {

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState(
    () => JSON.parse(sessionStorage.getItem('favoriteIds')) ?? [] 
  )


  useEffect(() => {
    async function loadMovies(){
      await new Promise( resolve => setTimeout(resolve, 2000)) // simular 2seg de server lento
      try {
        const res = await fetch('http://localhost:3000/movies')
       /*  const res = await fetch('/api/movies', {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }) */
        if (!res.ok){
          throw new Error(`HTTP ${res.status}`)
        }
        const data = await res.json();
        setMovies(data);
      } catch (error) {
        setError(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadMovies();
  
  }, [])
  


  useEffect(() => {
    document.title = `My Movies (${favoriteIds.length} 💚)`;
    //console.log(`${favoriteIds.length} 💚`);
  }, [favoriteIds]);

  useEffect(() => {
    sessionStorage.setItem('favoriteIds', JSON.stringify(favoriteIds))
  }, [favoriteIds])
  


  function toggleFavorite(id){
    setFavoriteIds(
      favoriteIds.includes(id)
        ? favoriteIds.filter( favId => favId !== id)
        : [...favoriteIds, id]
    )
  }

  // derived state
  const text = query.trim().toLowerCase();
  const visibleMovies = movies.filter( m => m.title.toLowerCase().includes(text));



  const bestMovies = visibleMovies.filter( m => m.rating >= 9);
  const thisCentury = visibleMovies.filter( m => m.year >= 2000);
  const fromTheFuture = visibleMovies.filter( m => m.year >= 2026);


  function renderContent() {
    if (isLoading) {
      return <p className="status">A carregar os filmes…</p>;
    }
    if (error) {
      return <p className="status error">Não foi possível carregar os filmes ({error}).</p>;
    }
    return (
      <>
        <MovieList title='Os Melhores' movies={bestMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
        <MovieList title='Deste Século' movies={thisCentury} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Do Futuro' movies={fromTheFuture} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
        <MovieList title='Todos Os Filmes' movies={visibleMovies} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite}/>
      </>
    );
  }

  return (
    <>
      <main className="app">
        <button onClick={()=>setQuery('dark')}>dark</button>
        <Header favoriteCount={favoriteIds.length} />
        <SearchBar query={query} onQueryChange={setQuery} />
        {renderContent()}
      </main>
      <Footer />
    </>
  )
}

export default App
