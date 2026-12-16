import { useEffect, useState } from "react";

  

export default function useMovies(){

    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadMovies() { 
          try {
            const res = await fetch("http://localhost:3000/movies");
            if (!res.ok) {
              throw new Error(`HTTP ${res.status}`);
            }
            const data = await res.json();
            setMovies(data);
          } catch (error) {
            setError(error.message);
          } finally {
            setIsLoading(false);
          }
        }
    
        loadMovies();
      }, []);

      return {movies, isLoading, error};

}

