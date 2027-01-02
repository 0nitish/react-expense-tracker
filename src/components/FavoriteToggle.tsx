
import type { Show } from '../types/index'

export default function FavoriteToggle({ isFavorite, toggleFavorite, show }:
    {
        isFavorite: boolean,
        toggleFavorite:
        (show: Show) => void,
        show: Show
    }) {

    return (
        <button className={`bg-none border-none cursor-pointer ${isFavorite ? "text-2xl" : "text-xl"}`}
            onClick={() => toggleFavorite(show)}
            aria-label='add to favorite toggle'
        >
            {isFavorite ? '♥' : '♡'}
        </button>
    )
}