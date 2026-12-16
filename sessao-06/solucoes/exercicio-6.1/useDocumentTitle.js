import { useEffect } from 'react';

// Exercício 6.1: o título do separador, num custom hook.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
