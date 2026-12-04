
import { Footer } from './components/Footer';
import Header from './components/Header';
import MovieCard from './components/MovieCard';/* 
import { Trainee } from './components/Trainee'; */

import db from '../db.json';

function App() {

  const bestMovies = db.movies.filter( m => m.rating >= 9);

  return (
    <>
      <main className="app">
        <Header />
        {/* <section className='grid'>
          <Trainee />
        </section> */}
        <section className="grid">
          {/* <MovieCard {...db.movies[0]} /> */}
          {/* <MovieCard movie={db.movies[0]} />
          <MovieCard movie={db.movies[1]} />
          <MovieCard movie={db.movies[2]} /> */}
          {bestMovies.map( (m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
         
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
