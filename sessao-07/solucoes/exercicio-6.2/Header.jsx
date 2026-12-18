import { use } from "react";
import WindowSize from "./WindowSize";
import { FavoritesContext } from "../contexts/favorites-context";
import { ThemeContext } from "../contexts/theme-context";

export default function Header() {
  const { favoriteIds } = use(FavoritesContext);
  const { theme, toggleTheme } = use(ThemeContext);

  return (
    <header className="header">
      <h1> 🎬 My Movies</h1>
      <WindowSize />
      <p>A minha Componente de React</p>
      <p> 💚 {favoriteIds.length} favoritos </p>
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "light" ? "🌙 Escuro" : "☀️ Claro"}
      </button>
    </header>
  );
}
