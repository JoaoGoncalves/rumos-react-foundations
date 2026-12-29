import { useEffect, useState } from "react";

// Exercício 8.2: pede à API só um filme
export default function useMovie(id) {
  const [movie, setMovie] = useState(null); // um filme, não uma lista
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      // o id mudou: recomeça do zero
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`http://localhost:3000/movies/${id}`);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setMovie(data);
      } catch (error) {
        setMovie(null);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovie();
  }, [id]); // se o id mudar, o effect corre outra vez

  return { movie, isLoading, error };
}
