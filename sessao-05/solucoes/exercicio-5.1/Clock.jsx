import { useEffect, useState } from 'react';

// Sessão 5 · exercício 5.1: um relógio com setInterval.
// O effect liga um temporizador (fora do React); o cleanup desliga-o.
export default function Clock() {
  // lazy initial state: a função só corre no 1.º render
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    // Cleanup: sem isto, cada vez que o Clock aparecesse ficava mais um intervalo a correr
    return () => clearInterval(intervalId);
  }, []); // [] = ligar uma vez, quando o componente aparece

  return <p className="clock">🕒 {now.toLocaleTimeString('pt-PT')}</p>;
}
