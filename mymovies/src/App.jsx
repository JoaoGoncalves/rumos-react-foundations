
import Header from './components/Header';
import MovieCard from './components/MovieCard';


function App() {


  return (
    <main className="app">
      <Header />
      <section className="grid">
        <MovieCard />
        <MovieCard />
        <MovieCard />
        <MovieCard />
      </section>
    </main>
  )
}

export default App
