import { useActionState } from "react";

// Exercício 8.1: mudar a nota de um filme
export default function RatingForm({ movie }) {
  async function saveRating(prevState, formData) {
    const rating = Number(formData.get("rating")); // o FormData dá texto

    try {
      const res = await fetch(`http://localhost:3000/movies/${movie.id}`, {
        method: "PATCH", // muda só os campos enviados
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return { rating, error: null };
    } catch {
      return { ...prevState, error: "Não foi possível gravar a nota." };
    }
  }

  const [state, formAction, isPending] = useActionState(saveRating, {
    rating: movie.rating,
    error: null,
  });

  return (
    <>
      <span className={`badge ${state.rating >= 8 ? "high" : "normal"}`}>
        ⭐️ {state.rating?.toFixed(1) ?? "Sem Rating"}
      </span>
      <form className="movie-form" action={formAction}>
        <label>
          A minha nota (0 a 10)
          <input
            name="rating"
            type="number"
            min="0"
            max="10"
            step="0.1"
            defaultValue={state.rating}
            required
          />
        </label>
        <button type="submit" disabled={isPending}>
          {isPending ? "A gravar…" : "Guardar a nota"}
        </button>
        {state.error && <p className="status error">{state.error}</p>}
      </form>
    </>
  );
}
