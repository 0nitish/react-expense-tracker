import { type ReactNode } from "react";
import useFavorites from "../hooks/useFavorites";
import { FavoriteContext } from "./favoriteContext";




export function FavoriteContextProvider({ children }: { children: ReactNode }) {
    const value = useFavorites();

    return (
        <FavoriteContext.Provider value={value} >
            {children}
        </FavoriteContext.Provider>
    )
}