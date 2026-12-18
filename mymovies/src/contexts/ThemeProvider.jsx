
import { useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { ThemeContext } from './theme-context';


export default function ThemeProvider({children}) {

   const [theme, setTheme] =  useLocalStorage('theme', 'light');

    useEffect(() => {
     document.documentElement.dataset.theme = theme;
    }, [theme])
    

   function toggleTheme(){
    setTheme( prev => prev === 'light' ? 'dark' : 'light')
   }

  return (
    <ThemeContext value={ {theme, toggleTheme} }>
        {children}
    </ThemeContext>
  )
}
