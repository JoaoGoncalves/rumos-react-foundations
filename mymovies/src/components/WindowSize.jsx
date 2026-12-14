import { useEffect, useState } from "react";

function getSize() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}




export default function WindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    /* const  handleResize = () => { // function expression
        setSize(getSize())
        } */

    function handleResize() {
      // function declaration (hoisting)
      setSize(getSize());
    }

    window.addEventListener("resize", handleResize);
    console.log(" + EventListener");

    // cleanup function , executada antes do effect ser executado, e sempre antes da componete ser destruinda
    return () => {
      window.removeEventListener("resize", handleResize);
      console.log(" - EventListener");
    };
  }, []);// array de dependencias vazia so executa o effect no "mount" da componente

  return (
    <p>
      {size.width} / {size.height}
    </p>
  );
}
