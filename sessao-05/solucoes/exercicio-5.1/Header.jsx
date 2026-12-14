import WindowSize from "./WindowSize";
import Clock from "./Clock"; // 🆕 NOVO

export default function Header({favoriteCount}){

    return (
        <header className="header">
            <h1> 🎬 My Movies</h1>
            <WindowSize />
            <p>A minha Componente de React</p>
            <p> 💚  {favoriteCount} favoritos </p>
            <Clock /> {/* 🆕 NOVO · exercício 5.1 */}
        </header>
    )
}
