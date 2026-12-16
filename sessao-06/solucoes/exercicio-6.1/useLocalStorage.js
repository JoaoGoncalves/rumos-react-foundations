import { useEffect, useState } from 'react';

// Exercício 6.1, EXTRA: um useState que se lembra do valor no localStorage.
// Usa-se como o useState: const [value, setValue] = useLocalStorage('chave', valorInicial);
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(
    () => JSON.parse(localStorage.getItem(key)) ?? initialValue
  );

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
