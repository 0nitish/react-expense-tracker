import BackButton from "../components/BackButton";
import ShowDetailsPoster from "../components/ShowDetailsPoster";

import type { IsFavorite, Show, ToggleFavorite } from "../types";

interface FavoritePageProp {
    favorites: Show[];
}

export default function FavoritePage({ favorites, isFavorite, toggleFavorite }: FavoritePageProp & IsFavorite & ToggleFavorite) {


    return (
        <div>
            {favorites.length <= 0 ? (<p>No Favorite Show Found!</p>)
                : (
                    <div>
                        <BackButton />
                        {favorites.map(show => <ShowDetailsPoster show={show} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />)}
                    </div>
                )

            }
        </div>
    )
}