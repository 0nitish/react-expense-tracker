import { useEffect, useState } from "react";
import type { Show } from "../types/index";
const FAVORITE_STORAGE_ID = 'fav_show';


export default function useFavorites() {

    const [favorites, setFavorites] = useState<Show[]>(() => {
        try {
            const favShow: Show[] = JSON.parse(localStorage.getItem(FAVORITE_STORAGE_ID) ?? '');
            if (favShow && Array.isArray(favShow)) {
                console.log(favShow)
                return favShow

            }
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