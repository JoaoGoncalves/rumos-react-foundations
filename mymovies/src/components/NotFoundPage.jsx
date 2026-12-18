import { Link } from "react-router";


export default function NotFoundPage() {

  return (
    <section className="status">
        <h2>404 . Esta pagina nao existe</h2>
        <Link to='/'>Voltar aos Filmes</Link>
    </section>
  )
}
