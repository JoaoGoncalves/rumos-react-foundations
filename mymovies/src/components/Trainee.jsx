
const trainee = {
    firstName: 'João',
    lastName: 'Gonçalves',
    city: 'Castelo Branco',
    previousJob: 'Militar',
    birthYear: 1968,
    knowsJavascript: true,
}


export const Trainee = () => {

  const {firstName, lastName, city, previousJob, birthYear, knowsJavascript} = trainee;
  const fullName = `${firstName} ${lastName}`.toUpperCase();

  return (
    <article className="card">
        <h2>
            {fullName} ({firstName[0]} {lastName[0]})
        </h2>
        <p className="subtitle">
            {2026 - birthYear} anos • {city} • {previousJob}
        </p>
        <span className={`badge ${knowsJavascript ? 'high' : 'normal'}`}>
            {knowsJavascript ? 'Ja programa em JS' : 'A aprender JS'}
        </span>
    </article>
  )
}
