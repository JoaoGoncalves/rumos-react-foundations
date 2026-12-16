import useWindowSize from "../hooks/useWindowSize";

const course = {
    name: 'React Foundations',
    provider: 'Rumos',
    sessions: 9,
}

export const Footer = () => {

    const {width, height} = useWindowSize();

    const {name, provider, sessions} = course;
    const description = `${name} • ${provider} • ${sessions} sessões`;

  return (
    <section>
      <p>Width: {width} / {height}</p>
      <footer className="footer">{description}</footer>
    </section>
  )
}
