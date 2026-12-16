import { createContext, use } from "react";


export const FavoritesContext = createContext(null);

// como ler o context, sera o hook 
export function useFavorites(){
    const ctx = use(FavoritesContext);

    if(!ctx){
        throw new Error('useFavorites(), tem queu ser usado dentro de um provider <FavoritesProvider></FavoritesProvider>');
    }
    return ctx;
}