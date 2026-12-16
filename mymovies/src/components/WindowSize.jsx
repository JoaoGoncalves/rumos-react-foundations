import useWindowSize from "../hooks/useWindowSize";

export default function WindowSize() {

  const size = useWindowSize();

  return (
    <p>
      {size.width} / {size.height} 
    </p>
  );
}
