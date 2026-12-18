import { useEffect } from "react";
import { ThemeContext } from "./theme-context";
import useLocalStorage from "../hooks/useLocalStorage";

// 2 · O provider do tema: 'light' ou 'dark', guardado no localStorage
export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  // Side effect: o tema vai para o <html data-theme="dark">, e o CSS faz o resto
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext>
  );
}
