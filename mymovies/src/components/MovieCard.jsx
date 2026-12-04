

//export default function MovieCard(props) {
// default function MovieCard({movie: {title, director, rating, year}}) {
export default function MovieCard({movie}) {

  //const {title, director, rating, year} = props.movie;
  const {title, director, rating, year} = movie;
  //const {title, director, rating, year} = props;

  return (
    <article className='card'>
        <h2>{title}</h2>
        <p className="subtitle">{director}</p>
        <p className="details">{year}</p>
        <span className={`badge ${rating >= 8 ? 'high' : 'normal'}`}>
            ⭐️ {rating?.toFixed(1) ?? 'Sem Rating'}
        </span>
    </article>
  )
}
