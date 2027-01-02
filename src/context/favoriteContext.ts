import { createContext, useContext } from "react";
import type { Show } from "../types/index";

interface FavoriteContextData {
    favorites: Show[];
    isFavorite: (id: number) => boolean;
    toggleFavorite: (show: Show) => void;
}

export const FavoriteContext = createContext<FavoriteContextData | null>(null);

export default function useFavoriteContext(): FavoriteContextData {
    const ctx = useContext(FavoriteContext);

    if (!ctx) throw new Error("useFavoriteContext must be used inside FavoriteContextProvider");
    return ctx;
}