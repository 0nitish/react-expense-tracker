import { useEffect, useState } from "react";
import type { Show } from "../types";
const FAVORITE_STORAGE_ID = 'fav_show';


export default function useFavorites() {

    const [favorites, setFavorites] = useState<Show[]>(() => {
        try {
            const favShow = localStorage.getItem(FAVORITE_STORAGE_ID);
            if (favShow && Array.isArray(favShow)) return JSON.parse(favShow) as Show[];
            else return [];
        } catch {
            return [];
        }

    });

    const isFavorite = (id: number) => {

        return favorites.some(fav => fav.id === id);
    }

    const toggleFavorite = (show: Show) => {

        setFavorites(prevFav => {
            return prevFav.some(s => s.id === show.id) ?
                prevFav.filter(s => s.id !== show.id)
                : [...prevFav, show]

        })

    };

    useEffect(() => {
        try {
            localStorage.setItem(FAVORITE_STORAGE_ID, JSON.stringify(favorites));
        } catch {
            //
        }
    }, [favorites])

    return { favorites, isFavorite, toggleFavorite };


}